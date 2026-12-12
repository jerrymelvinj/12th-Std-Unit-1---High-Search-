import React from "react";
import { AbsoluteFill, interpolate, interpolateColors, random, useCurrentFrame, useVideoConfig, Easing } from "remotion";
import { C, SANS_FONT, TAMIL_FONT, W, H } from "../theme";
import { clamp, Embers, ridgePath, Stars, SunDisc, Vignette, wavePath, Worshipper } from "../shared";

const HORIZON = 720;

/** Lines 1–2: golden dawn between Pothigai & Udayagiri, light sweeping the roaring ocean. */
export const DawnScene: React.FC<{ durSec: number }> = ({ durSec }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const p = interpolate(t, [0, durSec], [0, 1], clamp);
  const ease = Easing.inOut(Easing.sin)(p);

  const sky = (stops: string[]) => interpolateColors(ease, [0, 0.45, 1], stops);
  const skyTop = sky(["#06051C", "#2A1650", "#3B2A7A"]);
  const skyMid = sky(["#160F3E", "#7A2E5E", "#E0774A"]);
  const skyLow = sky(["#2A1648", "#E0683A", "#FFC46B"]);

  const sunY = interpolate(ease, [0, 1], [HORIZON + 120, 420]);
  const sunR = interpolate(ease, [0, 1], [120, 96]);
  const glow = interpolate(ease, [0, 0.3, 1], [0.5, 1, 1.15]);

  const farCol = interpolateColors(ease, [0, 1], ["#1B1440", "#7A4A7E"]);
  const midCol = interpolateColors(ease, [0, 1], ["#120C2C", "#4A2A55"]);
  const nearCol = interpolateColors(ease, [0, 1], ["#09061A", "#26142E"]);
  const rim = interpolate(ease, [0, 1], [0.1, 0.85]);

  const seaDeep = interpolateColors(ease, [0, 1], ["#070A24", "#14244E"]);
  const seaLit = interpolateColors(ease, [0, 1], ["#101640", "#2E5A86"]);

  // light sweep across the ocean (left → right)
  const sweepX = interpolate(p, [0.25, 0.85], [-500, W + 500], clamp);
  const darkR = interpolate(ease, [0, 1], [120, 1700]);
  const labelA = interpolate(t, [1.2, 2.2], [0, 1], clamp);
  const oceanLabel = interpolate(p, [0.48, 0.58], [0, 1], clamp);
  const worship = interpolate(p, [0.08, 0.25], [0, 1], clamp);

  const leftRange: [number, number][] = [[-40, 330], [120, 250], [260, 160], [380, 290], [520, 400], [660, 560], [820, 700], [900, HORIZON]];
  const rightRange: [number, number][] = [[1020, HORIZON], [1100, 690], [1260, 520], [1400, 380], [1540, 200], [1660, 140], [1800, 300], [1960, 360]];

  return (
    <AbsoluteFill style={{ background: C.night }}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="dawnSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={skyTop} />
            <stop offset="50%" stopColor={skyMid} />
            <stop offset="100%" stopColor={skyLow} />
          </linearGradient>
          <linearGradient id="sweep" x1="0" x2="1">
            <stop offset="0%" stopColor="#FFD166" stopOpacity={0} />
            <stop offset="50%" stopColor="#FFE3A0" stopOpacity={0.55} />
            <stop offset="100%" stopColor="#FFD166" stopOpacity={0} />
          </linearGradient>
          <radialGradient id="darkness" cx={960} cy={sunY} r={darkR} gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#000" stopOpacity={0} />
            <stop offset="60%" stopColor="#000" stopOpacity={0.15 * (1 - ease)} />
            <stop offset="100%" stopColor="#02010A" stopOpacity={0.88 * (1 - ease * 0.85)} />
          </radialGradient>
          <linearGradient id="seaGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={seaLit} />
            <stop offset="100%" stopColor={seaDeep} />
          </linearGradient>
          <clipPath id="seaClip">
            <rect x={0} y={HORIZON - 20} width={W} height={H} />
          </clipPath>
        </defs>

        <rect width={W} height={H} fill="url(#dawnSky)" />
        <Stars opacity={interpolate(ease, [0, 0.5], [1, 0], clamp)} frame={frame} maxY={600} seed="dawnstar" />

        {/* thin clouds catching light */}
        {Array.from({ length: 6 }).map((_, i) => {
          const y = 140 + i * 55;
          const x = ((random(`cl${i}`) * W + frame * (0.4 + i * 0.15)) % (W + 800)) - 400;
          return (
            <ellipse
              key={i}
              cx={x}
              cy={y}
              rx={260 + random(`clw${i}`) * 220}
              ry={10 + random(`clh${i}`) * 10}
              fill={interpolateColors(ease, [0, 1], ["#2A1F55", "#FFB27A"])}
              opacity={0.35}
            />
          );
        })}

        {/* SUN rising in the valley */}
        <SunDisc cx={960} cy={sunY} r={sunR} frame={frame} id="dawnSun" glow={glow} rays={40} rayLen={3.2} />

        {/* mountain ranges */}
        <path d={ridgePath("pf", leftRange.map(([x, y]) => [x - 60, y + 40]) as [number, number][], 14)} fill={farCol} opacity={0.85} />
        <path d={ridgePath("pr", rightRange.map(([x, y]) => [x + 60, y + 40]) as [number, number][], 14)} fill={farCol} opacity={0.85} />
        <path d={ridgePath("lm", leftRange, 20)} fill={midCol} />
        <path d={ridgePath("rm", rightRange, 20)} fill={midCol} />
        <path d={ridgePath("lm", leftRange, 20)} fill="none" stroke="#FFB061" strokeWidth={3} strokeOpacity={rim} />
        <path d={ridgePath("rm", rightRange, 20)} fill="none" stroke="#FFB061" strokeWidth={3} strokeOpacity={rim} />

        {/* mountain labels */}
        <g opacity={labelA} fontFamily={TAMIL_FONT} textAnchor="middle">
          <text x={260} y={120} fontSize={34} fontWeight={700} fill={C.gold}>பொதிகை மலை</text>
          <text x={260} y={150} fontSize={18} fill={C.cream} fontFamily={SANS_FONT} letterSpacing={3}>POTHIGAI HILLS</text>
          <line x1={260} y1={160} x2={260} y2={185} stroke={C.gold} strokeWidth={2} />
          <text x={1660} y={90} fontSize={34} fontWeight={700} fill={C.gold}>உதயகிரி</text>
          <text x={1660} y={120} fontSize={18} fill={C.cream} fontFamily={SANS_FONT} letterSpacing={3}>UDAYAGIRI · SUNRISE PEAK</text>
          <line x1={1660} y1={128} x2={1660} y2={140} stroke={C.gold} strokeWidth={2} />
        </g>

        {/* OCEAN */}
        <g clipPath="url(#seaClip)">
          <rect x={0} y={HORIZON} width={W} height={H - HORIZON} fill="url(#seaGrad)" />
          {/* sun glitter road */}
          {Array.from({ length: 70 }).map((_, i) => {
            const k = i / 70;
            const y = HORIZON + 6 + k * k * (H - HORIZON);
            const spread = 30 + k * 380;
            const x = 960 + (random(`g${i}`) - 0.5) * spread + Math.sin(frame * 0.12 + i) * 8;
            const a = (0.25 + 0.75 * Math.abs(Math.sin(frame * 0.18 + i * 1.3))) * interpolate(ease, [0.05, 0.5], [0.1, 1], clamp);
            return <ellipse key={i} cx={x} cy={y} rx={14 + k * 60} ry={1.5 + k * 3} fill="#FFE2A0" opacity={a} />;
          })}
          {/* roaring wave layers */}
          {[0, 1, 2, 3, 4, 5].map((i) => {
            const y = HORIZON + 30 + i * 62;
            const col = interpolateColors(ease, [0, 1], [
              ["#0C1236", "#0A0F2E", "#090C27", "#070A20", "#05081A", "#040614"][i],
              ["#2A4F7E", "#244672", "#1D3B63", "#183255", "#122746", "#0E1F3A"][i],
            ]);
            return (
              <g key={i}>
                <path d={wavePath(t, y, 6 + i * 4, 260 + i * 70, 1.4 + i * 0.35, i * 1.3)} fill={col} />
                {/* foam crest highlights */}
                <path
                  d={wavePath(t, y, 6 + i * 4, 260 + i * 70, 1.4 + i * 0.35, i * 1.3)}
                  fill="none"
                  stroke="#FFE7B5"
                  strokeOpacity={0.12 + ease * 0.35}
                  strokeWidth={2}
                />
              </g>
            );
          })}
          {/* warm sweep */}
          <rect x={sweepX - 450} y={HORIZON} width={900} height={H - HORIZON} fill="url(#sweep)" style={{ mixBlendMode: "screen" }} />
        </g>

        {/* worshippers on a rocky shore (உயர்ந்தோர் தொழ) */}
        <g opacity={worship} transform="translate(-40 -70) scale(0.9)">
          <path d="M -20 1080 L -20 860 Q 80 820 200 846 Q 300 830 380 880 Q 430 940 460 1080 Z" fill="#06040F" />
          <Worshipper x={130} y={852} s={0.95} />
          <Worshipper x={230} y={846} s={1.05} />
          <Worshipper x={320} y={866} s={0.85} />
        </g>
        <path d="M 1500 1080 Q 1560 900 1700 880 Q 1840 870 1960 900 L 1960 1080 Z" fill="#06040F" opacity={worship} />

        {/* darkness retreating */}
        <rect width={W} height={H} fill="url(#darkness)" />

        <Embers frame={frame} count={28} seed="dawnember" opacity={ease} />

        {/* ocean label */}
        <g opacity={oceanLabel} transform={`translate(${1540} ${690 - oceanLabel * 10})`}>
          <rect x={-190} y={-44} width={380} height={74} rx={14} fill="rgba(6,8,30,0.55)" stroke="rgba(255,209,102,0.5)" />
          <text x={0} y={-8} textAnchor="middle" fontFamily={TAMIL_FONT} fontWeight={700} fontSize={28} fill={C.gold}>ஏங்கொலிநீர் ஞாலம்</text>
          <text x={0} y={20} textAnchor="middle" fontFamily={SANS_FONT} fontSize={17} fill={C.cream} letterSpacing={2}>THE ROARING OCEAN-GIRT WORLD</text>
        </g>
      </svg>
      <Vignette strength={0.5} />
    </AbsoluteFill>
  );
};
