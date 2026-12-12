import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { C, SANS_FONT, TAMIL_FONT } from "./theme";
import { CUES, LINES, SCENES, SCENES_WITHOUT_KARAOKE } from "./lyrics";
import { clamp, fitTamil } from "./shared";

const FADE = 0.45;

/** Lower-centre glass karaoke card: active line in gold, next line dim, 1-line English meaning. */
export const Karaoke: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  // which cue to display: the active one, else the nearest within the fade window
  let idx = CUES.findIndex((c) => t >= c.start && t < c.end);
  if (idx === -1) {
    let best = Infinity;
    CUES.forEach((c, i) => {
      const d = t < c.start ? c.start - t : t - c.end;
      if (d < best && d < FADE + 0.2) {
        best = d;
        idx = i;
      }
    });
  }

  // card visibility: soft edges around every cue, hidden in scenes that have their own card
  const cueVis = Math.max(
    0,
    ...CUES.map((c) => interpolate(t, [c.start - FADE, c.start, c.end, c.end + FADE], [0, 1, 1, 0], clamp)),
  );
  const hidden = Math.max(
    0,
    ...SCENES.filter((s) => SCENES_WITHOUT_KARAOKE.includes(s.id)).map((s) =>
      interpolate(t, [s.start - 0.3, s.start, s.end, s.end + 0.3], [0, 1, 1, 0], clamp),
    ),
  );
  const vis = cueVis * (1 - hidden);
  if (idx === -1 || vis <= 0.001) return null;

  const cue = CUES[idx];
  const next = CUES[idx + 1];
  const showNext = next && next.start - cue.end < 3;
  const local = frame - Math.round(cue.start * fps);
  const enter = spring({ frame: local, fps, config: { damping: 20, mass: 0.7 } });
  const progress = interpolate(t, [cue.start, cue.end], [0, 1], clamp);

  return (
    <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "center", paddingBottom: 46 }}>
      <div
        style={{
          width: 1560,
          padding: "26px 60px 24px",
          borderRadius: 28,
          background: "linear-gradient(180deg, rgba(14,10,30,0.62), rgba(8,6,20,0.78))",
          border: "1.5px solid rgba(255,209,102,0.35)",
          boxShadow: "0 24px 70px rgba(0,0,0,0.55), inset 0 1px 0 rgba(255,255,255,0.08)",
          backdropFilter: "blur(14px)",
          WebkitBackdropFilter: "blur(14px)",
          textAlign: "center",
          opacity: vis,
          transform: `translateY(${(1 - vis) * 30}px)`,
        }}
      >
        {/* active line */}
        <div
          key={`a${idx}`}
          style={{
            fontFamily: TAMIL_FONT,
            fontWeight: 800,
            fontSize: fitTamil(LINES[cue.line].tamil, 1420, 58),
            lineHeight: 1.45,
            color: C.gold,
            textShadow: "0 0 26px rgba(255,209,102,0.45), 0 2px 0 rgba(0,0,0,0.4)",
            transform: `translateY(${(1 - enter) * 34}px)`,
            opacity: 0.35 + enter * 0.65,
            whiteSpace: "nowrap",
          }}
        >
          {LINES[cue.line].tamil}
        </div>

        {/* karaoke progress */}
        <div style={{ margin: "6px auto 10px", width: 520, height: 4, borderRadius: 4, background: "rgba(255,209,102,0.15)", overflow: "hidden" }}>
          <div
            style={{
              width: `${progress * 100}%`,
              height: "100%",
              background: `linear-gradient(90deg, ${C.goldDeep}, ${C.gold}, #FFF3C4)`,
              boxShadow: `0 0 12px ${C.gold}`,
            }}
          />
        </div>

        {/* next line (dim) */}
        <div
          style={{
            fontFamily: TAMIL_FONT,
            fontWeight: 600,
            fontSize: showNext ? fitTamil(LINES[next.line].tamil, 1300, 32) : 32,
            lineHeight: 1.5,
            color: "rgba(255,244,220,0.38)",
            minHeight: 48,
            whiteSpace: "nowrap",
          }}
        >
          {showNext ? LINES[next.line].tamil : " "}
        </div>

        {/* meaning */}
        <div
          style={{
            marginTop: 8,
            fontFamily: SANS_FONT,
            fontWeight: 500,
            fontStyle: "italic",
            fontSize: 26,
            color: "rgba(255,244,220,0.88)",
            opacity: enter,
          }}
        >
          {LINES[cue.line].english}
        </div>
      </div>
    </AbsoluteFill>
  );
};
