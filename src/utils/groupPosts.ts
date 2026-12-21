import type { CollectionEntry } from "astro:content";
import kebabCase from "lodash.kebabcase";
import { getPostDate } from "./postDate.ts";

type Post = CollectionEntry<"blog">;

function updatedAt({ data }: Post) {
  return Math.floor((data.modDatetime ?? data.pubDatetime).getTime() / 1000);
}

export function newestFirst(a: Post, b: Post) {
  return updatedAt(b) - updatedAt(a);
}

export function postsByTag(posts: Post[]) {
  const tags = new Map<string, { tag: string; tagName: string; posts: Post[] }>();
  for (const post of posts) {
    for (const tagName of post.data.tags) {
      const tag = kebabCase(tagName);
      const group = tags.get(tag);
      if (!group) tags.set(tag, { tag, tagName, posts: [post] });
      // Different spellings on one post can resolve to the same tag URL.
      else if (group.posts.at(-1) !== post) group.posts.push(post);
    }
  }
  return [...tags.values()].sort((a, b) => a.tag.localeCompare(b.tag));
}

function groupPosts(posts: Post[], key: (post: Post) => number) {
  return [...Map.groupBy(posts, key)].sort(([a], [b]) => b - a);
}

export function postsByYear(posts: Post[]) {
  return groupPosts(posts, (post) => getPostDate(post.data.pubDatetime, post.data.timezone).year());
}

export function postsByMonth(posts: Post[]) {
  return groupPosts(
    posts,
    (post) => getPostDate(post.data.pubDatetime, post.data.timezone).month() + 1,
  );
}
