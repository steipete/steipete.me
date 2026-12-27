# Changelog

All notable website architecture changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/).

## [Unreleased]

- Update Astro to 7.5.3, MDX to 8.2.1, Oxfmt and Oxlint. Thanks @dependabot (#316).
- Update the SVG optimizer’s transitive domutils dependency to 4.1.2 to address six advisories.
- Register the offline reader and cache recently visited pages without downloading the full archive on first visit. Retain recently used scripts and styles across worker updates.
- Keep numbered archive navigation on screen on mobile and fix broken post, tag and search links in Astro preview.
- Update lint-staged to 17.7.1 after the 48-hour cooldown.
- Keep article back links usable and prevent navigation errors when the browser blocks session storage.
- Refresh Astro, Markdown, Vercel Functions, social image generation, pnpm, and CI tools. Keep Commitizen on 5.0.1 for Node 24.0 compatibility. Thanks @dependabot. (#310)

- Patch glob ignore bypasses and SVG selector injection/stack-overflow advisories, and refresh compatible site, commit tooling, and CI dependencies within the 48-hour cooldown and Node 24 minimum. Thanks @dependabot. (#304–#307)

- Patch the RSS XML validator's quadratic-time denial of service, add a malformed-XML regression, and refresh compatible dependencies and pnpm within the 48-hour cooldown and Node 24 minimum. Thanks @dependabot. (#301, #302)
- Keep legacy pagination on the all-years list and format listing dates in each post's configured timezone. Thanks @SebTardif. (#293, #294)
- Patch Astro and XML-parser security advisories and refresh compatible dependencies, including PWA 2, within the 48-hour cooldown and Node 24 minimum. Thanks @dependabot. (#295–#299)

- Patch Workbox's transitive glob cancellation and minimatch denial-of-service advisories.
- Refresh compatible Astro, Markdown, Vercel, tree traversal, and lint tooling while preserving the 48-hour cooldown and Node 24 minimum. Thanks @dependabot. (#291)
- Patch the transitive Zod 4 validator used by Vercel tooling to prevent unbounded memory use when validating oversized collections (GHSA-mrhx-c7xc-m3w5).
- Refresh compatible Astro, Markdown, MDX, and Vercel dependencies while preserving the 48-hour cooldown, Node 24 minimum, and TypeScript 6 compatibility. (#289, thanks @dependabot)
- Refresh compatible Astro checking, Vercel functions, social-image, formatter, and linter dependencies while preserving the 48-hour release cooldown and Node 24 minimum.

- Refreshed compatible Astro, MDX, Vercel middleware, social-image, and pnpm dependencies while preserving the 48-hour release cooldown and Node 24 minimum; includes #287, thanks @dependabot.
- Refreshed compatible Astro, social-image, formatter, linter, and pnpm dependencies plus transitive build tooling, preserving the 48-hour release cooldown, Node 24 minimum, and Dependabot lockfile-update compatibility.
- Refreshed compatible Astro, MDX, formatter, linter, and pnpm dependencies plus the HTTP cache-policy library and Node setup action; updated Satori past its broken Node ESM initialization and added a social-image regression test. Fixed source-map and selector-parser denial-of-service advisories while retaining the 48-hour release cooldown and Node 24 minimum; includes #282, #283, and #284, thanks @dependabot.
- Refreshed compatible Vercel, social-image, formatter, linter, and pnpm dependencies while preserving the 48-hour release-age policy and Node 24 minimum; includes #280, thanks @dependabot.
- Updated pnpm to restore Dependabot lockfile updates while retaining strict 48-hour release-age verification, and refreshed compatible build dependencies.
- Enabled weekly Dependabot checks for npm and GitHub Actions with the existing release-age and TypeScript/jsdom compatibility policy.
- Updated Markdown table parsing to micromark-extension-gfm-table 2.1.2 and CI to cover Node 26 alongside Node 24 LTS, with Corepack 0.36.0 bootstrapping pinned pnpm.
- Fixed draft and scheduled posts leaking through a competing article route; HTML, Markdown, social images, archives, and search now share publication rules, with legacy article URLs retained as redirects.
- Fixed Markdown content negotiation and JavaScript-free steipete.md access with Vercel routing middleware before static-file lookup; restored nested legacy blog redirects and preserved dated post URLs.
- Preserved Markdown document paths when redirecting to steipete.md, fixing the homepage `index.md` redirect to a missing `/index` route.
- Fixed YouTube/Twitter embeds and legacy Twitter tags with build-time rendering that preserves surrounding prose and code examples; videos now size responsively.
- Fixed article and search handlers surviving page transitions, restored keyboard/menu behavior, and made code-copy failures recoverable; theme initialization is repeatable and newsletter controls use the active theme palette.
- Corrected duplicate/invalid article structured data and reading durations, and aligned the Markdown homepage contact address with the site configuration.
- Fixed sitemap recency falling behind the calendar and made archive year/month grouping consistent across build-machine timezones.
- Made social-image builds deterministic and independent of Google Fonts outages by bundling the existing IBM Plex Mono font; CI now enforces Astro type checking alongside build, lint, and formatting.
- Updated compatible MDX, social-image, formatter, and pnpm tooling, removed unused theme dependencies, and enforce a 48-hour minimum dependency release age; Node 24 and TypeScript 6 compatibility are retained.
- Compatibility: removed the nonfunctional `deploy`, `add-source-metadata`, and `remove-tags` package scripts; their target scripts were absent. Vercel continues to deploy GitHub pushes automatically.

**Highlights:** Read the site as plain Markdown at steipete.md; dependency maintenance includes the latest Astro and image-processing security fixes.

- Added steipete.md domain support and raw Markdown endpoints for blog posts, the home page, about, archives, and post listings, with plain-text content types and caching (#130, #139).
- Redirected steipete.me Markdown URLs to steipete.md (#133).
- Fixed slow theme switching on iPhone Safari by limiting transitions to themed elements and enabling hardware acceleration (#122).
- Updated Astro to 7.3.2 and Sharp to 0.35.4, refreshed compatible dependencies, and resolved the remaining vulnerable transitive dependencies that blocked Dependabot security updates; includes the Astro/SVGO update from #266, thanks @dependabot.
- Updated checkout and Node setup actions to their current releases while retaining Node 24 and frozen pnpm installs.
- Refreshed React, Tailwind, lint/build tooling, and security-pinned transitive dependencies; moved pnpm overrides into the supported workspace configuration.

## [2025-01-06]

### Changed
- Updated email address from steipete@gmail.com to peter@steipete.me site-wide (#120)

### Added
- Smooth transitions for theme switching with CSS transitions (#119)
- Automatic theme switching based on system preferences (#115)
  - Respects user's OS dark/light mode preference
  - Manual toggle still available and persists user choice

### Improved
- Code block contrast in light mode for better readability (#117)

## [2025-01-05]

### Fixed
- Sitemap trailing slash mismatch issue (#113)
- Multiple SEO and technical issues (#112)
  - Improved meta descriptions
  - Fixed canonical URLs
  - Enhanced Open Graph tags
- Duplicate author name in OG images (#111)

### Added
- Structured data (JSON-LD) for better SEO (#102)
  - Article schema for blog posts
  - WebSite schema for homepage
  - Person schema for author information
- Critical CSS inlining for faster initial page render (#102)
- Keyboard navigation improvements (#102)
  - Arrow key navigation between posts
  - Escape key to close mobile menu

### Changed
- Updated tagline from "fork, remix, and ship" to "fork & remix" (#101)

### Fixed
- TypeScript errors in readingTime utility and astro.config (#100)
- Share links sizing and spacing on mobile devices (#99)

## [2025-01-04]

### Technical Infrastructure
- Migrated from steipete.com to steipete.me
- Set up modern Astro-based static site architecture
- Implemented automatic builds and deployments via Vercel
- Added PWA support with service worker
- Integrated Pagefind for site search functionality

### Performance Optimizations
- Implemented lazy loading for images
- Added responsive image sizing
- Optimized font loading with Atkinson Hyperlegible
- Reduced JavaScript bundle size
- Added caching strategies for static assets

### Developer Experience
- Added CLAUDE.md with project-specific instructions
- Set up TypeScript for type safety
- Configured ESLint for code quality
- Implemented hot module replacement for development
- Added comprehensive build scripts
