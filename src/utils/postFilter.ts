import { getCollection, type CollectionEntry } from "astro:content";
import { newestFirst } from "./groupPosts.ts";
import { isListed, isPublished } from "./postVisibility.ts";

export const publishedPostFilter = ({ data }: CollectionEntry<"blog">) =>
  isPublished(data, { preview: import.meta.env.DEV });

const postFilter = ({ data }: CollectionEntry<"blog">) =>
  isListed(data, { preview: import.meta.env.DEV });

export default postFilter;

export async function getSortedPosts() {
  return (await getCollection("blog", postFilter)).sort(newestFirst);
}
