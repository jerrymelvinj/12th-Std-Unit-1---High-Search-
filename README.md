# தன்னேர் இலாத தமிழ் — 12th Std Tamil Memory Poem Lyric Video

A 1920×1080 · 30 fps **Remotion (React + TypeScript)** karaoke lyric video for the
Samacheer Kalvi 12th Standard Tamil (Unit 1) memory poem *“தன்னேர் இலாத தமிழ்”*
(தண்டியலங்கார உரை மேற்கோள் பாடல்), synced to
`public/12th Std (Unit 1 - High Search).mp3` (101.2 s).

## Quick start

```bash
npm install
npm run dev        # Remotion Studio – scrub, preview, tweak timing
npm run build      # renders out/thanner-ilatha-tamil.mp4
```

## Adjusting the sync — `src/lyrics.ts`

Everything time-related lives in one file (all values in **seconds**):

| Export   | What it controls |
| -------- | ---------------- |
| `LINES`  | The 4 poem lines + 1-line English meanings |
| `CUES`   | Every time a line is sung (`{ line, start, end }`) – the song runs the poem in 2 full passes, a fast-recall drop and two closing “தன்னேர் இலாத தமிழ்” tags |
| `SCENES` | Which visual scene is on screen and when |

Save the file while `npm run dev` is running and the Studio hot-reloads.
The first timings were found from a speech-to-text pass over the track; the
fast-recall section (77–89 s) is the least certain, so check it by ear.

## Scenes

| Time (s)   | Scene | Visual |
| ---------- | ----- | ------ |
| 0 – 17     | `intro` | Golden Tamil archway (தோரணவாயில்) between towering peaks (ஓங்கல்), Kuthuvilakku lamps, title card |
| 17 – 29    | `dawn` | Lines 1–2 – dawn between பொதிகை மலை & உதயகிரி, worshippers on the shore, light sweeping the roaring ocean (ஏங்கொலிநீர் ஞாலம்) while darkness recedes |
| 29 – 43    | `celestial` | Lines 3–4 – split frame: single-wheeled Sun chariot (தனியாழி வெங்கதிர்) ↔ “தமிழ்” rising with a crown of light over palm-leaf manuscripts |
| 43 – 52    | `simile` | Instrumental – simile explainer: Sun removes outer darkness, Tamil removes inner ignorance; meaning of “தன்னேர் இலாத” |
| 52 – 77    | `dawn` → `celestial` | Pass 2 |
| 77 – 90    | `recall` | Fast Recall Drop – all 4 lines on a pulsing manuscript card, active line highlighted |
| 90 – 101   | `outro` | Revision recap with the “Loop & Memorize — நேரிசை வெண்பா” badge |

The karaoke card (lower centre, dark glass) shows the active line in gold `#FFD166`,
the next line dimmed, a progress bar and the English meaning. It is hidden in the
intro / recall / outro scenes, which have their own all-lines card.

## Fonts

Google Fonts **Noto Serif Tamil** and **Plus Jakarta Sans** are bundled as variable
fonts in `public/fonts` (SIL Open Font License, see the `OFL-*.txt` files) and loaded
with `@remotion/fonts`, so renders work offline and every weight is available.

## Project layout

```
src/
  lyrics.ts            ← timing (edit me)
  theme.ts             colours + font loading
  shared.tsx           mountains, waves, sun, lamp, particles…
  Karaoke.tsx          lower-centre glass lyric card
  Video.tsx            scene sequencing + cross-fades + audio
  Root.tsx / index.ts  composition registration
  scenes/              Intro, Dawn, Celestial, Simile, Recap (recall + outro)
```
