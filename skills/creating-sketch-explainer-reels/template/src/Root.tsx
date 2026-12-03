import React from "react";
import { Composition } from "remotion";
import { CoverThumbnail } from "./CoverThumbnail";
import { EXAMPLE_SCRIPT } from "./data/exampleScript";
import { ExplainerVideo } from "./ExplainerVideo";
import { VIDEO_CONFIG } from "./theme";

const totalDurationInFrames = EXAMPLE_SCRIPT.scenes.reduce(
  (sum, s) => sum + Math.round(s.durationSec * VIDEO_CONFIG.fps),
  0
);

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="ExplainerReel"
        component={ExplainerVideo}
        durationInFrames={totalDurationInFrames}
        fps={VIDEO_CONFIG.fps}
        width={VIDEO_CONFIG.width}
        height={VIDEO_CONFIG.height}
        defaultProps={{
          script: EXAMPLE_SCRIPT,
        }}
      />
      <Composition
        id="CoverThumbnail"
        component={CoverThumbnail}
        durationInFrames={1}
        fps={VIDEO_CONFIG.fps}
        width={VIDEO_CONFIG.width}
        height={VIDEO_CONFIG.height}
      />
    </>
  );
};
