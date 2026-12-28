# Creative Town client films

The seven films use video supplied by the studio. The poster for each film is a frame from the same footage. The four room studies below them are illustrative concepts.

## Source cuts

All source names start with `WhatsApp Video 2026-12-23 at ` and end in `.mp4`. The times below are seconds into those original files, in edit order. Only the WebP covers and silent H.264 edits belong in `public/work`.

| Film | Source name suffix | Source intervals | Cover time in edit |
| --- | --- | --- | --- |
| Open-plan apartment | 16.38.24 | 30.09–32.02, 51.46–54.98, 75.60–78.82, 33.50–37.15 | 11.04 |
| Taupe kitchen | 16.38.04 | 0.12–6.62 | 6.45 |
| Living & dining | 16.41.33 (3) | 2.75–9.25, 16.85–22.45 | 7.08 |
| Glass pendants | 16.38.03 | 0.14–6.60, 7.20–11.98 | 1.13 |
| Graphite kitchen | 16.41.37 (2) | 8.70–16.35 | 3.55 |
| Styling salon | 16.41.41 | 0.50–5.35, 81.75–86.10, 113.98–117.68 | 13.60 |
| Media wall | 16.41.34 (1) | 4.22–11.93 | 9.20 |

The edits use 24 fps, approximately 80% speed and short dissolves between shots. The kitchen in graphite needed a clockwise quarter turn. The salon file had its own rotation metadata. Stabilisation on five films uses a small crop. The taupe kitchen and glass pendants retain the original framing. Colour and contrast adjustments are light. The exports omit audio, source metadata and chapters and support fast start.

## Gallery behaviour

The homepage carousel shows the six portrait covers. The Projects page leads with the apartment walkthrough and displays all seven. Both use the same player. The video element mounts only after a visitor selects a film and unmounts on close. The player keeps the original aspect ratio. Previous and next, arrow keys and Escape work outside the native playback controls.

The consultation link uses `/contact?work=<slug>`. A recognised selection fills the project note and residential or commercial service. Visitors can edit the draft before sending.

Update `lib/films.ts` and the matching MP4 and WebP files together. Keep the project names descriptive. Confirm permission for public use with the studio before launch. With the preview server running, use `node scripts/check-films.mjs` to test playback, downloads, layout, keyboard controls and the consultation link.
