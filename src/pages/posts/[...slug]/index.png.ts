import { publishedPostFilter } from "@/utils/postFilter";
import { getCollection } from "astro:content";
import type { APIRoute, InferGetStaticPropsType } from "astro";
import { Resvg } from "@resvg/resvg-js";
import { SITE } from "@/config";
import postOgImage from "@/utils/og-templates/post";
import { getPath } from "@/utils/getPath";

export async function getStaticPaths() {
  if (!SITE.dynamicOgImage) {
    return [];
  }

  const posts = await getCollection(
    "blog",
    (post) => publishedPostFilter(post) && !post.data.ogImage,
  );

  return posts.map((post) => ({
    params: { slug: getPath(post.id, post.filePath, false) },
    props: { post },
  }));
}

export const GET: APIRoute<InferGetStaticPropsType<typeof getStaticPaths>> = async ({ props }) => {
  const svg = await postOgImage(props.post);
  const png = new Resvg(svg).render().asPng();
  return new Response(new Uint8Array(png), {
    headers: { "Content-Type": "image/png" },
  });
};
