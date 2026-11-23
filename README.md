# Esperer Nutrition — homepage design previews

Seven responsive React homepage treatments for client comparison:

| Route | Design | Theme file |
| --- | --- | --- |
| `/home1` (also `/`) | Original homepage | `src/pages/Home1/Home1.css` |
| `/home2` | Organic: ivory, aqua and clay; curved imagery | `src/pages/Home2/Home2.css` |
| `/home3` | Cinematic: photography, forest and turquoise | `src/pages/Home3/Home3.css` |
| `/home4` | Signature: split hero, sage and cream, floating research standards | `src/pages/Home4/Home4.css` |
| `/home5` | Continuum: translucent turquoise ribbons and warm ivory | `src/pages/Home5/Home5.css` |
| `/home6` | Breakthrough: diamond geometry, turquoise and lime | `src/pages/Home6/Home6.css` |
| `/home7` | Immersive: expanding photography, scroll-driven scenes and light/dark transitions | `src/pages/Home7/Home7.css` |

Use the bottom design selector to compare. Add `?present=1` to any route to hide the selector for presentation, e.g. `/home4?present=1`.

## Run and verify

```sh
npm install
npm run dev
npm run build
npm run check:content
npm run check:concepts
npm run check:home7
```

## Content and styling

The original homepage components live in `src/pages/Home1/components`. Home1–Home4 reuse that content through `src/pages/shared/HomeLayout.jsx`. Their seven groups are Header, Hero, Purpose, Services, Research, Testimonials and Footer; the existing contact section remains part of Footer. These four designs are preserved.

Home5 and Home6 use the original wireframe copy through `src/pages/shared/enWireframeContent.js` and `ENConceptPage.jsx`. Their eight content sections are Hero, Esperer Group, Statistics, Two Sciences, Thinking, Nutrition as Treatment, Clinical Evidence and Contact, plus header and footer. All body paragraphs and descriptions, including footer text, are 16px. Eyebrows and headings follow their design hierarchy. Colours and font families are declared at the top of each design's stylesheet.

Both new designs use text-free artwork derived from the selected reference images. Real HTML supplies all headings, paragraphs, links and buttons. Each section uses a separate crop of its artwork, allowing its height to grow for readable text. Mobile layouts rearrange the text and crop the imagery. At desktop sizes, the composition follows the selected references; 16px copy and browser font rendering mean the resulting page is not a literal pixel-for-pixel screenshot.

To compare every content string directly with the original supplied file:

```sh
npm run check:concepts -- "D:/downloads/esperer-nutrition-wireframe.html"
```

Home5/6 contact buttons open the email application addressed to the wireframe's `businessinquiries@esperernutrition.com`. Section links work within each preview. Product, founder and careers links lead to the relevant homepage section until their separate pages are built. No message is sent automatically.

Each homepage stylesheet defines its colour and font variables at the top. Shared responsive layout and animation rules live in `src/pages/shared/HomeLayout.css`. Icons use `react-icons/fi`. Entry reveals, photo movement, floating accents and hover transitions run without animation toggle controls.

Home4 moves the existing research standards into its floating hero strip; the content appears exactly once. The content check compares rendered copy across versions and verifies the common structure. This preview preserves the existing homepage copy, rather than replacing it with the separate wireframe copy.

The contact and newsletter forms retain their existing email-client (`mailto:`) behaviour. Existing contact details, social destinations and legal placeholder links still need confirmation before production launch.

## Home 7 — immersive direction

Home 7 preserves the original seven groups: Header, Hero, Purpose, Services, Research, Testimonials and Contact/Footer. Its copy check verifies all 47 original heading/paragraph blocks and all nine testimonials. Home 1–6 are unchanged.

The Alethia reference informs the large typography, expanding hero image, sticky scroll sequences, word reveals, image parallax and circular hover controls. This implementation uses original EN photography and a lightweight animated particle canvas; it does not reproduce Alethia's proprietary 3D assets. GSAP ScrollTrigger controls the scroll sequences and cleans up when switching designs. Animations run without toggles. Colours and typography are defined at the top of `Home7.css`; body text starts at 16px.

The research photograph is generated concept imagery; provenance is in `src/assets/home7/README.md`. Contact and newsletter forms retain email-client behaviour, with required-field validation. Legal dialogs explicitly remain preview placeholders. For a clean client preview use `/home7?present=1`.

## Images

Existing assets are retained. `src/assets/en-care.png` and `src/assets/en-cinematic.png` are AI-generated concept photography for these previews, not photographs of actual EN patients or staff.

- Care image direction: compassionate Indian nutrition professional and adult patient in a bright, natural clinic; warm, hopeful consultation; no text or logos.
- Cinematic image direction: hopeful Indian woman beside a sunlit window on the right, with calm forest-green negative space on the left for the homepage title; no text or logos.

New imagery and layouts are design proposals for client selection.

The new reference artwork in `src/assets/concepts/` was prepared using the built-in imagegen tool. Its extraction prompts and source information are in `src/assets/concepts/README.md`.
