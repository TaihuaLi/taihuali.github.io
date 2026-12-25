import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';

export async function GET(context) {
  const notes = (await getCollection('notes')).sort(
    (a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf()
  );

  return rss({
    title: 'Taihua (Ray) Li | Field Notes',
    description: 'Short writings on Gemini agents, Antigravity workflows, enterprise AIOps, and applied ML architecture.',
    site: context.site,
    items: notes.map((note) => ({
      title: note.data.title,
      pubDate: note.data.pubDate,
      description: note.data.summary,
      link: `/notes/${note.id}/`,
    })),
  });
}
