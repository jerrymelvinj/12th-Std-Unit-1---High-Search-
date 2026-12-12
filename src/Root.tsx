import React from "react";
import { Composition } from "remotion";
import { LyricVideo } from "./Video";
import { AUDIO_DURATION_SECONDS, FPS } from "./lyrics";

export const RemotionRoot: React.FC = () => (
  <Composition
    id="ThannerIlathaTamil"
    component={LyricVideo}
    durationInFrames={Math.ceil(AUDIO_DURATION_SECONDS * FPS)}
    fps={FPS}
    width={1920}
    height={1080}
  />
);
