# Creative Town Design Studio

Next.js App Router, TypeScript, React, local fonts, Embla and an on-demand Three.js furniture viewer. All 18 public pages render to static HTML at build time. Deploy to a Next.js host with the image optimiser enabled.

## Preview and verification

Use Node 24 and npm. Install with `npm ci`, then run `npm run dev`. For the production preview, run `npm run build` and `npm start`. Open http://localhost:3000.

- `npm run check` checks TypeScript and `npm run lint` runs ESLint.
- With the production server running and desktop Chrome installed, `npm run test:browser` checks the sitemap, all 18 routes, viewport overflow, heading and metadata coverage, internal links, menus, sliders, room details, 3D selection, brief, FAQ, reduced motion and 404. Set PREVIEW_URL to use another local port. Screenshots go to .qa/.
- [Client films](docs/portfolio.md) lists the source cuts, cover times and player behaviour. Run `node scripts/check-films.mjs` against the local production preview to check the seven films. See the [gallery](docs/portfolio.jpg) and [mobile player](docs/player-mobile.jpg).
- [Site map](docs/sitemap.md) and [responsive wireframes](docs/wireframes.html) document the page hierarchy. Open the HTML file in a browser.
- Run `node scripts/motion-check.mjs` with the local server running to exercise the opening animation, lighting slider, 3D rotation and scroll behavior.
- [Desktop](docs/desktop.jpg), [phone](docs/mobile.jpg), [evening](docs/evening.jpg) and [3D viewer](docs/table.jpg) show the production preview. See the [design notes](docs/design.md) for the visual direction.

## Before a public launch

1. Set SITE_URL to the final HTTPS origin in the deployment environment, then build. On Vercel the project production URL is the fallback. Local previews use http://localhost:3000. The setting drives canonicals, structured data, social URLs, robots.txt and sitemap.xml. Verify those URLs on the public host before submitting sitemap.xml to search engines.
2. Confirm the handwritten designer name, service scope and studio contact information in lib/studio.ts and lib/services.ts. The location link searches for the printed address. Replace it with the verified map listing if available. The header uses a vector adaptation of the supplied door mark and a horizontal wordmark.
3. The client films in public/work use footage supplied by the studio. Confirm publication permission before launch. The separate room studies in lib/projects.ts are illustrative concepts. [Image prompts and local files](docs/photography.md) document the generated assets.
4. The consultation form builds a mailto draft for the studio or copies a brief locally. Visitors send their email themselves. No server inbox, analytics, appointment reservation or external form provider is connected.

## Content and interaction

Edit services, room studies, journal and contact information in lib/. The home page uses process stages and design principles in place of unverified performance figures and testimonials. The silent room tour uses timed crossfades, pause and step controls. Selecting a point in a room reveals its material or layout note.

The home page pairs original daylight and evening views of the same room. Drag the lighting slider or select the sun or moon. The opening sequence and scroll effects respect reduced motion. Browsers without scroll timeline support display the content in its resting position.

The 3D studio loads as visitors approach the furniture section. The furniture service and dining concept pages also offer it in a dialog. Drag, press an arrow key or use the buttons to rotate. Compare finishes, select a length, add two chairs and check the overhead view. The choices transfer to the editable brief. The sizes and materials illustrate a design idea. On devices without WebGL 2, a static dining photograph accompanies the finish and length controls.
