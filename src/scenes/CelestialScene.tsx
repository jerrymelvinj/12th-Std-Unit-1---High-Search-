import React from "react";
import { AbsoluteFill, interpolate, random, spring, useCurrentFrame, useVideoConfig, Easing } from "remotion";
import { C, SANS_FONT, TAMIL_FONT, W, H } from "../theme";
import { clamp, Embers, GradientText, Stars, SunDisc, Vignette } from "../shared";
import { CUES } from "../lyrics";

/** Is a cue for `line` active at absolute second `t`? Returns 0..1 with soft edges. */
const lineFocus = (line: number, t: number) =>
  Math.max(
    0,
    ...CUES.filter((c) => c.line === line).map((c) =>
      interpolate(t, [c.start - 0.5, c.start + 0.3, c.end - 0.2, c.end + 0.6], [0, 1, 1, 0], clamp),
    ),
  );

/** Single-wheeled chariot of the Sun (தனியாழி வெங்கதிர்). */
const SunChariot: React.FC<{ frame: number }> = ({ frame }) => {
  const cx = 480;
  const wheelY = 600;
  const bob = Math.sin(frame * 0.12) * 4;
  const spin = frame * 2.4;
  return (
    <g transform={`translate(0 ${bob})`}>
      {/* motion streaks */}
      {Array.from({ length: 14 }).map((_, i) => {
        const y = 300 + random(`st${i}`) * 340;
        const len = 120 + random(`sl${i}`) * 260;
        const x = 960 - ((frame * (14 + i) + random(`sx${i}`) * 900) % 1100);
        return <rect key={i} x={x} y={y} width={len} height={2.5} rx={1} fill="#FFD9A0" opacity={0.25} />;
      })}

      <SunDisc cx={cx} cy={300} r={140} frame={frame} id="chariotSun" rays={44} rayLen={2.4} glow={1.1} />

      {/* reins of light flowing forward-left */}
      {[0, 1, 2].map((i) => (
        <path
          key={i}
          d={`M ${cx - 150} ${440 + i * 10} C ${cx - 250} ${430 + i * 30 + Math.sin(frame * 0.1 + i) * 14}, ${cx - 330} ${520 + i * 18}, ${90} ${450 + i * 26 + Math.sin(frame * 0.08 + i) * 20}`}
          fill="none"
          stroke={C.gold}
          strokeWidth={3 - i * 0.6}
          opacity={0.7}
        />
      ))}

      {/* chariot body */}
      <path d={`M ${cx - 190} 455 L ${cx + 190} 455 L ${cx + 150} 505 L ${cx - 150} 505 Z`} fill="url(#chGold)" stroke="#5C3A0C" strokeWidth={3} />
      <path d={`M ${cx - 180} 455 Q ${cx} 425 ${cx + 180} 455`} fill="none" stroke={C.gold} strokeWidth={6} />
      {Array.from({ length: 9 }).map((_, i) => (
        <circle key={i} cx={cx - 120 + i * 30} cy={480} r={6} fill="#7A4A0E" stroke={C.gold} strokeWidth={2} />
      ))}
      {/* flag */}
      <line x1={cx + 170} y1={455} x2={cx + 170} y2={335} stroke={C.gold} strokeWidth={5} />
      <path d={`M ${cx + 170} 339 Q ${cx + 220} ${349 + Math.sin(frame * 0.2) * 8} ${cx + 260} 345 L ${cx + 170} 375 Z`} fill={C.saffron} />

      {/* THE single wheel (ஆழி) */}
      {/* axle struts */}
      <path d={`M ${cx - 60} 505 L ${cx} ${wheelY + 30} L ${cx + 60} 505`} fill="none" stroke="url(#chGold)" strokeWidth={10} />
      <g transform={`translate(${cx} ${wheelY + 30})`}>
        <circle r={128} fill="none" stroke="url(#chGold)" strokeWidth={20} />
        <circle r={128} fill="none" stroke="#5C3A0C" strokeWidth={3} />
        <circle r={108} fill="none" stroke={C.gold} strokeWidth={3} />
        <g transform={`rotate(${spin})`}>
          {Array.from({ length: 12 }).map((_, i) => (
            <g key={i} transform={`rotate(${i * 30})`}>
              <rect x={-4} y={-110} width={8} height={90} fill="url(#chGold)" />
              <circle cx={0} cy={-66} r={6} fill={C.gold} />
            </g>
          ))}
          {Array.from({ length: 24 }).map((_, i) => (
            <circle key={i} cx={Math.cos((i / 24) * Math.PI * 2) * 128} cy={Math.sin((i / 24) * Math.PI * 2) * 128} r={5} fill="#FFF0C0" />
          ))}
        </g>
        <circle r={26} fill="url(#chGold)" stroke="#5C3A0C" strokeWidth={3} />
        <circle r={8} fill="#5C3A0C" />
      </g>
    </g>
  );
};

/** Bundle of palm-leaf manuscripts (ஓலைச்சுவடி). */
const Manuscripts: React.FC<{ frame: number; open: number }> = ({ frame, open }) => {
  const cx = 1440;
  const y0 = 600;
  return (
    <g>
      {/* lower wooden cover */}
      <rect x={cx - 330} y={y0 + 56} width={660} height={26} rx={12} fill="#5A3416" stroke="#2E1A0A" strokeWidth={2} />
      {Array.from({ length: 6 }).map((_, i) => {
        const fan = (i - 2.5) * 2.4 * open;
        const y = y0 + 44 - i * 14 - open * i * 6;
        return (
          <g key={i} transform={`rotate(${fan} ${cx} ${y})`}>
            <rect x={cx - 320} y={y - 20} width={640} height={36} rx={18} fill="url(#palmLeaf)" stroke="#8A6330" strokeWidth={1.5} />
            {/* etched script lines */}
            {Array.from({ length: 3 }).map((__, r) => (
              <g key={r}>
                {Array.from({ length: 26 }).map((___, k) => {
                  const w = 8 + random(`mw${i}${r}${k}`) * 14;
                  return <rect key={k} x={cx - 280 + k * 22} y={y - 12 + r * 9} width={w} height={2} fill="#4A2E10" opacity={0.55} />;
                })}
              </g>
            ))}
            <circle cx={cx - 200} cy={y - 2} r={5} fill="#3A2408" />
            <circle cx={cx + 200} cy={y - 2} r={5} fill="#3A2408" />
          </g>
        );
      })}
      {/* binding cord */}
      <path d={`M ${cx - 200} ${y0 + 70} L ${cx - 200} ${y0 - 70 - open * 40} Q ${cx - 230} ${y0 - 110 - open * 40} ${cx - 260} ${y0 - 80}`} fill="none" stroke="#A33A1E" strokeWidth={4} />
      <path d={`M ${cx + 200} ${y0 + 70} L ${cx + 200} ${y0 - 70 - open * 40}`} fill="none" stroke="#A33A1E" strokeWidth={4} />
      {/* upper wooden cover */}
      <rect x={cx - 330} y={y0 - 76 - open * 40} width={660} height={24} rx={12} fill="#6A3E1A" stroke="#2E1A0A" strokeWidth={2} />
      {/* glow from within */}
      <ellipse cx={cx} cy={y0 - 60} rx={360} ry={80} fill="url(#tamilGlow)" opacity={0.5 + 0.2 * Math.sin(frame * 0.1)} />
    </g>
  );
};

/** Lines 3–4: split-frame celestial reveal — Sun chariot ↔ Tamil crown of light. */
export const CelestialScene: React.FC<{ durSec: number; startSec: number }> = ({ durSec, startSec }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const abs = startSec + t;

  const slide = spring({ frame, fps, config: { damping: 22, mass: 1.1 } });
  const sunFocus = lineFocus(2, abs);
  const tamilFocus = lineFocus(3, abs);
  const rise = interpolate(t, [0.6, 3.0], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const crown = Math.max(rise * 0.55, tamilFocus);
  const open = interpolate(t, [0.4, 2.2], [0, 1], clamp);

  const leftDim = 1 - tamilFocus * 0.35;
  const rightBoost = 0.75 + tamilFocus * 0.25 + (1 - sunFocus) * 0.0;

  return (
    <AbsoluteFill style={{ background: C.night }}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="chGold" x1="0" x2="1">
            <stop offset="0%" stopColor="#7A4A0E" />
            <stop offset="45%" stopColor={C.gold} />
            <stop offset="60%" stopColor="#FFF0C0" />
            <stop offset="100%" stopColor="#8A5512" />
          </linearGradient>
          <linearGradient id="palmLeaf" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#F0D49A" />
            <stop offset="55%" stopColor={C.palm} />
            <stop offset="100%" stopColor="#A87B3E" />
          </linearGradient>
          <radialGradient id="tamilGlow">
            <stop offset="0%" stopColor="#FFE7A0" stopOpacity={0.9} />
            <stop offset="100%" stopColor="#FFB547" stopOpacity={0} />
          </radialGradient>
          <linearGradient id="leftBg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#2A0E22" />
            <stop offset="60%" stopColor="#7A2A1E" />
            <stop offset="100%" stopColor="#2A0C10" />
          </linearGradient>
          <linearGradient id="rightBg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0A0A2E" />
            <stop offset="60%" stopColor="#1E1650" />
            <stop offset="100%" stopColor="#0A0820" />
          </linearGradient>
          <clipPath id="leftHalf">
            <rect x={0} y={0} width={W / 2} height={H} />
          </clipPath>
          <clipPath id="rightHalf">
            <rect x={W / 2} y={0} width={W / 2} height={H} />
          </clipPath>
        </defs>

        {/* LEFT · Sun */}
        <g clipPath="url(#leftHalf)" opacity={leftDim}>
          <g transform={`translate(${(slide - 1) * 960} 0)`}>
            <rect width={W / 2} height={H} fill="url(#leftBg)" />
            <Stars opacity={0.35} frame={frame} seed="ls" maxY={900} count={60} />
            <SunChariot frame={frame} />
          </g>
        </g>

        {/* RIGHT · Tamil */}
        <g clipPath="url(#rightHalf)">
          <g transform={`translate(${(1 - slide) * 960} 0)`}>
            <rect x={W / 2} width={W / 2} height={H} fill="url(#rightBg)" />
            <Stars opacity={0.9} frame={frame} seed="rs" maxY={900} count={110} />
            {/* crown of light – radiating arcs */}
            <g opacity={crown} style={{ mixBlendMode: "screen" }}>
              <circle cx={1440} cy={370} r={330} fill="url(#tamilGlow)" opacity={0.55} />
              {Array.from({ length: 21 }).map((_, i) => {
                const a = Math.PI + (i / 20) * Math.PI;
                const r0 = 200;
                const r1 = 250 + (i % 2 ? 0 : 50) + Math.sin(frame * 0.08 + i) * 8;
                return (
                  <line
                    key={i}
                    x1={1440 + Math.cos(a) * r0}
                    y1={380 + Math.sin(a) * r0 * 0.75}
                    x2={1440 + Math.cos(a) * r1}
                    y2={380 + Math.sin(a) * r1 * 0.75}
                    stroke={C.gold}
                    strokeWidth={i % 2 ? 3 : 5}
                    strokeLinecap="round"
                  />
                );
              })}
              {/* crown points */}
              <path
                d="M 1320 200 L 1345 150 L 1380 185 L 1440 125 L 1500 185 L 1535 150 L 1560 200 Z"
                fill="none"
                stroke={C.gold}
                strokeWidth={5}
                strokeLinejoin="round"
                transform={`translate(0 ${40 + (1 - crown) * 30})`}
              />
              {[1345, 1440, 1535].map((x, i) => (
                <circle key={i} cx={x} cy={i === 1 ? 123 : 148} r={9} fill="#FFF3C4" transform={`translate(0 ${40 + (1 - crown) * 30})`} />
              ))}
            </g>
            <Manuscripts frame={frame} open={open} />
            <Embers frame={frame} count={24} seed="tem" opacity={0.4 + tamilFocus * 0.6} />
          </g>
        </g>

        {/* divider */}
        <g opacity={slide}>
          <rect x={W / 2 - 2} y={0} width={4} height={H} fill={C.gold} opacity={0.7} />
          <rect x={W / 2 - 14} y={0} width={28} height={H} fill={C.gold} opacity={0.08} />
          <circle cx={W / 2} cy={420} r={46} fill="#0B0A1E" stroke={C.gold} strokeWidth={3} />
          <text x={W / 2} y={428} textAnchor="middle" fontFamily={TAMIL_FONT} fontWeight={700} fontSize={22} fill={C.gold}>
            உவமை
          </text>
        </g>
      </svg>

      {/* rising தமிழ் glyph */}
      <div
        style={{
          position: "absolute",
          left: 960,
          width: 960,
          top: 250,
          height: 200,
          filter: `drop-shadow(0 0 ${20 + tamilFocus * 30}px rgba(255,190,80,${0.5 + tamilFocus * 0.4}))`,
          opacity: rise * rightBoost * slide,
          transform: `translateY(${(1 - rise) * 200}px) scale(${1 + tamilFocus * 0.06})`,
        }}
      >
        <GradientText
          id="tamilGlyph"
          text="தமிழ்"
          width={960}
          height={200}
          fontFamily={TAMIL_FONT}
          fontSize={165}
          vertical
          stops={[
            { offset: 0, color: "#FFF6D6" },
            { offset: 45, color: C.gold },
            { offset: 100, color: C.goldDeep },
          ]}
        />
      </div>

      {/* captions */}
      <div style={{ position: "absolute", top: 46, left: 0, width: 960, textAlign: "center", opacity: slide * (0.55 + sunFocus * 0.45) }}>
        <div style={{ fontFamily: TAMIL_FONT, fontWeight: 700, fontSize: 40, color: C.gold }}>தனியாழி வெங்கதிர்</div>
        <div style={{ fontFamily: SANS_FONT, fontWeight: 600, fontSize: 18, letterSpacing: 4, color: C.cream }}>
          THE SINGLE-WHEELED BLAZING SUN · dispels outer darkness
        </div>
      </div>
      <div style={{ position: "absolute", top: 46, left: 960, width: 960, textAlign: "center", opacity: slide * (0.55 + tamilFocus * 0.45) }}>
        <div style={{ fontFamily: TAMIL_FONT, fontWeight: 700, fontSize: 40, color: C.gold }}>தன்னேர் இலாத தமிழ்</div>
        <div style={{ fontFamily: SANS_FONT, fontWeight: 600, fontSize: 18, letterSpacing: 4, color: C.cream }}>
          PEERLESS CLASSICAL TAMIL · dispels inner ignorance
        </div>
      </div>
      <Vignette strength={0.55} />
    </AbsoluteFill>
  );
};
