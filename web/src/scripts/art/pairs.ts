import { button, choices, el, shuffle } from './dom';
import { drillRecord, flawSize, recordPair } from './memory';
import type { Drill, Outcome } from './types';

const WIDTH = 320;
const TALL_SCENES = ['card', 'poster'];
const isTall = ({ scene }: Drill) => TALL_SCENES.includes(scene);
const height = (drill: Drill) => (isTall(drill) ? 350 : 260);
const NAMES = ['1', '2'];

/** Two other flaws to choose from: from the same kind of picture if possible, else from the same track. */
function wrongFlaws(drill: Drill, all: Drill[]) {
  const others = shuffle(all.filter(({ flaw }) => flaw && flaw !== drill.flaw));
  const closeness = (other: Drill) => (other.scene === drill.scene ? 0 : other.track === drill.track ? 1 : 2);
  const names = others.sort((a, b) => closeness(a) - closeness(b)).map(({ flaw }) => flaw!);
  return [...new Set(names)].slice(0, 2);
}

interface PairOptions {
  drill: Drill;
  all: Drill[];
  /** The lesson link and the button to go on. */
  after(): HTMLElement[];
  done(outcome: Outcome): void;
}

/** One pair: pick the better picture, name the flaw, read why. Returns how to stop drawing. */
export function showPair(host: HTMLElement, { drill, all, after, done }: PairOptions) {
  const seed = Math.floor(Math.random() * 1e5);
  let size = flawSize(drillRecord(drill.id).level);
  let pictures = drill.make(seed, size);
  const goodSide = Math.random() < 0.5 ? 0 : 1;
  let answered = false;
  let frame = 0;

  const heading = el('h2', 'art-ask', drill.ask);
  heading.tabIndex = -1;
  const pair = el('div', 'art-pair');
  pair.toggleAttribute('data-tall', isTall(drill));
  const foot = el('div', 'art-foot');
  foot.setAttribute('aria-live', 'polite');
  const hint = el('p', 'art-hint', 'Choose a picture', el('span', 'art-keys', ', or press ', el('kbd', '', '1'), ' or ', el('kbd', '', '2')), '.');
  foot.append(hint);

  const views = NAMES.map((name, side) => {
    const canvas = el('canvas');
    canvas.style.aspectRatio = `${WIDTH} / ${height(drill)}`;
    canvas.setAttribute('aria-hidden', 'true');
    const tag = el('span', 'art-tag', name);
    const pick = el('button', 'art-picture', canvas, tag);
    pick.type = 'button';
    pick.dataset.key = name;
    pick.setAttribute('aria-label', `Picture ${name}`);
    pick.addEventListener('click', () => answer(side));
    pair.append(pick);
    return { pick, canvas, tag };
  });
  host.replaceChildren(heading, pair, foot);

  const paint = (now: number) => {
    views.forEach(({ canvas }, side) => {
      const h = height(drill);
      const scale = Math.min(2.4, Math.max(1, ((canvas.clientWidth || WIDTH) * devicePixelRatio) / WIDTH));
      const [w, tall] = [Math.round(WIDTH * scale), Math.round(h * scale)];
      if (canvas.width !== w || canvas.height !== tall) Object.assign(canvas, { width: w, height: tall });
      const context = canvas.getContext('2d')!;
      context.setTransform(scale, 0, 0, scale, 0, 0);
      context.clearRect(0, 0, WIDTH, h);
      context.save();
      context.beginPath();
      context.rect(0, 0, WIDTH, h);
      context.clip();
      (side === goodSide ? pictures.good : pictures.bad)(context, WIDTH, h, now / 1000);
      context.restore();
    });
  };
  const draw = () => {
    cancelAnimationFrame(frame);
    const step = (now: number) => {
      paint(drill.anim ? now : 0);
      if (drill.anim) frame = requestAnimationFrame(step);
    };
    step(performance.now());
  };
  const resize = new ResizeObserver(draw);
  resize.observe(pair);

  function answer(side: number) {
    if (answered) return;
    answered = true;
    const right = side === goodSide;
    recordPair(drill.id, right);
    done({ label: drill.flaw ?? drill.ask, lesson: drill.lesson, right });
    views.forEach(({ pick, tag }, index) => {
      const good = index === goodSide;
      pick.disabled = true;
      pick.dataset.result = good ? 'right' : 'miss';
      tag.textContent = `${NAMES[index]} · ${good ? (drill.kind === 'check' ? 'right' : 'better') : drill.flaw ? 'has a flaw' : 'not this one'}${index === side ? ' · yours' : ''}`;
    });
    const verdict = right ? 'Yes.' : drill.kind === 'check' ? `It is picture ${NAMES[goodSide]}.` : `Most trained viewers pick ${NAMES[goodSide]}.`;
    if (!drill.flaw) return explain(verdict);
    const question = el('p', 'art-result', `${verdict} What is wrong with picture ${NAMES[1 - goodSide]}?`);
    const list = choices([drill.flaw, ...wrongFlaws(drill, all)], (named) => explain(named ? 'You named it.' : 'Not that one.', question));
    foot.replaceChildren(question, list);
    list.querySelector('button')?.focus({ preventScroll: true });
  }

  function explain(verdict: string, question?: HTMLElement) {
    const gray = button('See it in gray', 'btn btn-secondary btn-sm', () => {
      const on = pair.toggleAttribute('data-gray');
      gray.setAttribute('aria-pressed', String(on));
    });
    gray.setAttribute('aria-pressed', 'false');
    const tools = el('div', 'art-tools', gray);
    if (size < 0.8) {
      const obvious = button('Make it obvious', 'btn btn-secondary btn-sm', () => {
        size = 1;
        pictures = drill.make(seed, size);
        obvious.disabled = true;
        draw();
      });
      tools.append(obvious);
    }
    if (question) question.textContent = verdict;
    const result = question ?? el('p', 'art-result', verdict);
    const kind = drill.kind === 'check' ? 'This one can be measured.' : 'A convention that holds for most viewers. You may break it on purpose.';
    if (!question) foot.replaceChildren(result);
    const next = after();
    foot.append(el('p', 'art-why', drill.why), el('p', 'art-hint', kind), tools, ...next);
    next[0].querySelector<HTMLElement>('button')?.focus({ preventScroll: true });
  }

  document.fonts.ready.then(draw);
  return () => {
    cancelAnimationFrame(frame);
    resize.disconnect();
  };
}
