// The lesson questions of the Art page, by topic. data/art/topics.json says which lessons belong to each.
import topics from '../../../data/art/topics.json';
import { getLesson, lessons, questions } from '../lib/handbook';
import type { ArtBank } from '../scripts/art/types';

export function GET() {
  const names: ArtBank['names'] = {};
  const bank: ArtBank = {
    names,
    questions: (topics as { id: string; chapters: string[]; lessons?: string[] }[]).flatMap((topic) => {
      const slugs = [
        ...topic.chapters.flatMap((chapter) => lessons.filter((lesson) => lesson.category_id === chapter).map(({ slug }) => slug)),
        ...(topic.lessons ?? []),
      ];
      return slugs.flatMap((slug) => {
        const entry = questions[slug];
        if (!entry) return [];
        names[slug] = getLesson(slug).name;
        return [entry, ...(entry.practice ?? [])].map(({ question, answers, why }, index) => ({
          id: `${slug}#${index}`,
          topic: topic.id,
          lesson: slug,
          question,
          answers,
          why,
        }));
      });
    }),
  };
  return Response.json(bank);
}
