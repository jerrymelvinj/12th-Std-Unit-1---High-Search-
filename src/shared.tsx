import React from "react";
import { random, interpolate } from "remotion";
import { C, W, H } from "./theme";

/* ───────────────────────── geometry helpers ───────────────────────── */

/** Jagged mountain ridge through key points, closed to the bottom of the frame. */
export const ridgePath = (
  seed: string,
  pts: [number, number][],
  jag = 16,
  sub = 7,
): string => {
  let d = `M ${pts[0][0]} ${H} L ${pts[0][0]} ${pts[0][1]}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const [x0, y0] = pts[i];
    const [x1, y1] = pts[i + 1];
    for (let s = 1; s <= sub; s++) {
      const k = s / sub;
      const x = x0 + (x1 - x0) * k;
      const y =
        y0 +
        (y1 - y0) * k +
        (s === sub ? 0 : (random(`${seed}-${i}-${s}`) - 0.5) * 2 * jag);
      d += ` L ${x.toFixed(1)} ${y.toFixed(1)}`;
    }
  }
  d += ` L ${pts[pts.length - 1][0]} ${H} Z`;
  return d;
};

/** Layered sine wave surface, closed to the bottom. */
export const wavePath = (
  t: number,
  y: number,
  amp: number,
  len: number,
  speed: number,
  phase = 0,
): string => {
  let d = `M -20 ${H} L -20 ${y}`;
  for (let x = -20; x <= W + 20; x += 16) {
    const yy =
      y +
      amp * Math.sin((x / len) * Math.PI * 2 + t * speed + phase) +
      amp * 0.45 * Math.sin((x / (len * 0.43)) * Math.PI * 2 - t * speed * 1.4 + phase * 2) +
      amp * 0.2 * Math.sin((x / (len * 0.17)) * Math.PI * 2 + t * speed * 2.1);
    d += ` L ${x} ${yy.toFixed(1)}`;
  }
  d += ` L ${W + 20} ${H} Z`;
  return d;
};

/* ───────────────────────── particles ───────────────────────── */

export const Stars: React.FC<{ count?: number; opacity: number; frame: number; maxY?: number; seed?: string }> = ({
  count = 140,
  opacity,
  frame,
  maxY = 700,
  seed = "star",
}) => (
  <g opacity={opacity}>
    {Array.from({ length: count }).map((_, i) => {
      const x = random(`${seed}x${i}`) * W;
      const y = random(`${seed}y${i}`) * maxY;
      const r = 0.6 + random(`${seed}r${i}`) * 1.8;
      const tw = 0.45 + 0.55 * Math.abs(Math.sin(frame * 0.05 + i * 1.7));
      return <circle key={i} cx={x} cy={y} r={r} fill="#FFF6E0" opacity={tw} />;
    })}
  </g>
);

/** Rising golden embers / dust motes. */
export const Embers: React.FC<{ frame: number; count?: number; seed?: string; color?: string; opacity?: number }> = ({
  frame,
  count = 50,
  seed = "ember",
  color = C.gold,
  opacity = 1,
}) => (
  <g opacity={opacity} style={{ mixBlendMode: "screen" }}>
    {Array.from({ length: count }).map((_, i) => {
      const speed = 0.6 + random(`${seed}s${i}`) * 1.6;
      const x0 = random(`${seed}x${i}`) * W;
      const life = H + 200;
      const y = H + 60 - ((frame * speed + random(`${seed}o${i}`) * life) % life);
      const x = x0 + Math.sin(frame * 0.02 * speed + i) * 30;
      const r = 1.2 + random(`${seed}r${i}`) * 3.2;
      const a = interpolate(y, [-100, 200, H - 100, H + 60], [0, 0.9, 0.9, 0], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
      return (
        <g key={i} opacity={a}>
          <circle cx={x} cy={y} r={r * 3} fill={color} opacity={0.18} />
          <circle cx={x} cy={y} r={r} fill={color} />
        </g>
      );
    })}
  </g>
);

/* ───────────────────────── Sun ───────────────────────── */

export const SunDisc: React.FC<{
  cx: number;
  cy: number;
  r: number;
  frame: number;
  id: string;
  rays?: number;
  rayLen?: number;
  glow?: number;
}> = ({ cx, cy, r, frame, id, rays = 36, rayLen = 2.6, glow = 1 }) => (
  <g>
    <defs>
      <radialGradient id={`${id}-glow`}>
        <stop offset="0%" stopColor="#FFE9A8" stopOpacity={0.95 * glow} />
        <stop offset="25%" stopColor="#FFB547" stopOpacity={0.55 * glow} />
        <stop offset="60%" stopColor="#FF7A2E" stopOpacity={0.18 * glow} />
        <stop offset="100%" stopColor="#FF5A1F" stopOpacity={0} />
      </radialGradient>
      <radialGradient id={`${id}-core`} cx="45%" cy="40%">
        <stop offset="0%" stopColor="#FFFDF2" />
        <stop offset="55%" stopColor="#FFE38A" />
        <stop offset="100%" stopColor="#FFA733" />
      </radialGradient>
    </defs>
    <circle cx={cx} cy={cy} r={r * 5.5} fill={`url(#${id}-glow)`} />
    <g transform={`rotate(${frame * 0.15} ${cx} ${cy})`} style={{ mixBlendMode: "screen" }}>
      {Array.from({ length: rays }).map((_, i) => {
        const a = (i / rays) * Math.PI * 2;
        const len = r * (rayLen + 0.5 * Math.sin(frame * 0.06 + i * 2.3)) * (i % 2 ? 0.75 : 1);
        const w = 0.035;
        const x1 = cx + Math.cos(a - w) * r * 1.05;
        const y1 = cy + Math.sin(a - w) * r * 1.05;
        const x2 = cx + Math.cos(a + w) * r * 1.05;
        const y2 = cy + Math.sin(a + w) * r * 1.05;
        const x3 = cx + Math.cos(a) * len;
        const y3 = cy + Math.sin(a) * len;
        return (
          <path key={i} d={`M ${x1} ${y1} L ${x3} ${y3} L ${x2} ${y2} Z`} fill="#FFD98A" opacity={0.28 * glow} />
        );
      })}
    </g>
    <circle cx={cx} cy={cy} r={r} fill={`url(#${id}-core)`} />
  </g>
);

/* ───────────────────────── Kuthuvilakku (brass oil lamp) ───────────────────────── */

const Flame: React.FC<{ x: number; y: number; frame: number; i: number; s?: number }> = ({ x, y, frame, i, s = 1 }) => {
  const f = 1 + 0.12 * Math.sin(frame * 0.55 + i * 1.9) + 0.06 * Math.sin(frame * 1.3 + i);
  const sway = 3 * Math.sin(frame * 0.33 + i * 2.2);
  const h = 46 * s * f;
  const w = 14 * s;
  return (
    <g>
      <circle cx={x} cy={y - h * 0.45} r={60 * s * f} fill="url(#flameGlow)" />
      <path
        d={`M ${x - w} ${y} C ${x - w * 1.2} ${y - h * 0.5}, ${x + sway - w * 0.3} ${y - h * 0.8}, ${x + sway} ${y - h}
            C ${x + sway + w * 0.3} ${y - h * 0.8}, ${x + w * 1.2} ${y - h * 0.5}, ${x + w} ${y} Z`}
        fill="url(#flameOuter)"
      />
      <path
        d={`M ${x - w * 0.45} ${y} C ${x - w * 0.5} ${y - h * 0.35}, ${x + sway * 0.6} ${y - h * 0.6}, ${x + sway * 0.6} ${y - h * 0.62}
            C ${x + sway * 0.6} ${y - h * 0.6}, ${x + w * 0.5} ${y - h * 0.35}, ${x + w * 0.45} ${y} Z`}
        fill="#FFFBE6"
      />
    </g>
  );
};

export const LampDefs: React.FC = () => (
  <defs>
    <linearGradient id="brass" x1="0" x2="1">
      <stop offset="0%" stopColor="#6B4210" />
      <stop offset="30%" stopColor="#E8B04A" />
      <stop offset="50%" stopColor="#FFE7A3" />
      <stop offset="70%" stopColor="#D69A33" />
      <stop offset="100%" stopColor="#5A360B" />
    </linearGradient>
    <radialGradient id="flameGlow">
      <stop offset="0%" stopColor="#FFC65C" stopOpacity={0.55} />
      <stop offset="100%" stopColor="#FF7A1A" stopOpacity={0} />
    </radialGradient>
    <linearGradient id="flameOuter" x1="0" y1="1" x2="0" y2="0">
      <stop offset="0%" stopColor="#FF6A00" />
      <stop offset="50%" stopColor="#FFB13B" />
      <stop offset="100%" stopColor="#FFE38A" stopOpacity={0.9} />
    </linearGradient>
  </defs>
);

/** Kuthuvilakku drawn with its base centre at (x, y). Requires <LampDefs/>. */
export const Kuthuvilakku: React.FC<{ x: number; y: number; s?: number; frame: number }> = ({ x, y, s = 1, frame }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {/* floor glow */}
    <ellipse cx={0} cy={0} rx={190} ry={26} fill="#FFB547" opacity={0.15} />
    {/* base tiers */}
    <path d="M -120 0 Q -120 -24 -80 -30 L 80 -30 Q 120 -24 120 0 Z" fill="url(#brass)" />
    <path d="M -84 -30 Q -84 -50 -54 -56 L 54 -56 Q 84 -50 84 -30 Z" fill="url(#brass)" />
    <ellipse cx={0} cy={-60} rx={46} ry={10} fill="url(#brass)" />
    {/* stem with knobs */}
    <rect x={-11} y={-330} width={22} height={270} fill="url(#brass)" />
    {[-110, -180, -250, -310].map((k, i) => (
      <ellipse key={i} cx={0} cy={k} rx={i % 2 ? 22 : 28} ry={9} fill="url(#brass)" />
    ))}
    <path d="M -26 -330 Q -30 -355 0 -360 Q 30 -355 26 -330 Z" fill="url(#brass)" />
    {/* bowl */}
    <path d="M -110 -372 Q -100 -332 0 -330 Q 100 -332 110 -372 Z" fill="url(#brass)" />
    <ellipse cx={0} cy={-372} rx={110} ry={16} fill="#3A2207" />
    <ellipse cx={0} cy={-373} rx={104} ry={12} fill="#7A4A0E" />
    {/* 5 wick lips */}
    {[-104, -56, 0, 56, 104].map((wx, i) => (
      <path key={i} d={`M ${wx - 10} ${-372} Q ${wx} ${-392} ${wx + 10} ${-372} Z`} fill="url(#brass)" />
    ))}
    {/* central spire + annam (swan) finial */}
    <rect x={-6} y={-470} width={12} height={98} fill="url(#brass)" />
    <ellipse cx={0} cy={-430} rx={16} ry={6} fill="url(#brass)" />
    <path
      d="M -26 -470 Q -30 -500 -4 -505 Q 8 -530 0 -548 Q 18 -540 14 -515 Q 30 -505 26 -478 Q 10 -468 -26 -470 Z"
      fill="url(#brass)"
    />
    {/* flames */}
    {[-104, -56, 0, 56, 104].map((wx, i) => (
      <Flame key={i} x={wx} y={-382} frame={frame} i={i} s={i === 2 ? 1.1 : 0.9} />
    ))}
  </g>
);

/* ───────────────────────── worshipper silhouette ───────────────────────── */

export const Worshipper: React.FC<{ x: number; y: number; s?: number; fill?: string; flip?: boolean }> = ({
  x,
  y,
  s = 1,
  fill = "#0A0716",
  flip,
}) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} fill={fill}>
    <circle cx={0} cy={-150} r={15} />
    {/* tuft / kudumi */}
    <circle cx={-10} cy={-162} r={6} />
    {/* body */}
    <path d="M -20 -132 Q -26 -60 -22 0 L 22 0 Q 24 -60 18 -132 Q 0 -140 -20 -132 Z" />
    {/* raised joined hands */}
    <path d="M 14 -126 L 30 -170 L 36 -200 L 42 -198 L 40 -168 L 24 -122 Z" />
    <path d="M 8 -120 L 26 -168 L 30 -196 L 35 -195 L 34 -166 L 18 -116 Z" />
  </g>
);

/* ───────────────────────── misc ───────────────────────── */

export const Vignette: React.FC<{ strength?: number }> = ({ strength = 0.6 }) => (
  <div
    style={{
      position: "absolute",
      inset: 0,
      background: `radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 45%, rgba(0,0,0,${strength}) 100%)`,
      pointerEvents: "none",
    }}
  />
);

export const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/**
 * Rough font-size fit for a single Tamil line (Noto Serif Tamil ≈ 0.7em per UTF-16 unit).
 * Keeps long lines on one row inside `maxWidth` px.
 */
export const fitTamil = (text: string, maxWidth: number, maxSize: number) =>
  Math.min(maxSize, Math.floor(maxWidth / (text.length * 0.7)));

/**
 * Gradient-filled text drawn as SVG (more reliable than CSS background-clip:text
 * under parallel rendering).
 */
export const GradientText: React.FC<{
  id: string;
  text: string;
  width: number;
  height: number;
  fontFamily: string;
  fontSize: number;
  fontWeight?: number;
  stops: { offset: number; color: string }[];
  vertical?: boolean;
  style?: React.CSSProperties;
}> = ({ id, text, width, height, fontFamily, fontSize, fontWeight = 800, stops, vertical, style }) => (
  <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} style={{ overflow: "visible", ...style }}>
    <defs>
      <linearGradient id={id} x1="0" y1="0" x2={vertical ? 0 : 1} y2={vertical ? 1 : 0}>
        {stops.map((s, i) => (
          <stop key={i} offset={`${Math.min(100, Math.max(0, s.offset))}%`} stopColor={s.color} />
        ))}
      </linearGradient>
    </defs>
    <text
      x={width / 2}
      y={height / 2}
      textAnchor="middle"
      dominantBaseline="central"
      fontFamily={fontFamily}
      fontSize={fontSize}
      fontWeight={fontWeight}
      fill={`url(#${id})`}
    >
      {text}
    </text>
  </svg>
);
