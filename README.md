# Esperer Nutrition — homepage design previews

Four responsive React homepage treatments for client comparison:

| Route | Design | Theme file |
| --- | --- | --- |
| `/home1` (also `/`) | Original homepage | `src/pages/Home1/Home1.css` |
| `/home2` | Organic: ivory, aqua and clay; curved imagery | `src/pages/Home2/Home2.css` |
| `/home3` | Cinematic: photography, forest and turquoise | `src/pages/Home3/Home3.css` |
| `/home4` | Signature: split hero, sage and cream, floating research standards | `src/pages/Home4/Home4.css` |

Use the bottom design selector to compare. Add `?present=1` to any route to hide the selector for presentation, e.g. `/home4?present=1`.

## Run and verify

```sh
npm install
npm run dev
npm run build
npm run check:content
```

## Content and styling

The original homepage components now live in `src/pages/Home1/components`. All four versions reuse that content through `src/pages/shared/HomeLayout.jsx`, preventing copy drift between designs. The seven groups are Header, Hero, Purpose, Services, Research, Testimonials and Footer; the existing contact section remains part of Footer.

Each homepage stylesheet defines its colour and font variables at the top. Shared responsive layout and animation rules live in `src/pages/shared/HomeLayout.css`. Icons use `react-icons/fi`. Entry reveals, photo movement, floating accents and hover transitions run without animation toggle controls.

Home4 moves the existing research standards into its floating hero strip; the content appears exactly once. The content check compares rendered copy across versions and verifies the common structure. This preview preserves the existing homepage copy, rather than replacing it with the separate wireframe copy.

The contact and newsletter forms retain their existing email-client (`mailto:`) behaviour. Existing contact details, social destinations and legal placeholder links still need confirmation before production launch.

## Images

Existing assets are retained. `src/assets/en-care.png` and `src/assets/en-cinematic.png` are AI-generated concept photography for these previews, not photographs of actual EN patients or staff.

- Care image direction: compassionate Indian nutrition professional and adult patient in a bright, natural clinic; warm, hopeful consultation; no text or logos.
- Cinematic image direction: hopeful Indian woman beside a sunlit window on the right, with calm forest-green negative space on the left for the homepage title; no text or logos.

New imagery and layouts are design proposals for client selection.
