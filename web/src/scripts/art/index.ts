// The Art page: rounds of picture pairs, or of questions from the lessons, by topic.
import { loadEngine } from '../pixel-kit';
import { url } from '../../lib/site';
import { button, choices, el } from './dom';
import { TOP_LEVEL, drillRecord, forgetAll, nextDrill, pairStats, pickQuestions, questionStats, recordQuestion } from './memory';
import { showPair } from './pairs';
import type { ArtBank, Drill, Outcome, Topic } from './types';

const ROUND = 12;
const ANY = 'all';
type Mode = 'pairs' | 'questions';

const lessonHref = (slug: string) => url(`lessons/${slug}/`);

export async function mountArt(root: HTMLElement) {
  const find = <Item extends HTMLElement = HTMLElement>(name: string) => root.querySelector<Item>(`[data-${name}]`)!;
  const topics: Topic[] = JSON.parse(find('topics-data').textContent!);
  const [bank] = await Promise.all([
    fetch(root.dataset.bank!).then((response) => {
      if (!response.ok) throw new Error(`art.json: ${response.status}`);
      return response.json() as Promise<ArtBank>;
    }),
    loadEngine('demos/artkit', 'demos/art-type', 'demos/art-drills'),
  ]);
  const drills = window.ArtKit!.drills;
  const stage = find('stage');
  const progress = find<HTMLProgressElement>('progress');
  const count = find('count');
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const params = new URLSearchParams(location.search);
  let mode: Mode = params.get('mode') === 'questions' ? 'questions' : 'pairs';
  let topic = topics.some(({ id }) => id === params.get('topic')) ? params.get('topic')! : ANY;
  let stop = () => {};
  let log: Outcome[] = [];

  const drillsOf = (id: string): Drill[] => {
    // Moving pictures only when they were asked for, if the visitor prefers less motion.
    if (id === ANY) return still ? drills.filter(({ anim }) => !anim) : drills;
    const track = topics.find((item) => item.id === id)?.drills;
    return drills.filter((drill) => drill.track === track);
  };
  const questionsOf = (id: string) => (id === ANY ? bank.questions : bank.questions.filter((item) => item.topic === id));
  const hasContent = (id: string) => (mode === 'pairs' ? drillsOf(id) : questionsOf(id)).length > 0;
  const topicName = (id: string) => topics.find((item) => item.id === id)?.name ?? '';
  const topicOfTrack = (track: string) => topics.find((item) => item.drills === track)?.name ?? track;
  const lessonName = (slug: string) => bank.names[slug] ?? 'Open the lesson';

  function lessonLink(slug: string) {
    const link = el('a', 'link-primary', `Lesson: ${lessonName(slug)}`);
    link.href = lessonHref(slug);
    return link;
  }

  function after(slug: string, total: number, next: () => void) {
    const label = log.length >= total ? 'See the round' : 'Next';
    return [el('div', 'art-actions', button(label, 'btn btn-primary', next), lessonLink(slug))];
  }

  function position(index: number, total: number, detail: string) {
    progress.max = total;
    progress.value = index;
    count.textContent = `${index + 1} of ${total} · ${detail}`;
  }

  function finish(outcome: Outcome) {
    log.push(outcome);
    progress.value = log.length;
    paintEye();
  }

  function summary() {
    stop();
    const right = log.filter((item) => item.right).length;
    const missed = [...new Map(log.filter((item) => !item.right).map((item) => [item.lesson, item])).values()];
    const heading = el('h2', 'art-ask', `${right} of ${log.length}`);
    heading.tabIndex = -1;
    count.textContent = 'Round finished';
    const parts: HTMLElement[] = [heading];
    if (missed.length) {
      const list = el('ul', 'art-missed');
      for (const item of missed) {
        const link = lessonLink(item.lesson);
        link.textContent = lessonName(item.lesson);
        list.append(el('li', '', el('span', '', item.label), link));
      }
      parts.push(el('p', 'art-why', 'Read these before the next round:'), list);
    } else {
      parts.push(el('p', 'art-why', mode === 'pairs' ? 'Nothing missed. The next flaws will be smaller.' : 'Nothing missed. The next round brings questions you have not seen.'));
    }
    const other: Mode = mode === 'pairs' ? 'questions' : 'pairs';
    const actions = el('div', 'art-actions', button('Another round', 'btn btn-primary', start));
    if ((other === 'pairs' ? drillsOf(topic) : questionsOf(topic)).length) {
      actions.append(button(other === 'pairs' ? 'Try the pictures' : 'Try the questions', 'btn btn-secondary', () => go(other, topic)));
    }
    parts.push(actions);
    stage.replaceChildren(...parts);
    heading.focus({ preventScroll: true });
  }

  function pairRound() {
    const pool = drillsOf(topic);
    const recent: string[] = [];
    const turn = () => {
      stop();
      if (log.length >= ROUND) return summary();
      const drill = nextDrill(pool, recent);
      recent.push(drill.id);
      position(log.length, ROUND, `${topicOfTrack(drill.track)} · level ${drillRecord(drill.id).level} of ${TOP_LEVEL}`);
      stop = showPair(stage, { drill, all: drills, after: () => after(drill.lesson, ROUND, turn), done: finish });
      refocus();
    };
    turn();
  }

  function questionRound() {
    const round = pickQuestions(questionsOf(topic), ROUND);
    const turn = () => {
      if (log.length >= round.length) return summary();
      const item = round[log.length];
      position(log.length, round.length, topicName(item.topic));
      const heading = el('h2', 'art-ask art-question', item.question);
      heading.tabIndex = -1;
      const foot = el('div', 'art-foot');
      foot.setAttribute('aria-live', 'polite');
      const list = choices(item.answers, (right) => {
        recordQuestion(item.id, right);
        finish({ label: item.question, lesson: item.lesson, right });
        const next = after(item.lesson, round.length, turn);
        foot.append(el('p', 'art-result', right ? 'Correct.' : 'Not this one.'), el('p', 'art-why', item.why), ...next);
        next[0].querySelector('button')!.focus({ preventScroll: true });
      });
      stage.replaceChildren(heading, list, foot);
      refocus();
    };
    turn();
  }

  // After a button inside the stage was pressed, focus goes to the new question. The first one leaves it alone.
  let playing = false;
  function refocus() {
    if (playing) stage.querySelector<HTMLElement>('h2')?.focus({ preventScroll: true });
    playing = true;
    if (stage.getBoundingClientRect().top < 0) find('top').scrollIntoView({ block: 'start' });
  }

  function start() {
    stop();
    stop = () => {};
    log = [];
    if (mode === 'pairs') pairRound();
    else questionRound();
  }

  function go(nextMode: Mode, nextTopic: string) {
    mode = nextMode;
    topic = nextTopic;
    if (!hasContent(topic)) topic = ANY;
    const query = new URLSearchParams();
    if (mode !== 'pairs') query.set('mode', mode);
    if (topic !== ANY) query.set('topic', topic);
    history.replaceState(null, '', `${location.pathname}${query.size ? `?${query}` : ''}`);
    paintControls();
    start();
  }

  function paintControls() {
    root.querySelectorAll<HTMLButtonElement>('[data-mode]').forEach((item) => item.setAttribute('aria-pressed', String(item.dataset.mode === mode)));
    root.querySelectorAll<HTMLButtonElement>('[data-topic]').forEach((item) => {
      item.hidden = !hasContent(item.dataset.topic!);
      item.setAttribute('aria-pressed', String(item.dataset.topic === topic));
    });
  }

  function paintEye() {
    for (const { id, drills: track } of topics) {
      const row = root.querySelector<HTMLElement>(`[data-eye="${id}"]`)!;
      const { known, total } = questionStats(questionsOf(id));
      const { level } = pairStats(track ? drills.filter((drill) => drill.track === track) : []);
      const meter = row.querySelector('progress');
      if (meter) meter.value = level;
      row.querySelector('[data-eye-text]')!.textContent = [
        track ? (level ? `Level ${level}` : 'No pictures yet') : '',
        `${known} of ${total} questions`,
      ].filter(Boolean).join(' · ');
    }
  }

  root.querySelectorAll<HTMLButtonElement>('[data-mode]').forEach((item) => item.addEventListener('click', () => go(item.dataset.mode as Mode, topic)));
  root.querySelectorAll<HTMLButtonElement>('[data-topic]').forEach((item) => item.addEventListener('click', () => go(mode, item.dataset.topic!)));
  find('reset').addEventListener('click', () => {
    if (!confirm('Forget all levels and answers on this page?')) return;
    forgetAll();
    paintEye();
    go(mode, topic);
  });
  addEventListener('keydown', (event) => {
    if (event.metaKey || event.ctrlKey || event.altKey || !/^[1-3]$/.test(event.key)) return;
    if (event.target instanceof Element && event.target.closest('input, select, textarea, dialog, [contenteditable]')) return;
    const target = stage.querySelector<HTMLButtonElement>(`button[data-key="${event.key}"]:enabled`);
    if (!target) return;
    event.preventDefault();
    target.click();
  });

  paintControls();
  paintEye();
  if (!hasContent(topic)) topic = ANY;
  paintControls();
  start();
}
