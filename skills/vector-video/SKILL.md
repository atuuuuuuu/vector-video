---
name: vector-video
description: Makes a short, minimal, Apple-style vector product video (launch film, intro, promo) for an app, website or open-source repo with Remotion. Everything is drawn in code (no screenshots or stock footage), and one composition renders 16:9, 1:1 and 9:16. Includes a tested kit (word-by-word headlines, cards, keycaps, chips, counters, cursor, end card), contact-sheet review so Claude can check the whole film in one image, and a fix loop. Use when the user asks for an intro video, promo video, launch video, product film, explainer, "video like Apple / Facebook / Instagram ads", or a video for a GitHub repo or README.
---

# vector-video

A 20-30 s film: one idea per scene, a new beat every 1-1.5 s, off-white or brand-dark background, the
product's own colours and fonts, flat vector UI drawn from shapes. Ends on logo + one line + URL.

The template in `template/` is a working Remotion 4 project. `template/src/kit.tsx` holds the pieces;
`template/src/Film.tsx` is an example film that uses most of them.

## 1. Facts first (don't skip)

Read the product before writing a frame:

- README, landing page, release notes: what it does in one sentence, the one gesture or flow that shows
  it, 3-5 facts (platform, price, privacy, limits). Every word on screen must be traceable to these.
  Don't invent numbers, users, ratings, or features. If a claim is soft ("uses no measurable CPU"), keep
  it soft on screen.
- Brand: CSS variables / Tailwind config / design tokens, the app icon and logo (redraw simple marks as
  SVG paths), font family (install the matching `@fontsource-variable/*` package).
- Install / open line for the end card: the real URL, `brew install …`, or store name.

## 2. Optional: study references

If the user names a style ("like the Apple / Linear / Arc launch videos"), pull 2-4 short references:

```bash
pip install yt-dlp   # or: uv tool install yt-dlp
yt-dlp -f "135/134/18" -o "refs/%(id)s.%(ext)s" "<url>"   # 480p video-only works without a JS runtime
```

Look at them with a system ffmpeg (Remotion's bundled ffmpeg has almost no filters):
`ffmpeg -i refs/x.mp4 -vf "fps=1,scale=320:-2,tile=6x5" -frames:v 1 refs/x-sheet.png`, then Read the
PNG. Note pace (seconds per beat), type size, how text enters, how the UI is simplified, how it ends.
Don't copy their assets, words or music.

## 3. Script as a beat table

Write it before code, 5-7 scenes, 20-30 s total at 30 fps:

| Scene | Frames | On screen | Beat |
|---|---|---|---|
| Hello | 75 | "Hold Shift." / "Drop. Done." | promise in 6 words or fewer |
| Demo | 150-180 | the one gesture, drawn | show, don't list |
| Detail | 100-130 | second feature or variant | |
| Facts | 80-100 | 3-6 chips or one counter | |
| Trust | 80-100 | privacy / free / open source | |
| End | 100-110 | logo, name, one line, URL | hold 2 s or more |

Headline rules: 6 words or fewer, accent colour on 1-2 key words, sentence case, full stops, no
exclamation marks.

## 4. Build

```bash
node <skill-dir>/scripts/scaffold.mjs <repo>/video     # copies template + npm install
```

- Copy `src/Film.tsx` to `src/<Product>.tsx`, rename the export, set `theme`, write the scenes.
- Register it in `src/Root.tsx`: `film('<Product>', <Product>, DURATION)`. That creates `<Product>`,
  `<Product>Square`, `<Product>Vertical`, `<Product>Sheet`, `<Product>VerticalSheet`.
- Size everything with `u` (from `useU()`): 1 u = 1 px at a 1080 px short side. Use `useLayout()` to
  switch rows to columns on `'tall'`.
- A scene is a component `({ len }) => <Scene len={len}>…</Scene>`; list them as
  `const SCENES: SceneList = [[75, Hello], [150, Demo], …]` and `Timeline` passes each its `len`.
  Time inside a scene is local (frame 0 = scene start).
- `npx tsc --noEmit -p .` must pass. If the repo lints with Biome or ESLint, lint `video/` too and
  exclude `video/node_modules` and `video/out` in its config.

Kit (`kit.tsx`):

| Piece | Use |
|---|---|
| `ThemeProvider`, `Theme` | colours + fonts; `ink` = text colour on cards |
| `Backdrop` | background (radial wash if `bg2`) |
| `Timeline`, `SceneList`, `total()` | scenes back to back, total duration |
| `Scene` | centred column, fade/blur in and out |
| `Words` | headline word by word, `accent` indexes, balanced wrapping |
| `Sub` | muted line under a headline |
| `Card`, `Chip`, `Keycap`, `Counter`, `Icon`, `Cursor` | UI pieces |
| `Pin` | caption or keycap band at the top or bottom, full width |
| `EndCard` | logo, name, line, URL |
| `enter`, `ramp`, `usePop`, `OUT`, `INOUT` | motion helpers |

## 5. Review loop (required, up to 4 rounds)

Render the contact sheets and look at them (Read the PNG):

```bash
npx remotion still src/index.ts <Product>Sheet out/sheet.png --scale=1.5
npx remotion still src/index.ts <Product>VerticalSheet out/vsheet.png
```

Each tile is labelled with its frame number. Then render full-size stills of the busiest frames
(`npx remotion still src/index.ts <Product> out/f.png --frame=<n>`) and check:

1. Text is readable on its background. Light cards on a dark theme need `ink`, or chip and key text
   disappears.
2. No orphan word on 9:16, no text past the edges, no clipped labels (shrink labels when a ring or row
   has 8+ items).
3. Nothing covers what the viewer should read (a dragged item over a label, a cursor over a word).
4. Each scene's main beat is fully visible for 1 s or more before it exits; the end card holds 2 s.
5. Before/after effects read at full size (blur must scale with `u`; 7 px on a 1300 px picture is
   invisible).
6. Every claim matches step 1.

Fix, re-render the sheet, look again. Stop when a round finds nothing.

## 6. Render and ship

```bash
npx remotion render src/index.ts <Product> out/<product>-intro.mp4 --crf=18
npx remotion render src/index.ts <Product>Vertical out/<product>-intro-vertical.mp4 --crf=18
npx remotion still src/index.ts <Product> out/<product>-intro-poster.png --frame=<end card frame>
```

In the product repo: keep the project in `video/` (gitignore `node_modules/` and `out/`), copy the MP4
and poster to `docs/media/` (or `assets/`), and add to the README:

```markdown
[![Intro video](docs/media/<product>-intro-poster.png)](docs/media/<product>-intro.mp4)
```

A committed MP4 shows in the README as a link, so the poster image is the clickable preview. For
socials, the 9:16 file is for Reels, TikTok and Shorts; add music in the app (trending sounds), not in
the render.

## Gotchas found while building this

- `<Freeze>` inside a 1-frame composition shows only the background: `<Sequence>`s past the
  composition's length don't mount. Sheets get the film's full length (Root.tsx does this).
- An absolutely positioned box has no width, so text in it wraps early. Use `Pin`.
- SVG gradient and clip ids must be unique per instance (pass an `id` prop), or the second copy paints
  with the first one's gradient.
- Remotion's bundled ffmpeg lacks `select`, `tile`, `fps` and `drawtext`. Review in Remotion (the
  Sheet), not with that ffmpeg.
- On Windows, call ffmpeg without a shell (`execFileSync` with an args array); `npx` plus quotes
  mangles filter commas.
- `text-wrap: balance` needs the words as inline content with real spaces between them; flex rows
  can't balance.
- Don't name a component `Number`, `Map` or `Set` (shadows the globals).
