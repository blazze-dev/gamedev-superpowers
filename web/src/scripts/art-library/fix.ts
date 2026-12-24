import { loadEngine } from '../pixel-kit';

type Repair = (context: CanvasRenderingContext2D, width: number, height: number, step: number) => void;

const page = document.querySelector<HTMLElement>('[data-fix-page]')!;
const picks = [...page.querySelectorAll<HTMLButtonElement>('[data-pick]')];
const articles = [...page.querySelectorAll<HTMLElement>('[data-repair]')];
const paints: (() => void)[] = [];
let repairs: Record<string, Repair> | undefined;

for (const article of articles) {
  const canvas = article.querySelector<HTMLCanvasElement>('[data-canvas]')!;
  const caption = article.querySelector<HTMLElement>('[data-caption]')!;
  const hold = article.querySelector<HTMLButtonElement>('[data-hold]')!;
  const back = article.querySelector<HTMLButtonElement>('[data-back]')!;
  const next = article.querySelector<HTMLButtonElement>('[data-next]')!;
  const steps = [...article.querySelectorAll<HTMLElement>('[data-step]')];
  const scale = Number(canvas.dataset.scale);
  const last = steps.length - 1;
  let step = 0;
  let reached = 0;
  let before = false;

  const paint = () => {
    const shown = before ? step - 1 : step;
    caption.textContent = before ? `Before: step ${shown + 1}` : `Step ${step + 1} of ${steps.length}`;
    if (!repairs || article.hidden) return;
    const context = canvas.getContext('2d')!;
    context.reset();
    context.scale(scale, scale);
    repairs[article.dataset.repair!](context, canvas.width / scale, canvas.height / scale, shown);
  };

  const go = (to: number) => {
    step = to;
    reached = Math.max(reached, step);
    before = false;
    steps.forEach((item, i) => {
      const button = item.querySelector('button')!;
      item.toggleAttribute('data-open', i === step);
      // A step that was not reached stays away, so there is something to guess.
      item.hidden = i > reached;
      if (i === step) button.setAttribute('aria-current', 'step');
      else button.removeAttribute('aria-current');
    });
    back.disabled = step === 0;
    hold.hidden = step === 0;
    next.textContent = step === last ? 'Start again' : 'Next step';
    paint();
  };

  steps.forEach((item, i) => item.querySelector('button')!.addEventListener('click', () => go(i)));
  back.addEventListener('click', () => go(step - 1));
  next.addEventListener('click', () => go(step === last ? 0 : step + 1));

  const show = (value: boolean) => {
    if (before === value) return;
    before = value;
    paint();
  };
  hold.addEventListener('pointerdown', (event) => {
    hold.setPointerCapture(event.pointerId);
    show(true);
  });
  for (const type of ['pointerup', 'pointercancel', 'blur', 'keyup']) hold.addEventListener(type, () => show(false));
  hold.addEventListener('contextmenu', (event) => event.preventDefault());
  hold.addEventListener('keydown', (event) => {
    if (event.key !== ' ' && event.key !== 'Enter') return;
    event.preventDefault();
    show(true);
  });

  go(0);
  paints.push(paint);
}

const repaint = () => paints.forEach((paint) => paint());

function open(id: string) {
  if (!articles.some((article) => article.dataset.repair === id)) return;
  articles.forEach((article) => (article.hidden = article.dataset.repair !== id));
  picks.forEach((pick) => pick.setAttribute('aria-pressed', String(pick.dataset.pick === id)));
  repaint();
}

picks.forEach((pick) =>
  pick.addEventListener('click', () => {
    open(pick.dataset.pick!);
    history.replaceState(null, '', `#${pick.dataset.pick}`);
  }),
);
addEventListener('hashchange', () => open(location.hash.slice(1)));
open(location.hash.slice(1));

await loadEngine('demos/artkit', 'demos/art-drills');
repairs = (window as unknown as { ArtKit: { repairs: Record<string, Repair> } }).ArtKit.repairs;
repaint();
// The type in these pictures is part of the lesson, so draw again once the fonts are here.
void document.fonts.ready.then(repaint);
