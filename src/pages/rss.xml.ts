import rss from "@astrojs/rss";
import { SITE } from "@/config";
import { getPath } from "@/utils/getPath";
import { getSortedPosts } from "@/utils/postFilter";

export async function GET() {
  const posts = await getSortedPosts();
  return rss({
    title: SITE.title,
    description: SITE.desc,
    site: SITE.website,
    items: posts.map(({ data, id, filePath }) => ({
      link: getPath(id, filePath),
      title: data.title,
      description: data.description,
      pubDate: data.modDatetime ?? data.pubDatetime,
    })),
  });
}
