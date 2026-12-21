import { postsByYear } from "@/utils/groupPosts";
import { markdownResponse } from "@/utils/markdownResponse";
import { getPostDate } from "@/utils/postDate";
import type { APIRoute } from "astro";
import { getSortedPosts } from "@/utils/postFilter";

export const GET: APIRoute = async () => {
  let markdownContent = "# All Posts\n\n";

  for (const [year, yearPosts] of postsByYear(await getSortedPosts())) {
    markdownContent += `## ${year}\n\n`;

    for (const post of yearPosts) {
      const date = getPostDate(post.data.pubDatetime, post.data.timezone).format("MMM D");
      markdownContent += `- ${date}: [${post.data.title}](/posts/${post.id}.md)\n`;
    }

    markdownContent += "\n";
  }

  markdownContent += `---\n\n[Back to Home](/index.md)`;

  return markdownResponse(markdownContent);
};
