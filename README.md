# vector-video

A Claude Code skill that makes short, minimal product videos for apps, websites and GitHub repos. It
draws everything in code with [Remotion](https://www.remotion.dev): no screenshots, no stock footage.
One composition renders 16:9, 1:1 and 9:16.

| [![Convrt](examples/convrt-poster.jpg)](examples/convrt-intro.mp4) | [![Wheelie](examples/wheelie-poster.jpg)](examples/wheelie-intro.mp4) | [![Crispwall](examples/crispwall-poster.jpg)](examples/crispwall-intro.mp4) |
|---|---|---|
| [Convrt](https://github.com/atuuuuuuu/Convrt), 23 s | [Wheelie](https://github.com/atuuuuuuu/Wheelie), 23 s | [Crispwall](https://github.com/atuuuuuuu/crispwall), 22 s |

Click a picture to watch the video. Each one took a single Claude Code session with this skill.

## Install

```
/plugin marketplace add atuuuuuuu/vector-video
/plugin install vector-video@vector-video
```

Then ask for it in plain words: "make an intro video for this repo", "a 20 second launch video for my
app, Apple style", "a vertical promo for TikTok".

You need Node 18 or later. The skill installs Remotion into a `video/` folder in your project.

## What it does

1. Reads your README, site and brand files (colours, fonts, logo), so every claim on screen is one
   you already make.
2. Optionally studies 2-4 reference videos you name (downloaded with yt-dlp).
3. Writes a beat table: 5-7 scenes, 20-30 seconds.
4. Builds the film from a tested kit: word-by-word headlines, cards, chips, keycaps, counters, a cursor
   and an end card.
5. Reviews its own work. It renders a contact sheet, one image with a frame every half second,
   in 16:9 and 9:16, then reads it and fixes problems: unreadable text, orphan words, overlaps,
   clipped labels, effects too small to see. It repeats until a round finds nothing.
6. Renders the MP4s and a poster, and adds them to your README.

![Contact sheet of the Convrt video](examples/contact-sheet.jpg)

## Layout

```
skills/vector-video/
  SKILL.md              the workflow Claude follows
  template/             a working Remotion 4 project
    src/kit.tsx         the pieces
    src/Sheet.tsx       contact sheets for review
    src/Film.tsx        an example film
    src/Root.tsx        registers each film in every size
  scripts/scaffold.mjs  copies the template into your project and installs it
```

You can use the template without Claude: `node skills/vector-video/scripts/scaffold.mjs video`, then
`cd video && npx remotion studio src/index.ts`.

## License

MIT. Remotion has its own license: free for individuals and small companies, and larger companies
need a company license. See [remotion.dev/license](https://www.remotion.dev/license).
