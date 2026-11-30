import { getCollection } from 'astro:content';

/** All published projects: lowest `order` first, then newest. */
export async function getProjects() {
  const all = await getCollection('projects', ({ data }) => !data.draft);
  return all.sort((a, b) => a.data.order - b.data.order || b.data.date.valueOf() - a.data.date.valueOf());
}

// Post files on disk, ignoring templates that start with "_".
const postFiles = Object.keys(import.meta.glob('../content/writing/**/*.md')).filter(
  (path) => !path.split('/').pop()!.startsWith('_'),
);

/** All published posts, newest first. Empty until the first post is added. */
export async function getPosts() {
  if (postFiles.length === 0) return [];
  const all = await getCollection('writing', ({ data }) => !data.draft);
  return all.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}
