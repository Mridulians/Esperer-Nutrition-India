# Esperer Nutrition — India

Standalone Indian website. This folder contains one React application and one production build, with no country-selection or regional override layer. The seven current pages and their design remain unchanged.

## Local development

Use Node.js 22.12 or later.

```sh
npm ci
npm run start:api
# In another terminal:
npm run dev -- --host 127.0.0.1 --port 5174
```

## Verify and build

```sh
npm run check:content
npm run check:api
npm run build
```

`dist/` contains the Indian site's production output. `npm run preview` serves that build. `npm run lint` is available separately.

## Structure

- `src/App.jsx`: the seven page routes, using the en-IN locale.
- `src/content/wireframe.json`: exact source content for the Indian website.
- `content-source/`: the supplied wireframe, preserved unchanged.
- `src/components/content/`: section rendering and homepage slider.
- `src/components/layout/`: header and footer reused within this site.
- `src/styles/site.css`: this site's global colours, typography and responsive styles.
- `src/hooks/useSiteMotion.js`: existing scroll animations.
- `src/content/images.js`: images currently displayed on the site.
- `server/interest.mjs`: this site's registration API.

See [the content audit](docs/CONTENT-AUDIT.md) for unfinished entries in the supplied wireframe. International office addresses in that source are company content, not separate website configurations, and remain unchanged.

## Indian site deployment

`deploy/nginx.conf.example` contains one site only. Replace `en-india.example.com` with the real Indian domain and upload `dist/` to the configured document root. Test the Nginx configuration and enable HTTPS before launch. No server or domain changes have been performed.

The optional registration API uses `deploy/esperer-api.service` and `deploy/api.env.example`. Replace the allowed origin with the Indian domain. Keep registration storage outside the web root, owned by the API service account; it defaults to `.data/interest` locally and `/var/lib/esperer/interest` in the deployment template. Records are stored privately, not emailed automatically. The API still validates input and consent and applies origin, size and rate limits.

Future changes will be made page by page and section by section in this Indian site.
