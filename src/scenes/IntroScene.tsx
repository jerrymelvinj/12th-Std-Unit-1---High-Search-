import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig, Easing } from "remotion";
import { C, SANS_FONT, TAMIL_FONT, W, H } from "../theme";
import { clamp, Embers, GradientText, Kuthuvilakku, LampDefs, ridgePath, Stars, Vignette } from "../shared";

/** Ornate golden Tamil archway (thoranavaayil) between towering peaks, flanked by Kuthuvilakku lamps. */
export const IntroScene: React.FC<{ durSec: number }> = ({ durSec }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const draw = interpolate(t, [0.3, 3.2], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const archFill = interpolate(t, [2.2, 3.6], [0, 1], clamp);
  const push = interpolate(t, [0, durSec], [1, 1.07]);
  const dawn = interpolate(t, [0, durSec], [0, 1], clamp);
  const titleIn = spring({ frame: frame - fps * 2.6, fps, config: { damping: 18, mass: 0.9 } });
  const subIn = spring({ frame: frame - fps * 4.0, fps, config: { damping: 20 } });
  const tagIn = spring({ frame: frame - fps * 5.2, fps, config: { damping: 20 } });
  const out = interpolate(t, [durSec - 0.8, durSec], [1, 0.0], clamp);
  const shimmerX = interpolate((t * 0.35) % 1, [0, 1], [-600, 1800]);

  // arch geometry
  const L = 380;
  const R = 1540;
  const springY = 420; // where the arch springs from the pillars
  const crownY = 150;
  const archD = `M ${L} ${springY} C ${L} ${springY - 190}, ${960 - 260} ${crownY}, 960 ${crownY - 20}
                 C ${960 + 260} ${crownY}, ${R} ${springY - 190}, ${R} ${springY}`;
  const innerD = `M ${L + 50} ${springY + 10} C ${L + 50} ${springY - 150}, ${960 - 220} ${crownY + 50}, 960 ${crownY + 34}
                 C ${960 + 220} ${crownY + 50}, ${R - 50} ${springY - 150}, ${R - 50} ${springY + 10}`;

  // thoranam (mango-leaf garland) hanging points along a catenary
  const leaves = Array.from({ length: 29 }).map((_, i) => {
    const k = i / 28;
    const x = L + 60 + k * (R - L - 120);
    const y = 250 + Math.sin(k * Math.PI) * 60 + (1 - Math.sin(k * Math.PI)) * 120;
    return { x, y, sway: Math.sin(frame * 0.06 + i * 0.7) * 6 };
  });

  return (
    <AbsoluteFill style={{ background: C.night, opacity: out }}>
      <AbsoluteFill style={{ transform: `scale(${push})` }}>
        <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
          <LampDefs />
          <defs>
            <linearGradient id="introSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#05041A" />
              <stop offset="55%" stopColor="#1E1248" />
              <stop offset="85%" stopColor={dawn > 0.5 ? "#6B2A4E" : "#3C1A52"} />
              <stop offset="100%" stopColor="#C2562C" />
            </linearGradient>
            <linearGradient id="goldStroke" x1="0" x2="1">
              <stop offset="0%" stopColor="#8A5512" />
              <stop offset="35%" stopColor={C.gold} />
              <stop offset="55%" stopColor="#FFF3C4" />
              <stop offset="75%" stopColor={C.goldDeep} />
              <stop offset="100%" stopColor="#7A4A0E" />
            </linearGradient>
            <linearGradient id="pillar" x1="0" x2="1">
              <stop offset="0%" stopColor="#5C3A0C" />
              <stop offset="40%" stopColor="#E3AA45" />
              <stop offset="55%" stopColor="#FFE6A0" />
              <stop offset="100%" stopColor="#5C3A0C" />
            </linearGradient>
            <radialGradient id="archGlow" cx="50%" cy="55%">
              <stop offset="0%" stopColor="#FFB547" stopOpacity={0.35} />
              <stop offset="100%" stopColor="#FFB547" stopOpacity={0} />
            </radialGradient>
            <linearGradient id="leaf" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#3E7A2A" />
              <stop offset="100%" stopColor="#1E4A16" />
            </linearGradient>
          </defs>

          <rect width={W} height={H} fill="url(#introSky)" />
          <Stars opacity={1 - dawn * 0.6} frame={frame} maxY={620} />
          <circle cx={960} cy={1000} r={700} fill="url(#archGlow)" opacity={0.6 + dawn * 0.4} />

          {/* towering peaks (ஓங்கல்) */}
          <path
            d={ridgePath("far", [[-40, 520], [140, 300], [300, 120], [420, 360], [560, 560], [760, 760], [1160, 760], [1360, 560], [1500, 340], [1640, 90], [1780, 300], [1960, 480]], 22)}
            fill="#2A1A4A"
          />
          <path
            d={ridgePath("near", [[-40, 640], [120, 470], [240, 330], [380, 520], [520, 700], [760, 860], [1160, 860], [1400, 700], [1540, 480], [1700, 300], [1840, 520], [1960, 600]], 18)}
            fill="#140C2A"
          />
          {/* rim light on peaks */}
          <path
            d={ridgePath("near", [[-40, 640], [120, 470], [240, 330], [380, 520], [520, 700], [760, 860], [1160, 860], [1400, 700], [1540, 480], [1700, 300], [1840, 520], [1960, 600]], 18)}
            fill="none"
            stroke="#FF9A4A"
            strokeOpacity={0.25 + dawn * 0.3}
            strokeWidth={2}
          />

          {/* ground / temple platform */}
          <rect x={0} y={960} width={W} height={120} fill="#0B0716" />
          <rect x={280} y={940} width={1360} height={24} fill="url(#pillar)" opacity={archFill} />

          {/* ── ARCHWAY ── */}
          <g>
            {/* pillars */}
            {[L, R].map((px, i) => (
              <g key={i} opacity={archFill}>
                <rect x={px - 38} y={springY} width={76} height={540} fill="url(#pillar)" />
                {[springY + 20, springY + 140, springY + 280, springY + 420, springY + 500].map((by, j) => (
                  <g key={j}>
                    <rect x={px - 50} y={by} width={100} height={18} fill="url(#goldStroke)" />
                    <rect x={px - 44} y={by + 18} width={88} height={6} fill="#5C3A0C" />
                  </g>
                ))}
                {/* lotus capital */}
                <path
                  d={`M ${px - 62} ${springY} Q ${px - 40} ${springY - 34} ${px} ${springY - 40} Q ${px + 40} ${springY - 34} ${px + 62} ${springY} Z`}
                  fill="url(#goldStroke)"
                />
                {/* diamond carvings */}
                {[springY + 80, springY + 210, springY + 350].map((dy, j) => (
                  <path key={j} d={`M ${px} ${dy - 24} L ${px + 16} ${dy} L ${px} ${dy + 24} L ${px - 16} ${dy} Z`} fill="#7A4A0E" stroke={C.gold} strokeWidth={2} />
                ))}
              </g>
            ))}

            {/* arch strokes – drawn on */}
            <path d={archD} fill="none" stroke="url(#goldStroke)" strokeWidth={34} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - draw} />
            <path d={archD} fill="none" stroke="#5C3A0C" strokeWidth={6} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - draw} />
            <path d={innerD} fill="none" stroke="url(#goldStroke)" strokeWidth={10} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - draw} />

            {/* scallop lobes along the inner arc */}
            <g opacity={archFill}>
              {Array.from({ length: 19 }).map((_, i) => {
                const k = (i + 0.5) / 19;
                // sample inner bezier approx with sin curve
                const x = L + 50 + k * (R - L - 100);
                const y = springY + 10 - Math.sin(k * Math.PI) * (springY - crownY - 20) * (0.92 + 0.08 * Math.sin(k * Math.PI));
                return <circle key={i} cx={x} cy={y + 16} r={13} fill="none" stroke={C.gold} strokeWidth={4} />;
              })}
            </g>

            {/* kalasam crown finial */}
            <g opacity={archFill} transform={`translate(960 ${crownY - 40})`}>
              <ellipse cx={0} cy={6} rx={60} ry={14} fill="url(#goldStroke)" />
              <path d="M -40 0 Q -48 -50 0 -60 Q 48 -50 40 0 Z" fill="url(#goldStroke)" />
              <rect x={-14} y={-90} width={28} height={30} fill="url(#goldStroke)" />
              <path d="M -10 -90 Q 0 -130 10 -90 Z" fill="url(#goldStroke)" />
              <circle cx={0} cy={-56} r={70} fill="url(#archGlow)" />
            </g>

            {/* thoranam garland */}
            <g opacity={archFill}>
              <path
                d={`M ${leaves[0].x} ${leaves[0].y} ${leaves.map((l) => `L ${l.x} ${l.y}`).join(" ")}`}
                fill="none"
                stroke={C.goldDeep}
                strokeWidth={3}
              />
              {leaves.map((l, i) => (
                <g key={i} transform={`translate(${l.x} ${l.y}) rotate(${l.sway})`}>
                  {i % 2 === 0 ? (
                    <path d="M 0 0 Q 12 22 0 52 Q -12 22 0 0 Z" fill="url(#leaf)" />
                  ) : (
                    <g>
                      <line x1={0} y1={0} x2={0} y2={18} stroke={C.gold} strokeWidth={2} />
                      <circle cx={0} cy={24} r={7} fill="#F2A33A" />
                      <circle cx={0} cy={34} r={6} fill="#FFD166" />
                    </g>
                  )}
                </g>
              ))}
            </g>
          </g>

          {/* lamps */}
          <Kuthuvilakku x={170} y={1000} s={0.88} frame={frame} />
          <Kuthuvilakku x={1750} y={1000} s={0.88} frame={frame + 17} />

          <Embers frame={frame} count={46} />
        </svg>
      </AbsoluteFill>

      {/* ── title card inside the arch ── */}
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", paddingTop: 170 }}>
        <div
          style={{
            position: "absolute",
            top: 440,
            width: 1060,
            height: 400,
            borderRadius: 40,
            background: "radial-gradient(ellipse at center, rgba(8,5,22,0.78) 0%, rgba(8,5,22,0.55) 60%, rgba(8,5,22,0) 100%)",
            opacity: titleIn,
          }}
        />
        <div
          style={{
            fontFamily: SANS_FONT,
            position: "relative",
            fontWeight: 700,
            letterSpacing: 8,
            fontSize: 22,
            color: C.gold,
            opacity: subIn,
            textTransform: "uppercase",
            marginBottom: 18,
          }}
        >
          ✦ 12th Std Tamil · Unit 1 · Memory Poem ✦
        </div>
        <div
          style={{
            position: "relative",
            filter: "drop-shadow(0 0 22px rgba(255,180,70,0.55))",
            transform: `translateY(${(1 - titleIn) * 40}px) scale(${0.92 + titleIn * 0.08})`,
            opacity: titleIn,
          }}
        >
          <GradientText
            id="introTitle"
            text="தன்னேர் இலாத தமிழ்"
            width={1100}
            height={112}
            fontFamily={TAMIL_FONT}
            fontSize={80}
            stops={[
              { offset: 0, color: "#B87A1E" },
              { offset: 25, color: C.gold },
              { offset: (shimmerX / 1920) * 100, color: "#FFF6D6" },
              { offset: 75, color: C.gold },
              { offset: 100, color: "#B87A1E" },
            ].sort((a, b) => a.offset - b.offset)}
          />
        </div>
        <div
          style={{
            fontFamily: SANS_FONT,
            position: "relative",
            fontWeight: 600,
            fontSize: 38,
            color: "#FFFFFF",
            letterSpacing: 2,
            opacity: titleIn,
            marginTop: 2,
          }}
        >
          (Thanner Ilatha Tamil)
        </div>
        <div
          style={{
            position: "relative",
            marginTop: 30,
            padding: "14px 34px",
            borderRadius: 999,
            background: "rgba(10,6,24,0.55)",
            border: `1.5px solid rgba(255,209,102,0.55)`,
            backdropFilter: "blur(6px)",
            display: "flex",
            gap: 18,
            alignItems: "center",
            opacity: tagIn,
            transform: `translateY(${(1 - tagIn) * 24}px)`,
          }}
        >
          <span style={{ fontFamily: TAMIL_FONT, fontWeight: 700, fontSize: 30, color: C.gold }}>தண்டியலங்கார உரை மேற்கோள்</span>
          <span style={{ color: "rgba(255,209,102,0.6)", fontSize: 30 }}>|</span>
          <span style={{ fontFamily: SANS_FONT, fontWeight: 600, fontSize: 28, color: C.cream }}>12th Std Tamil Memory Poem</span>
        </div>
      </AbsoluteFill>
      <Vignette strength={0.55} />
    </AbsoluteFill>
  );
};
