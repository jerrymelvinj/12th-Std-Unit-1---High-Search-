import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { C, SANS_FONT, TAMIL_FONT, W, H } from "../theme";
import { clamp, Embers, fitTamil, Stars, SunDisc, Vignette } from "../shared";

const Panel: React.FC<{
  delay: number;
  icon: React.ReactNode;
  title: string;
  titleEn: string;
  body: string;
  bodyEn: string;
}> = ({ delay, icon, title, titleEn, body, bodyEn }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: frame - delay, fps, config: { damping: 18 } });
  return (
    <div
      style={{
        width: 620,
        padding: "34px 40px 38px",
        borderRadius: 28,
        background: "linear-gradient(180deg, rgba(30,20,60,0.72), rgba(10,8,28,0.82))",
        border: "1.5px solid rgba(255,209,102,0.45)",
        boxShadow: "0 30px 80px rgba(0,0,0,0.5), inset 0 0 40px rgba(255,209,102,0.06)",
        textAlign: "center",
        opacity: s,
        transform: `translateY(${(1 - s) * 50}px)`,
      }}
    >
      <div style={{ height: 210, display: "flex", alignItems: "center", justifyContent: "center" }}>{icon}</div>
      <div style={{ fontFamily: TAMIL_FONT, fontWeight: 800, fontSize: 54, color: C.gold }}>{title}</div>
      <div style={{ fontFamily: SANS_FONT, fontWeight: 600, fontSize: 18, letterSpacing: 5, color: "rgba(255,244,220,0.7)", marginBottom: 18 }}>
        {titleEn}
      </div>
      <div style={{ fontFamily: TAMIL_FONT, fontWeight: 700, fontSize: fitTamil(body, 470, 36), color: C.cream, lineHeight: 1.5, whiteSpace: "nowrap" }}>{body}</div>
      <div style={{ fontFamily: SANS_FONT, fontWeight: 500, fontSize: 24, color: "rgba(255,244,220,0.75)", marginTop: 8, fontStyle: "italic" }}>
        {bodyEn}
      </div>
    </div>
  );
};

/** Instrumental break: explains the simile – Sun removes outer darkness, Tamil removes inner darkness. */
export const SimileScene: React.FC<{ durSec: number }> = ({ durSec }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const head = spring({ frame: frame - 6, fps, config: { damping: 20 } });
  const foot = spring({ frame: frame - fps * 3.2, fps, config: { damping: 20 } });
  const eq = spring({ frame: frame - fps * 2.0, fps, config: { damping: 12 } });
  const out = interpolate(t, [durSec - 0.6, durSec], [1, 0.3], clamp);

  return (
    <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 30%, #2A1650 0%, #0B0A22 60%, #05040F 100%)", opacity: out }}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{ position: "absolute" }}>
        <Stars opacity={0.8} frame={frame} seed="sim" maxY={H} count={160} />
        <Embers frame={frame} count={34} seed="simem" opacity={0.7} />
      </svg>

      <AbsoluteFill style={{ alignItems: "center", paddingTop: 54 }}>
        <div style={{ opacity: head, transform: `translateY(${(1 - head) * -30}px)`, textAlign: "center" }}>
          <div style={{ fontFamily: SANS_FONT, fontWeight: 700, letterSpacing: 8, fontSize: 20, color: C.gold }}>
            ✦ UNDERSTAND THE SIMILE ✦
          </div>
          <div style={{ fontFamily: TAMIL_FONT, fontWeight: 800, fontSize: 60, color: C.cream, marginTop: 6 }}>
            இரண்டு ஒளிகள் — இரண்டு இருள்கள்
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "stretch", gap: 46, marginTop: 34 }}>
          <Panel
            delay={fps * 0.6}
            icon={
              <svg width={240} height={210} viewBox="0 0 240 210" style={{ overflow: "visible" }}>
                <SunDisc cx={120} cy={105} r={46} frame={frame} id="simSun" rays={28} rayLen={2.1} glow={0.7} />
              </svg>
            }
            title="கதிரவன்"
            titleEn="THE SUN"
            body="புற இருளை நீக்கும்"
            bodyEn="removes the darkness of the world"
          />
          <div
            style={{
              fontFamily: SANS_FONT,
              fontWeight: 800,
              fontSize: 80,
              color: C.gold,
              alignSelf: "center",
              transform: `scale(${eq})`,
              textShadow: "0 0 30px rgba(255,209,102,0.6)",
            }}
          >
            ≈
          </div>
          <Panel
            delay={fps * 1.2}
            icon={
              <div
                style={{
                  fontFamily: TAMIL_FONT,
                  fontWeight: 800,
                  fontSize: 120,
                  color: C.gold,
                  textShadow: `0 0 ${30 + 10 * Math.sin(frame * 0.12)}px rgba(255,190,80,0.8)`,
                }}
              >
                தமிழ்
              </div>
            }
            title="தமிழ்"
            titleEn="CLASSICAL TAMIL"
            body="அக இருளை (அறியாமையை) நீக்கும்"
            bodyEn="removes the darkness of ignorance within"
          />
        </div>

        <div
          style={{
            marginTop: 40,
            padding: "18px 44px",
            borderRadius: 18,
            background: "rgba(255,209,102,0.1)",
            border: "1.5px solid rgba(255,209,102,0.5)",
            textAlign: "center",
            opacity: foot,
            transform: `translateY(${(1 - foot) * 30}px)`,
          }}
        >
          <div style={{ fontFamily: TAMIL_FONT, fontWeight: 700, fontSize: 34, color: C.cream }}>
            <span style={{ color: C.gold }}>தன்னேர் இலாத</span> = தனக்கு நிகர் இல்லாத
          </div>
          <div style={{ fontFamily: SANS_FONT, fontWeight: 500, fontSize: 24, color: "rgba(255,244,220,0.8)", marginTop: 4 }}>
            “Thanner ilatha” — having no equal to itself. Both give light, yet Tamil stands peerless.
          </div>
        </div>
      </AbsoluteFill>
      <Vignette strength={0.5} />
    </AbsoluteFill>
  );
};
