---
name: portfolio
description: Design, build, review, and maintain a Wikipedia-inspired academic and robotics research portfolio using Astro, with accessible encyclopedia-style layouts, verified academic content, project articles, and a searchable research wiki. Use when asked to create or update the portfolio, its theme, pages, components, or visual design.
---

# Portfolio — AstroPedia / NilumPedia

## Goal
Build a personal encyclopedia rather than a conventional marketing portfolio. Present the owner as a Computer Science and Engineering undergraduate at the University of Moratuwa, with an interest in robotics research, using only verified and current information. Make it useful to professors, collaborators, internship reviewers, and technical readers. AstroPedia is the proposed reusable theme name; NilumPedia is the proposed personal site name. Neither name is mandatory.

## Workflow
1. Inspect the existing repository, package manager, configuration, content schema, and design before changing anything. Preserve existing working functionality. For a new site, scaffold Astro and use TypeScript.
2. Identify the requested page, audience, and available content. Use supplied CV, project documentation and confirmed facts; never invent publications, affiliations, metrics, awards, dates, or contributions. Mark missing content as draft or omit it from public pages.
3. Follow the visual contract and wireframes below. Use semantic HTML, reusable Astro components, CSS design tokens, and minimal client JavaScript. Use Tailwind if already installed or desired; plain CSS is acceptable.
4. Implement responsive layouts, keyboard navigation, accessible contrast, search, and theme support as appropriate to the task. Check current official documentation before relying on version-sensitive APIs.
5. Validate with the project's package manager: type/content checks, build, links, and responsive visual checks. Report actual results, not assumed passes. Never publish, push or deploy without authorization.

## Information architecture
- `/` — biography article: introduction, education, research interests, selected projects, experience, awards, references, external links.
- `/education/` — academic background.
- `/research/` — research interests and experience; `/research/publications/` — verified publications only.
- `/projects/` and `/projects/[slug]/` — project index and encyclopedia-style technical articles.
- `/wiki/` and `/wiki/[slug]/` — research notes, ROS 2, robotics, control systems, perception and computer vision.
- `/awards/`, `/cv/`, `/contact/` — verified achievements, accessible CV and contact links.
- `/search/` — site-wide search, or a search overlay with a dedicated fallback page.

## Visual design contract
See `references/visual-design.md` and `references/visual-design.svg` for the layout and page wireframes. The visual target is a modern Wikipedia Vector-inspired encyclopedia, not a pixel-perfect clone. Avoid Wikipedia logos or any implication of Wikimedia affiliation.

- White/off-white background, charcoal text, blue article links, fine gray borders, serif article headings, sans-serif body. Avoid gradients, glassmorphism, large marketing heroes, oversized cards and decorative animations.
- Desktop: site masthead with wordmark and search, left sticky article contents, central reading area, right biography infobox floated within the article. On project/wiki pages, use a technical infobox when useful; otherwise give the article the space.
- Article title with thin bottom rule; compact article navigation; section headings with rules; inline citation markers and numbered references; conventional image captions.
- Desktop reading width about 680–800px excluding the infobox when space allows. Outer max width about 1440px; sidebar 200–240px; infobox 260–300px. Use responsive sizing rather than fixed overflow.
- Tablet: collapse sidebar into contents disclosure as needed. Mobile: masthead, search, title, infobox in document flow, contents disclosure, then article. No horizontal scrolling except intrinsically wide tables/code.
- Light tokens: background #FFFFFF, surface #F8F9FA, text #202122, secondary #54595D, border #A2A9B1, subtle border #EAECF0, link #3366CC, visited #795CB2.
- Dark tokens: background #101418, surface #20252B, text #EAECF0, secondary #A2A9B1, border #54595D, subtle border #363C43, link #88A3E8, visited #B8A5E7. Verify contrast in actual usage.
- Typography: Georgia or Linux Libertine fallback for article headings; system sans-serif for UI/body; monospace for code. Body 16px / 1.65; H1 32px; H2 24px; H3 19px; captions 13px. Scale on mobile.
- Spacing: 4, 8, 12, 16, 24, 32, 48px; restrained corner rounding (0–4px); focus rings visible; links distinguishable without color alone where necessary.
- Respect prefers-color-scheme and reduced motion; persistent theme override; no flash where feasible.

## Core components
`BaseLayout`, `ArticleLayout`, `SiteHeader`, `SearchBox`, `ContentsSidebar`, `ArticleTabs`, `ProfileInfobox`, `ProjectInfobox`, `SectionHeading`, `Figure`, `Citation`, `References`, `Breadcrumbs`, `ThemeToggle`, `Footer`. Use Astro slots and typed props. Avoid client hydration except for interactive search/theme/navigation where required.

## Content and engineering
- Astro + TypeScript; Markdown/MDX and Astro Content Collections with validated schemas. Pagefind for static full-text search; KaTeX for math; Mermaid for technical diagrams (prefer pre-rendered or accessible fallbacks); Citation.js or a simple structured bibliography for citations; GitHub Pages as a possible static host. Treat integrations as optional until needed; check compatibility.
- Suggested project fields: title, slug (or collection ID), summary, status, dates, role, contributions, technologies, repository/demo links, images with alt text, references, draft flag. Research/publication fields: title, authors, venue, year, DOI/URL, publication status. Wiki fields: title, summary, tags, updated date, references, draft flag. Adapt to the installed Astro version.
- Project articles: overview, motivation, personal contributions, hardware/software architecture, methodology, implementation, evaluation, limitations, future work, references. Include actual test results only when verified.
- Seed topics (confirm before publishing): ROSbot development, autonomous micromouse, embedded systems/IoT, autonomous mobile robots, robot perception and control, ROS 2. Clearly distinguish interests from completed research experience.
- Biography: third-person encyclopedia tone or first-person if requested, concise and factual. Avoid promotional adjectives. No private addresses, personal identifiers, confidential internship data or credentials.
- References must resolve to genuine sources; distinguish project repositories, primary research papers and external documentation. Use accessible figures with captions and source/license attribution.
- Use semantic landmarks, skip link, logical heading hierarchy, aria-current for navigation, accessible disclosures, keyboard-operable search and WCAG AA contrast. Use optimized images and avoid unnecessary JS.
- Configure canonical URLs, metadata, sitemap, and social previews; use Person structured data only for verified public fields. Configure Astro base path correctly for GitHub project pages; avoid broken absolute links.

## Definition of done
- Page matches the encyclopedia visual contract on desktop and mobile; no layout overflow or overlapping infobox.
- All requested content is accurate, with no fabricated claims or placeholder public links.
- Navigation, article anchors, search (if included), theme toggle, and keyboard focus work.
- Build and available checks pass, or failures are explicitly reported.
- Provide a concise change summary, files changed, assumptions, and outstanding tasks. If only asked for a design, deliver wireframes/specification instead of claiming implementation.
