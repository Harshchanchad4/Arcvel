<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Shared arcvel project context

arcvel is an AI-native engineering company with deep expertise in D2C commerce and CRM, with experience across entertainment and manufacturing. The company builds high-performance Shopify storefronts, AI agents, digital platforms, and custom software, and embeds senior engineers directly into product teams worldwide.

### Design direction

- The website should feel exact, calm, technical, and accountable rather than like a generic AI/SaaS template.
- Black, white, and blue are the permanent brand colors. Use them across the site as appropriate, not necessarily together in every section. The whole site should not become a black theme.
- Preferred palette: ink `#0D1015`, raised surface `#151A22`, secondary surface `#1D2430`, primary text `#F7F9FC`, secondary text `#AAB4C3`, muted text `#717C8D`, cobalt `#4F72FF`, light blue `#DCE5FF`, and quiet borders `#293241`.
- Use blue for actions, active states, progress, links, and purposeful transitions. Gradients are optional where they genuinely improve a section; avoid glows, gradient text, and decorative blobs.
- Prefer near-black over pure black and off-white over pure white for long reading surfaces.
- Use one strong visual moment per section and keep the surrounding chrome quiet.
- Motion should explain interaction: short opacity/transform transitions, restrained entrance reveals, no looping glows, bouncing cards, parallax, or `transition-all`.

### Content direction

- Lead with concrete outcomes for D2C brands and product teams.
- Lead arcvel's positioning with D2C storefront and CRM expertise, manufacturing websites, and business advice for digital experiences. Diagnose the commercial goal and buying journey before recommending technology. AI is a capability where useful, not the headline of every section.
- Keep copy plain and specific. Avoid vague hype such as “seamless,” “supercharge,” “unlock,” or “AI-powered” without a concrete explanation.
- Keep only links that lead to real standalone pages. Remove navigation links that point only to section anchors unless the section is intentionally part of the information architecture.
- The homepage advisory section uses three editorial, expandable problem rows for D2C storefront, CRM, and manufacturing. It shows the friction to investigate, the recommendation, and the outcome sought; it does not assert fabricated client results.
- The homepage Recent work gallery pins on desktop while vertical scrolling moves case studies horizontally; mobile and reduced-motion users get native horizontal scrolling.
- The footer is a large closing section with a clear contact CTA, concise positioning copy, useful page links, social links, and legal links.
- The complete shared design system is documented in `DESIGN-SYSTEM.md`; read it before making typography, color, layout, footer, or motion changes.

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
