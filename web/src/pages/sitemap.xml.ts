import { builds } from '../lib/builds';
import { READY_PATHS } from '../lib/paths';
import { caseSlug, cases, chapterIds, consoles, launches, lessons, peopleRecords, symptomFamilies } from '../lib/handbook';

const pages = [
  '',
  'lessons/',
  'handbook/',
  'build/',
  'symptoms/',
  'library/',
  'case-studies/',
  'case-studies/marketing/',
  'daily/',
  'newsletter/',
  'roadmap/',
  'learn/',
  'learn/build/',
  ...READY_PATHS.map(({ id }) => `learn/${id}/`),
  'demos/',
  'art/',
  'art/fix/',
  'art/flaws/',
  'art/paintings/',
  'art/process/',
  'art/words/',
  'sources/',
  'people/',
  'consoles/',
  'consoles/compare/',
  'consoles/one-scene/',
  ...chapterIds.map((id) => `sources/${id}/`),
  ...lessons.map(({ slug }) => `lessons/${slug}/`),
  ...builds.map(({ slug }) => `build/${slug}/`),
  ...symptomFamilies.map(({ slug }) => `symptoms/${slug}/`),
  ...cases.map((study) => `case-studies/${caseSlug(study)}/`),
  ...launches.map(({ slug }) => `case-studies/marketing/${slug}/`),
  ...peopleRecords.map(({ slug }) => `people/${slug}/`),
  ...consoles.map(({ slug }) => `consoles/${slug}/`),
];

export const GET = ({ site }: { site: URL }) =>
  new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages
      .map((page) => `  <url><loc>${new URL(page, site).href}</loc></url>`)
      .join('\n')}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml' } },
  );
