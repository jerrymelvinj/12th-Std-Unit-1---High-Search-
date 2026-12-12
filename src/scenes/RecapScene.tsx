import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { C, SANS_FONT, TAMIL_FONT, W, H } from "../theme";
import { clamp, Embers, fitTamil, Stars, Vignette } from "../shared";

const LINE_SIZE = Math.min(...LINES.map((l) => fitTamil(l.tamil, 1400, 52)));
import { CUES, LINES } from "../lyrics";

const activeLineAt = (t: number): number | null => {
  const c = CUES.find((q) => t >= q.start && t < q.end);
  return c ? c.line : null;
};

/**
 * Golden manuscript card with all 4 lines.
 *  mode "recall" – Fast Recall Drop (pulsing, energetic)
 *  mode "outro"  – Revision recap with “Loop & Memorize” badge
 */
export const RecapScene: React.FC<{ durSec: number; startSec: number; mode: "recall" | "outro" }> = ({
  durSec,
  startSec,
  mode,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const abs = startSec + t;
  const active = activeLineAt(abs);
  const recall = mode === "recall";

  const cardIn = spring({ frame, fps, config: { damping: recall ? 14 : 22, mass: recall ? 0.7 : 1 } });
  const badgeIn = spring({ frame: frame - fps * (recall ? 0.4 : 1.0), fps, config: { damping: 12 } });
  const pulse = recall ? 0.5 + 0.5 * Math.sin(frame * 0.5) : 0.5 + 0.5 * Math.sin(frame * 0.12);
  const finalFade = mode === "outro" ? interpolate(t, [durSec - 1.2, durSec - 0.1], [1, 0], clamp) : 1;
  const lineBase = recall ? 0.25 : 0.55;

  return (
    <AbsoluteFill style={{ background: "#05040F", opacity: finalFade }}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{ position: "absolute" }}>
        <defs>
          <radialGradient id="recapBg" cx="50%" cy="50%">
            <stop offset="0%" stopColor={recall ? "#3A1A2E" : "#2A1A40"} />
            <stop offset="100%" stopColor="#05040F" />
          </radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#recapBg)" />
        {/* rotating sunburst */}
        <g transform={`rotate(${frame * (recall ? 0.6 : 0.12)} 960 540)`} opacity={recall ? 0.16 + pulse * 0.08 : 0.1}>
          {Array.from({ length: 36 }).map((_, i) => {
            const a = (i / 36) * Math.PI * 2;
            const b = a + Math.PI / 72;
            return <path key={i} d={`M 960 540 L ${960 + Math.cos(a) * 1400} ${540 + Math.sin(a) * 1400} L ${960 + Math.cos(b) * 1400} ${540 + Math.sin(b) * 1400} Z`} fill={C.gold} />;
          })}
        </g>
        {recall &&
          Array.from({ length: 18 }).map((_, i) => {
            const y = 40 + ((i * 61) % 1000);
            const x = ((frame * (40 + (i % 5) * 12) + i * 300) % (W + 600)) - 300;
            return <rect key={i} x={x} y={y} width={220} height={2} fill="#FFE3A0" opacity={0.25} />;
          })}
        <Stars opacity={0.5} frame={frame} seed="rc" maxY={H} count={90} />
        <Embers frame={frame} count={recall ? 50 : 36} seed="rcem" />
      </svg>

      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}>
        <div
          style={{
            position: "relative",
            width: 1720,
            padding: "46px 70px 40px",
            borderRadius: 30,
            background: "linear-gradient(180deg, rgba(28,20,40,0.88) 0%, rgba(12,9,22,0.92) 100%)",
            border: `2px solid rgba(255,209,102,${recall ? 0.45 + pulse * 0.45 : 0.6})`,
            boxShadow: `0 40px 120px rgba(0,0,0,0.6), 0 0 ${recall ? 30 + pulse * 40 : 40}px rgba(255,190,80,${recall ? 0.25 : 0.18}), inset 0 0 60px rgba(255,209,102,0.05)`,
            transform: `scale(${0.9 + cardIn * 0.1})`,
            opacity: cardIn,
          }}
        >
          {/* corner ornaments */}
          {[
            { top: 14, left: 14 },
            { top: 14, right: 14 },
            { bottom: 14, left: 14 },
            { bottom: 14, right: 14 },
          ].map((pos, i) => (
            <div key={i} style={{ position: "absolute", ...pos, color: C.gold, fontSize: 26, opacity: 0.8 }}>
              ❖
            </div>
          ))}

          {/* header row */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 26 }}>
            <div>
              <div style={{ fontFamily: SANS_FONT, fontWeight: 800, fontSize: 22, letterSpacing: 6, color: C.gold }}>
                {recall ? "⚡ FAST RECALL DROP" : "REVISION RECAP"}
              </div>
              <div style={{ fontFamily: TAMIL_FONT, fontWeight: 700, fontSize: 30, color: C.cream, marginTop: 2 }}>
                {recall ? "விரைவு நினைவூட்டல்" : "மீள்பார்வை · தன்னேர் இலாத தமிழ்"}
              </div>
            </div>
            <div
              style={{
                padding: "12px 26px",
                borderRadius: 999,
                background: `linear-gradient(90deg, ${C.goldDeep}, ${C.gold})`,
                color: "#2A1606",
                fontFamily: SANS_FONT,
                fontWeight: 800,
                fontSize: 22,
                display: "flex",
                gap: 10,
                alignItems: "center",
                transform: `scale(${badgeIn * (recall ? 1 + pulse * 0.03 : 1)})`,
                boxShadow: "0 8px 30px rgba(255,190,80,0.35)",
              }}
            >
              <span>↻ Loop &amp; Memorize —</span>
              <span style={{ fontFamily: TAMIL_FONT, fontWeight: 800 }}>நேரிசை வெண்பா</span>
            </div>
          </div>

          <div style={{ height: 2, background: "linear-gradient(90deg, transparent, rgba(255,209,102,0.7), transparent)", marginBottom: 22 }} />

          {/* the 4 lines */}
          {LINES.map((l, i) => {
            const on = active === i;
            const lineIn = spring({ frame: frame - (recall ? i * 3 : 8 + i * 6), fps, config: { damping: 18 } });
            return (
              <div
                key={i}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 26,
                  padding: "10px 22px",
                  borderRadius: 16,
                  background: on ? "rgba(255,209,102,0.12)" : "transparent",
                  opacity: lineIn,
                  transform: `translateX(${(1 - lineIn) * -40}px)`,
                }}
              >
                <div
                  style={{
                    width: 46,
                    height: 46,
                    borderRadius: 999,
                    flexShrink: 0,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: SANS_FONT,
                    fontWeight: 800,
                    fontSize: 22,
                    color: on ? "#2A1606" : C.gold,
                    background: on ? C.gold : "transparent",
                    border: `2px solid ${C.gold}`,
                  }}
                >
                  {i + 1}
                </div>
                <div
                  style={{
                    fontFamily: TAMIL_FONT,
                    fontWeight: 700,
                    fontSize: LINE_SIZE,
                    whiteSpace: "nowrap",
                    transformOrigin: "left center",
                    transform: `scale(${on ? 1.05 : 1})`,
                    lineHeight: 1.55,
                    color: on ? C.gold : `rgba(255,244,220,${active === null ? 0.92 : lineBase + 0.3})`,
                    textShadow: on ? "0 0 24px rgba(255,209,102,0.55)" : "none",
                  }}
                >
                  {l.tamil}
                </div>
              </div>
            );
          })}

          {/* meaning footer */}
          <div style={{ height: 2, background: "linear-gradient(90deg, transparent, rgba(255,209,102,0.5), transparent)", margin: "22px 0 16px" }} />
          <div
            style={{
              fontFamily: SANS_FONT,
              fontWeight: 500,
              fontSize: 26,
              textAlign: "center",
              color: "rgba(255,244,220,0.85)",
              fontStyle: active !== null ? "italic" : "normal",
              minHeight: 36,
            }}
          >
            {active !== null
              ? `“${LINES[active].english}”`
              : mode === "outro"
                ? "12th Std Samacheer Kalvi · Tamil Unit 1 · Memory Poem — Board Exam Ready"
                : "Say it with the music — line by line!"}
          </div>
        </div>
      </AbsoluteFill>
      <Vignette strength={0.5} />
    </AbsoluteFill>
  );
};
