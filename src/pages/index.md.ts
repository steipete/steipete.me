import { SITE } from "@/config";
import { markdownResponse } from "@/utils/markdownResponse";
import type { APIRoute } from "astro";

export const GET: APIRoute = () =>
  markdownResponse(`# ${SITE.title} (@steipete)

${SITE.desc}

## Navigation

- [About](/about.md)
- [Recent Posts](/posts.md)
- [Archives](/archives.md)
- [RSS Feed](/rss.xml)

## Links

- Twitter: [@steipete](https://twitter.com/steipete)
- GitHub: [@steipete](https://github.com/steipete)
- Email: ${SITE.email}

---

*This is the markdown-only version of steipete.me. Visit [steipete.me](https://steipete.me) for the full experience.*`);
