/**
 * ─────────────────────────────────────────────────────────────
 *  தன்னேர் இலாத தமிழ் — lyric + scene timing (EDIT ME)
 * ─────────────────────────────────────────────────────────────
 *  All times are in SECONDS of the audio file
 *  `public/12th Std (Unit 1 - High Search).mp3` (101.23 s).
 *
 *  Run `npm run dev`, scrub the timeline, and nudge the numbers
 *  below. The Studio hot-reloads on save.
 *
 *  LINES  = the 4 lines of the poem (text + 1-line meaning)
 *  CUES   = every time a line is sung (lines repeat across passes)
 *  SCENES = which visual scene is on screen when
 */

export type PoemLine = {
  tamil: string;
  english: string;
};

export const LINES: PoemLine[] = [
  {
    tamil: "ஓங்கலிடை வந்து உயர்ந்தோர் தொழவிளங்கி",
    english:
      "Rising between the great mountains and shining as the wise worship it,",
  },
  {
    tamil: "ஏங்கொலிநீர் ஞாலத் திருளகற்றும் - ஆங்கவற்றுள்",
    english:
      "dispelling darkness across the roaring ocean-girt world — of those two wonders,",
  },
  {
    tamil: "மின்னேர் தனியாழி வெங்கதிரொன் றேனையது",
    english: "one is the radiant, single-wheeled Sun; and the other",
  },
  {
    tamil: "தன்னேர் இலாத தமிழ்!",
    english: "is matchless, peerless Classical Tamil!",
  },
];

export type Cue = {
  /** index into LINES (0-3) */
  line: number;
  /** seconds */
  start: number;
  /** seconds */
  end: number;
};

export const CUES: Cue[] = [
  // ── Pass 1 ──────────────────────────────
  { line: 0, start: 17.6, end: 23.6 },
  { line: 1, start: 23.6, end: 29.6 },
  { line: 2, start: 29.6, end: 38.8 },
  { line: 3, start: 38.8, end: 42.4 },
  // ── Pass 2 ──────────────────────────────
  { line: 0, start: 52.6, end: 58.4 },
  { line: 1, start: 58.4, end: 66.4 },
  { line: 2, start: 66.4, end: 73.8 },
  { line: 3, start: 73.8, end: 76.8 },
  // ── Pass 3 · Fast Recall Drop ───────────
  { line: 0, start: 77.0, end: 79.2 },
  { line: 1, start: 79.2, end: 80.7 },
  { line: 2, start: 80.7, end: 82.0 },
  { line: 3, start: 82.0, end: 86.2 },
  { line: 2, start: 86.2, end: 88.6 },
  // ── Outro tags ──────────────────────────
  { line: 3, start: 90.5, end: 93.6 },
  { line: 3, start: 97.5, end: 100.6 },
];

export type SceneId =
  | "intro"
  | "dawn"
  | "celestial"
  | "simile"
  | "recall"
  | "outro";

export type SceneSpan = { id: SceneId; start: number; end: number };

export const SCENES: SceneSpan[] = [
  { id: "intro", start: 0, end: 17.2 },
  { id: "dawn", start: 17.2, end: 29.4 }, // lines 1–2
  { id: "celestial", start: 29.4, end: 42.6 }, // lines 3–4
  { id: "simile", start: 42.6, end: 52.4 }, // instrumental: meaning card
  { id: "dawn", start: 52.4, end: 66.2 }, // lines 1–2 (pass 2)
  { id: "celestial", start: 66.2, end: 76.9 }, // lines 3–4 (pass 2)
  { id: "recall", start: 76.9, end: 89.6 }, // fast recall drop
  { id: "outro", start: 89.6, end: 101.23 }, // revision recap
];

export const FPS = 30;
export const AUDIO_DURATION_SECONDS = 101.23;
export const AUDIO_FILE = "12th Std (Unit 1 - High Search).mp3";

/** Scenes that show their own all-lines manuscript card instead of the karaoke card. */
export const SCENES_WITHOUT_KARAOKE: SceneId[] = ["intro", "recall", "outro"];
