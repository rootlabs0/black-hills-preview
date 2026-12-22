# Black Hills Adventure Tours: homepage preview

A design preview by Root Labs. Astro + TypeScript, static output, no framework runtime, no analytics and no requests to other hosts.

## Run it

Node 22.12 or newer.

```
npm install
npm run dev       # http://localhost:4321
npm run check     # types
npm run build     # dist/
npm run preview   # serves dist/
```

## Publish it on GitHub Pages

1. Push to `main`.
2. In the repository: Settings → Pages → Source: **GitHub Actions**.

`.github/workflows/deploy.yml` type-checks, builds and publishes on every push to `main`. It passes the address and folder (`/<repo>/`) to the build, so the repository can have any name, and a custom domain works without code changes. In code, write every link to a file or page as `at('/path')` (`src/lib/url.ts`).

## Preview only, change before a real launch

- **Hidden from search:** every page has `noindex`, so it doesn't compete with the company's site. It is one line in `src/layouts/Base.astro`. Anyone with the link can open the page.
- **Sample values:** group sizes and difficulty (and seasons, which are not shown) are placeholders, except the Christmas tour's group size and season. They are marked `sample()` in `src/data/tours.ts`. Prices and lengths are the real ones; two tours are "Price on request". Other facts are in `src/data/facts.ts`.
- **Draft label:** in the footer's bottom strip (`.footer__draft` in `src/components/Footer.astro`). Remove at launch.
- **Booking:** the buttons open a demo dialog. Nothing is sent and FareHarbor is not called.
- **Search:** jumps to the first tour that matches; there is no search index.
- **Photos and footage:** stand-ins from Wikimedia Commons and Mixkit, credited on `/credits/`. The people are not the company's guests.
- **To confirm with the owner:** what "gear" and "light snacks" include (the drawings show a daypack and a snack bag).

## Checks (22 December 2026, built for a `/<repo>/` folder)

- Type check: 0 errors, 0 warnings.
- Chromium, Firefox and WebKit: no page errors, failed files or requests to other hosts. Page transition, tour filter, booking dialog, search, gear line, 404 page and reduced motion work. No sideways scroll from 320 to 1600 px.
- Lighthouse mobile, three runs on a busy PC: performance 82, 93, 100 (median 93, target 95); accessibility and best practices 100; LCP 1.4 s; CLS 0; 340 KB. SEO is 63 only because of `noindex`.
