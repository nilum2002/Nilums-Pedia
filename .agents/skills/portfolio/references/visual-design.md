# Visual reference — AstroPedia

The SVG in this directory is an original schematic, not a screenshot or an implemented website. Open it in a browser. Use it as the layout target, not a fixed pixel grid.

## Desktop biography
Masthead: wordmark, subtitle, search, theme toggle. Left: sticky contents with active section. Main: serif title, thin divider, Article / Projects / Research / CV navigation, introductory prose, education and research sections. Right: bordered infobox with portrait, affiliation, field, interests, links. Lower article: projects, references, external links. The main article and infobox share a reading column; the infobox must never overlap text.

## Project article
Same masthead and contents. Breadcrumbs and title, concise overview, technical infobox with status/role/stack/repository, figure with caption, architecture, contributions, experiments and limitations. Use diagrams and tables only when informative.

## Wiki article
Same masthead and contents. Title, tags, last-updated date, prose, equations, code and related articles. Prefer a plain article with optional right-side metadata; no forced profile infobox.

## Mobile
Header with accessible menu and theme toggle, full-width search, article title and navigation, in-flow infobox, expandable contents, article sections. Use 16px side margins, touch targets around 44px, and wrapped navigation. The visual order must match keyboard and reading order.

## Interaction states
Links: default blue, visited purple, hover underline, focus visible outline. Search: empty, results with title and excerpt, no results, keyboard navigation. Contents: current section highlighted without relying on color alone. Theme: system/light/dark. Mobile contents: collapsed by default with an accessible disclosure.

## Visual acceptance checks
Review at widths 390, 768, 1024 and 1440px in both themes. Check long names, long headings, missing portraits, code, equations, tables and citations. Verify that text remains readable at 200% zoom. Keep screenshots for regression review when tooling permits.
