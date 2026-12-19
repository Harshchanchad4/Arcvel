# Arcvel design system

This is the shared design context for Arcvel. Future design and implementation sessions should use this file together with `AGENTS.md`.

## Product direction

Arcvel is an AI-native engineering company with deep expertise in D2C commerce and CRM, with experience across entertainment and manufacturing. It builds high-performance Shopify storefronts, AI agents, digital platforms, and custom software, and embeds senior engineers directly into product teams worldwide.

Homepage positioning: Arcvel's strongest story is D2C storefronts and CRM, plus custom digital experiences for manufacturers. Start with business outcomes such as conversion, retention, service efficiency, and qualified enquiries. Show how Arcvel diagnoses a buying journey, recommends what to improve, and then builds it. AI belongs in specific use cases, not as a generic leading claim. Do not claim “best” without independently verifiable proof.

Homepage capability visuals: use code-native journey diagrams for CRM (storefront → customer record → service context → retention) and manufacturing (product discovery → specifications → enquiry → quote). They explain the work without fabricated dashboards or stock imagery that does not fit the service.

The site should feel exact, calm, technical, and accountable. It should show senior engineering judgment rather than generic AI/SaaS decoration.

## Typography

### Font roles

- **General Sans:** headings, hero statements, section titles, body copy, navigation, buttons, labels, and forms. Self-hosted with `next/font/local`; replaces Schibsted Grotesk and Geist Sans.
- **Geist Mono:** process steps, technical metadata, status values, and numbers that benefit from alignment
- **Bricolage Grotesque:** Arcvel wordmark only

General Sans is the selected site typeface. The footer heading uses tracking of `-.03em` and line-height `1.04`; the marketing label uses General Sans, not mono. Do not introduce another typeface without a specific brand reason.

### Type scale

Use a base size of `16px` and a restrained major-third-like rhythm:

| Role | Size | Weight | Line height |
| --- | --- | --- | --- |
| Hero/display | `clamp(3.5rem, 7vw, 7rem)` | 500 | `.94–.98` |
| Page title | `clamp(2.8rem, 5vw, 5rem)` | 500 | `1` |
| Section title | `clamp(2rem, 3.5vw, 3.5rem)` | 500 | `1.05` |
| Card title | `1.25rem` | 500 | `1.25` |
| Body | `1rem` | 400 | `1.65` |
| Small copy | `.875rem` | 400 | `1.55` |
| Metadata | `.75rem` | 400–500 | `1.4` |

### Typography rules

- Use weights 400, 500, and occasional 600 only
- Use sentence case for labels and navigation
- Do not use wide all-caps labels as decoration
- Do not use negative letter spacing on body or small text
- Keep paragraph measure around `55–70ch`
- Tighten tracking only for large headings
- Use mono for real metadata, not for every small label
- Do not bold one word inside a headline to create artificial emphasis

## Color

- Ink: `#0D1015`
- Raised surface: `#151A22`
- Secondary surface: `#1D2430`
- Primary text: `#F7F9FC`
- Secondary text: `#AAB4C3`
- Muted text: `#717C8D`
- Cobalt accent: `#4F72FF`
- Light blue state: `#DCE5FF`
- Quiet border: `#293241`

Black provides structure, white provides clarity, and blue signals action, selection, progress, or meaningful status. Alternate light, dark, and blue-accented sections across the site. Use restrained gradients between these three colors for depth and transition; keep text on a stable, high-contrast surface. Avoid blue on every surface and glowing shadows.

## Layout and spacing

- Use a 12-column desktop grid, 8-column tablet grid, and 4-column mobile grid where a grid is needed
- Use an 8px spacing rhythm for large layout decisions; 4px is acceptable for small internal adjustments
- Keep related items close and separate larger groups clearly
- Prefer left-aligned editorial composition for long copy
- Give each section one dominant message and one primary action
- Use quiet borders and surface changes for hierarchy instead of decoration

## Footer direction

The footer is a large closing section, not a link dump. It has one job: convert a qualified visitor into a conversation.

Footer copy leads with a concrete business outcome and a clear next action. Prefer “ship”, “launch”, “integrate”, or “improve” when the claim is true; avoid vague agency language.

1. Large CTA and one clear action
2. Short Arcvel positioning statement
3. Two useful link groups: Industries and Company. Do not include a Solutions group.
4. Social/email contact
5. Privacy, terms, and copyright

The footer uses a left-aligned contact introduction and a 1080px maximum content width. The button sits beside the intro on desktop and below it on narrower screens. Desktop places the short brand statement beside Industries and Company; mobile centers the brand and uses navigation accordions. General Sans headline size is capped at 48px on desktop and 44px on mobile. Use compact spacing and a solid blue contact button. Avoid inheriting the footer minimum height on its inner wrapper.

The footer is one cohesive dark surface. The contact introduction and directory share the same 1080px alignment and are separated by a quiet border. Blue is reserved for the action and small accents. The site palette can vary by section; do not force all three colors or a gradient into every section.

Approved footer headline: “Let’s build your next product”. Approved positioning: “Senior engineering for commerce, CRM, and custom software. From focused projects to embedded teams.” Ask before further copy changes.

Footer navigation links only to standalone pages; do not include section-specific anchor links.

## Motion

Recent work uses a full-width, near-black pinned stage on desktop. Vertical page scrolling advances a horizontal gallery of large, readable case-study cards; reversing scroll moves back through them. The section releases into the next section after the final card. Controls can jump between projects. On mobile and with reduced motion, use native horizontal scrolling and controls instead of pinning.

The homepage advisory section uses three open, editorial problem rows on a light surface: D2C storefront, CRM and retention, and manufacturing. One row expands on selection to show the friction, what Arcvel would inspect, a recommended direction, the outcome sought, and a small buyer-journey marker. These are illustrative challenges, not client results. Motion follows user input and respects reduced-motion settings. Avoid generic process promises, fabricated metrics, and decorative device mockups.

- One restrained entrance sequence per section
- Use opacity and small transforms, not animated layout properties
- Use short color/border transitions for hover
- No looping glows, bouncing cards, parallax, or `transition-all`
- Respect `prefers-reduced-motion`

## Reference takeaways

### Five web design skills video

Source: [YouTube Short](https://www.youtube.com/shorts/KL-VDqsJx30)

The supplied transcript emphasizes five skills: typography, layout, color, code, and conversion. For Arcvel, the practical takeaways are:

- Choose type with personality and use a consistent scale
- Keep body text near 16px with generous line height
- Use a grid and spacing rhythm instead of eyeballing placement
- Assign each color a job; keep the palette limited
- Design sections around one action instead of multiple competing goals

### App Store screenshot conversion video

Source: [YouTube video](https://youtu.be/PKfZ1gnVJ44?si=lQeQHWIget5rx3P3)

This reference is about conversion-focused visual storytelling. The useful principle for the website is one screen/section, one message: use the visual as proof, keep the headline dominant, remove extra claims, and order content so the visitor understands what Arcvel does before scanning the supporting links.

## Skills used

- `frontend-design` for the typography, layout, and visual-direction pass
- `unslop` for removing template-like type, color, spacing, and motion patterns
- `video-understanding` for routing and interpreting video references
- `imagegen` or `unsplash` only when a real visual asset is needed; do not add decorative imagery to the footer by default
