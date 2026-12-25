import type { SearchEntry } from '../pages/search.json';
import { rankSymptoms, words, type SymptomEntry } from './symptom-search';

const GROUPS: [SearchEntry['kind'] | 'symptom', string, number][] = [
  ['page', 'Go to', 3],
  ['lesson', 'Lessons', 6],
  ['symptom', 'What it looks like when it goes wrong', 4],
  ['build', 'Build it', 3],
  ['case', 'Games', 4],
  ['person', 'People', 3],
  ['console', 'Consoles', 3],
  ['source', 'Books and sources', 4],
];
const SYMPTOM_LETTERS = 4;

type Result = Pick<SearchEntry, 'name' | 'note' | 'url'>;

// Words of a question that say nothing about its subject, on top of the ones the symptom search skips.
const QUESTION_WORDS = new Set(['how', 'what', 'why', 'which', 'can', 'do', 'does', 'an', 'or', 'you', 'your', 'me', 'add', 'make', 'making', 'use', 'using', 'want', 'need']);
const PARTIAL = 0.25;

/** The words to look for. A search of small words only keeps them all. */
function searchTerms(query: string) {
  const useful = words(query).filter((word) => !QUESTION_WORDS.has(word));
  return useful.length ? useful : query.split(/[^a-z0-9]+/).filter(Boolean);
}

/** How well an entry answers: a name counts for more than the text around it, and an entry with only most of the words stays below one with all of them. */
function score(entry: SearchEntry, terms: string[], query: string) {
  const name = entry.name.toLowerCase();
  // The note of a source holds its author, so search.json does not repeat it.
  const around = entry.kind === 'source' ? `${entry.note.toLowerCase()} ${entry.words}` : entry.words;
  let total = 0;
  let found = 0;
  for (const term of terms) {
    const starts = (text: string) => text.split(/[^a-z0-9]+/).some((word) => word.startsWith(term));
    const points = name.startsWith(term) ? 4 : starts(name) ? 3 : starts(around) ? 1 : 0;
    total += points;
    if (points) found++;
  }
  if (found <= terms.length / 2) return 0;
  if (found < terms.length) return total * PARTIAL;
  return total + (name === query ? 4 : 0);
}

export function mountSiteSearch(dialog: HTMLDialogElement) {
  const input = dialog.querySelector('input')!;
  const list = dialog.querySelector<HTMLElement>('[data-results]')!;
  const status = dialog.querySelector<HTMLElement>('[role=status]')!;
  let entries: Promise<SearchEntry[]> | undefined;
  let symptoms: Promise<SymptomEntry[]> | undefined;
  let active = 0;

  const load = <T>(address: string): Promise<T> => fetch(address).then((response) => response.json());
  const options = () => [...list.querySelectorAll<HTMLAnchorElement>('a')];

  function point(index: number) {
    const all = options();
    active = all.length ? (index + all.length) % all.length : 0;
    all.forEach((option, i) => option.setAttribute('aria-selected', String(i === active)));
    all[active]?.scrollIntoView({ block: 'nearest' });
    input.setAttribute('aria-activedescendant', all[active]?.id ?? '');
  }

  function row({ name, note, url }: Result, id: string) {
    const link = document.createElement('a');
    Object.assign(link, { href: url, id, tabIndex: -1 });
    if (/^https?:/.test(url)) Object.assign(link, { target: '_blank', rel: 'noopener noreferrer' });
    link.setAttribute('role', 'option');
    for (const [tag, text] of [['b', name], ['span', note]]) {
      const cell = document.createElement(tag);
      cell.textContent = text;
      link.append(cell);
    }
    return link;
  }

  async function update() {
    const query = input.value.trim().toLowerCase();
    const terms = searchTerms(query);
    const all = await (entries ??= load<SearchEntry[]>(dialog.dataset.entries!));
    const wrong = query.length >= SYMPTOM_LETTERS ? rankSymptoms(await (symptoms ??= load<SymptomEntry[]>(dialog.dataset.symptoms!)), terms.join(' ')) : [];
    if (query !== input.value.trim().toLowerCase()) return;

    const found = (kind: string): { best: number; results: Result[] } => {
      if (kind === 'symptom') {
        return { best: wrong.length && terms.length > 1 ? 2.5 * terms.length : 0, results: wrong.map(({ symptom, lesson, slug }) => ({ name: symptom, note: lesson, url: `${dialog.dataset.lessons}${slug}/` })) };
      }
      if (!terms.length) return { best: 0, results: kind === 'page' ? all.filter((entry) => entry.kind === 'page') : [] };
      const ranked = all.filter((entry) => entry.kind === kind).map((entry) => ({ entry, points: score(entry, terms, query) })).filter(({ points }) => points);
      ranked.sort((a, b) => b.points - a.points);
      const results = ranked.map(({ entry }) => entry);
      if (kind === 'lesson') {
        // The lessons behind the symptoms that match, after the ones found by their own words.
        for (const { slug } of wrong) {
          const lesson = all.find((entry) => entry.kind === 'lesson' && entry.url === `${dialog.dataset.lessons}${slug}/`);
          if (lesson && !results.includes(lesson)) results.push(lesson);
        }
      }
      const best = ranked[0]?.points ?? 0;
      // For one word, a page of the site with it in its name comes before the sources.
      return { best: kind === 'source' && terms.length === 1 ? Math.min(best, 2.5) : best, results };
    };
    const groups = GROUPS.map(([kind, title, limit]) => ({ title, ...found(kind), limit: terms.length ? limit : Infinity }))
      .filter(({ results }) => results.length)
      .sort((a, b) => b.best - a.best);

    let count = 0;
    list.replaceChildren(
      ...groups.map(({ title, results, limit }) => {
        const group = document.createElement('div');
        group.setAttribute('role', 'group');
        group.setAttribute('aria-label', title);
        const heading = document.createElement('p');
        heading.textContent = title;
        group.append(heading, ...results.slice(0, limit).map((result) => row(result, `search-result-${count++}`)));
        return group;
      }),
    );
    dialog.querySelector<HTMLElement>('[data-none]')!.hidden = count > 0;
    status.textContent = terms.length ? `${count} results` : '';
    list.scrollTop = 0;
    point(0);
  }

  function open() {
    if (dialog.open) return input.select();
    dialog.showModal();
    input.select();
    update();
  }

  input.addEventListener('input', update);
  input.addEventListener('keydown', (event) => {
    const step = { ArrowDown: 1, ArrowUp: -1 }[event.key];
    if (step) {
      event.preventDefault();
      point(active + step);
    }
    if (event.key === 'Enter') {
      event.preventDefault();
      options()[active]?.click();
    }
  });
  list.addEventListener('pointermove', ({ target }) => {
    const option = (target as Element).closest('a');
    if (option && option.getAttribute('aria-selected') !== 'true') point(options().indexOf(option));
  });
  dialog.addEventListener('click', ({ target }) => {
    if (target === dialog || (target as Element).closest('a, [data-close]')) dialog.close();
  });

  document.querySelectorAll('[data-open-search]').forEach((link) =>
    link.addEventListener('click', (event) => {
      event.preventDefault();
      open();
    }),
  );
  // Ctrl/Cmd+K anywhere, and "/" on pages without a search field of their own.
  document.addEventListener('keydown', (event) => {
    const focused = document.activeElement as HTMLElement | null;
    const typing = /INPUT|SELECT|TEXTAREA/.test(focused?.tagName ?? '') || focused?.isContentEditable;
    const palette = (event.metaKey || event.ctrlKey) && !event.altKey && event.key.toLowerCase() === 'k';
    const slash = event.key === '/' && !event.metaKey && !event.ctrlKey && !event.altKey && !typing && !document.querySelector('input[type="search"]');
    if (!palette && !slash) return;
    event.preventDefault();
    open();
  });
}
