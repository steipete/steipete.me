# steipete.me

[Peter Steinberger’s site](https://steipete.me) uses Astro and Tailwind CSS. [steipete.md](https://steipete.md) serves the same posts as Markdown.

## Development

Use Node 24 or newer. Run `corepack enable` to use the pnpm version pinned in `package.json`. Node 25 and later omit Corepack. On current Node 26, install it first with `npm install --global corepack@0.37.0`.

| Command | What it does |
| --- | --- |
| `pnpm install --frozen-lockfile` | Install the locked dependencies |
| `pnpm run dev` | Serve the site at `localhost:4321` |
| `pnpm run check` | Check formatting and lint |
| `pnpm exec astro check` | Check Astro and TypeScript sources |
| `pnpm run test` | Run unit tests |
| `pnpm run build` | Build the static site and Pagefind search index in `dist/` |
| `pnpm run preview` | Serve the last production build |
| `pnpm run build:check` | Run Astro checks, unit tests, the build and artifact tests |

Run `pnpm run check` and `pnpm run build:check` before submitting changes. Test search in the production preview. Social images use the bundled IBM Plex Mono fonts from `@ibm/plex-mono`.

## Publishing and routing

Posts live in `src/content/blog/`. See [AGENTS.md](AGENTS.md) for contribution conventions, [the schema](src/content.config.ts) for frontmatter and [video embeds](docs/YOUTUBE.MD) for shortcodes. Site settings live in `src/config.ts`, social and sharing links in `src/constants.ts`.

Drafts stay private. Scheduled posts appear within the configured 15-minute margin. Development also previews future posts. Unlisted posts are accessible directly and excluded from listings and search. Legacy article URLs redirect to canonical pages. The all-years list keeps pagination under `/page/N` and wraps page numbers on narrow screens. Generated post, tag and search links omit the trailing slash to work directly in Astro preview and on Vercel.

Dates use the post’s timezone or the site default. Archives and the homepage year cutoff use publication dates even when cards show an update. Sitemap recency uses the current UTC year.

Vercel builds GitHub pushes automatically with a frozen install and `pnpm run build`. The static preset in [vercel.json](vercel.json) lets [the routing proxy](src/proxy.ts) run before static file lookup. The Astro preset reserves middleware for the framework.

The proxy serves Markdown on steipete.md and for explicit `Accept: text/markdown` requests, respecting media quality values for GET and HEAD. Markdown redirects keep the full path, including `index.md`. Verify host and header negotiation on a Vercel preview. Local preview serves static files only.

## Browser behavior

[Page scripts](src/scripts/page.ts) initialize and dispose handlers across Astro transitions. The [early theme script](public/toggle-theme.js) runs before paint to prevent a flash. J or Right opens the next article, K or Left opens the previous one, and Escape closes the mobile menu. Editing fields and code-block scrolling retain normal keyboard behavior. If the optional back button cannot read session storage, it links to the home page.

The production site registers a service worker. Once it controls a tab, it saves up to 50 visited HTML pages for up to seven days and tries the network first on each visit. Versioned scripts and styles are cached as needed so a worker update can still serve recently saved pages. To verify offline reading, use `pnpm run preview`, reload after activation, open an article, then go offline and reload it. Unvisited pages, Markdown requests and full-text search require a connection.

## Dependency policy

CI checks current Node 24 and 26 releases. Corepack 0.37 requires at least 24.15 on the 24.x line. The site retains a Node 24.0 minimum.

pnpm enforces a strict 48-hour release age, including Dependabot lockfile updates. Dependabot checks npm and GitHub Actions weekly and groups compatible npm patch and minor updates. Security updates remain enabled.

- Commitizen 5.0.1, its adapter 4.0.0 and jsdom 29 preserve Node 24.0 support.
- `@astrojs/check` requires TypeScript 5 or 6.
- Astro’s `unstorage` dependency accepts Vercel Functions 2 or 3 as a peer.

## License

Blog posts and documentation are [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Code and snippets are [MIT](LICENSE). The site began with [Sat Naing’s AstroPaper theme](https://github.com/satnaing/astro-paper).
