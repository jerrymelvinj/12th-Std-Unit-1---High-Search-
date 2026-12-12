import React from "react";
import { AbsoluteFill, Audio, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import { AUDIO_FILE, FPS, SCENES, SceneSpan } from "./lyrics";
import { IntroScene } from "./scenes/IntroScene";
import { DawnScene } from "./scenes/DawnScene";
import { CelestialScene } from "./scenes/CelestialScene";
import { SimileScene } from "./scenes/SimileScene";
import { RecapScene } from "./scenes/RecapScene";
import { Karaoke } from "./Karaoke";
import { clamp } from "./shared";

const XFADE = 0.5; // seconds of cross-fade into each scene

const FadeIn: React.FC<{ children: React.ReactNode; first: boolean }> = ({ children, first }) => {
  const frame = useCurrentFrame();
  const o = first ? 1 : interpolate(frame, [0, XFADE * FPS], [0, 1], clamp);
  return <AbsoluteFill style={{ opacity: o }}>{children}</AbsoluteFill>;
};

const renderScene = (s: SceneSpan, durSec: number, startSec: number) => {
  switch (s.id) {
    case "intro":
      return <IntroScene durSec={durSec} />;
    case "dawn":
      return <DawnScene durSec={durSec} />;
    case "celestial":
      return <CelestialScene durSec={durSec} startSec={startSec} />;
    case "simile":
      return <SimileScene durSec={durSec} />;
    case "recall":
      return <RecapScene durSec={durSec} startSec={startSec} mode="recall" />;
    case "outro":
      return <RecapScene durSec={durSec} startSec={startSec} mode="outro" />;
  }
};

export const LyricVideo: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#05040F" }}>
      <Audio src={staticFile(AUDIO_FILE)} />
      {SCENES.map((s, i) => {
        const first = i === 0;
        const startSec = first ? s.start : s.start - XFADE;
        const from = Math.round(startSec * FPS);
        const dur = Math.max(1, Math.round(s.end * FPS) - from);
        return (
          <Sequence key={i} from={from} durationInFrames={dur} name={`${i + 1}. ${s.id}`}>
            <FadeIn first={first}>{renderScene(s, dur / FPS, startSec)}</FadeIn>
          </Sequence>
        );
      })}
      <Karaoke />
    </AbsoluteFill>
  );
};
