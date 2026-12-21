import { postsByYear } from "@/utils/groupPosts";
import { markdownResponse } from "@/utils/markdownResponse";
import type { APIRoute } from "astro";
import { getSortedPosts } from "@/utils/postFilter";

export const GET: APIRoute = async () => {
  const posts = await getSortedPosts();
  let markdownContent = `# Archives\n\nTotal posts: ${posts.length}\n\n## Posts by Year\n\n`;

  for (const [year, yearPosts] of postsByYear(posts)) {
    const count = yearPosts.length;
    markdownContent += `- [${year}](/posts.md#${year}) (${count} post${count !== 1 ? "s" : ""})\n`;
  }

  markdownContent += `\n---\n\n[Back to Home](/index.md) | [All Posts](/posts.md)`;

  return markdownResponse(markdownContent);
};
