import rss from '@astrojs/rss';
import { getPosts } from '../lib/projects';
import { site } from '../data/site';

export async function GET(context) {
  const posts = await getPosts();
  return rss({
    title: `${site.name} · Writing`,
    description: site.description,
    site: context.site,
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.date,
      link: post.data.external ?? `/writing/${post.id}/`,
    })),
  });
}
