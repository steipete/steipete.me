import { getPath } from "@/utils/getPath";
import { getPostAliases } from "@/utils/postAliases";
import { publishedPostFilter } from "@/utils/postFilter";
import { markdownResponse } from "@/utils/markdownResponse";
import { getCollection } from "astro:content";
import type { APIRoute, InferGetStaticPropsType } from "astro";

export async function getStaticPaths() {
  const posts = await getCollection("blog");
  const byPath = new Map(posts.map((post) => [getPath(post.id, post.filePath), post]));
  return [
    ...posts.filter(publishedPostFilter).map((post) => ({
      params: { slug: post.id },
      props: { post },
    })),
    ...getPostAliases(posts, { preview: import.meta.env.DEV }).map(({ slug, destination }) => ({
      params: { slug },
      props: { post: byPath.get(destination)! },
    })),
  ];
}

export const GET: APIRoute<InferGetStaticPropsType<typeof getStaticPaths>> = ({ props }) =>
  markdownResponse(props.post.body);
