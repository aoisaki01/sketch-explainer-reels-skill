import React from "react";
import { AbsoluteFill, Audio, Sequence, interpolate, staticFile, useVideoConfig } from "remotion";
import { CaptionPill } from "./components/CaptionPill";
import { FontsAndFilters } from "./components/FontsAndFilters";
import { GraphPaperBackground } from "./components/GraphPaperBackground";
import { CompareBarsScene } from "./scenes/CompareBarsScene";
import { CurtainTeaserScene } from "./scenes/CurtainTeaserScene";
import { GrowthPayoffScene } from "./scenes/GrowthPayoffScene";
import { OutroCtaScene } from "./scenes/OutroCtaScene";
import { PivotChipScene } from "./scenes/PivotChipScene";
import { ShelfHookScene } from "./scenes/ShelfHookScene";
import { StampRevealScene } from "./scenes/StampRevealScene";
import { ExplainerScriptData, SceneData } from "./types";

const renderScene = (scene: SceneData): React.ReactNode => {
  switch (scene.type) {
    case "shelf_hook":
      return <ShelfHookScene scene={scene} />;
    case "stamp_reveal":
      return <StampRevealScene scene={scene} />;
    case "compare_bars":
      return <CompareBarsScene scene={scene} />;
    case "pivot_chip":
      return <PivotChipScene scene={scene} />;
    case "curtain_teaser":
      return <CurtainTeaserScene scene={scene} />;
    case "growth_payoff":
      return <GrowthPayoffScene scene={scene} />;
    case "outro_cta":
      return <OutroCtaScene scene={scene} />;
  }
};

export type ExplainerVideoProps = {
  script: ExplainerScriptData;
};

export const ExplainerVideo: React.FC<ExplainerVideoProps> = ({ script }) => {
  const { fps, durationInFrames } = useVideoConfig();

  let cursorFrames = 0;
  const scheduledScenes = script.scenes.map((scene) => {
    const startFrame = cursorFrames;
    const durationFrames = Math.round(scene.durationSec * fps);
    cursorFrames += durationFrames;
    return { scene, startFrame, durationFrames };
  });

  const fadeFrames = Math.round(0.6 * fps);

  return (
    <AbsoluteFill>
      <FontsAndFilters />
      <GraphPaperBackground />

      {script.voiceoverFile ? (
        <Audio src={staticFile(script.voiceoverFile)} volume={1.0} />
      ) : null}

      {script.bgmFile ? (
        <Audio
          src={staticFile(script.bgmFile)}
          loop
          volume={(f) => {
            const fadeIn = interpolate(f, [0, fadeFrames], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });
            const fadeOut = interpolate(
              f,
              [Math.max(0, durationInFrames - fadeFrames), durationInFrames],
              [1, 0],
              {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }
            );
            return script.bgmVolume * Math.min(fadeIn, fadeOut);
          }}
        />
      ) : null}

      {scheduledScenes.map(({ scene, startFrame, durationFrames }) => (
        <Sequence
          key={scene.id}
          from={startFrame}
          durationInFrames={durationFrames}
          name={scene.id}
        >
          {renderScene(scene)}
          <CaptionPill captions={scene.captions} />
          {(scene.sfx ?? []).map((cue, idx) => {
            const sfxStart = Math.max(0, Math.round(cue.atSec * fps));
            if (sfxStart >= durationFrames) return null;
            return (
              <Sequence
                key={`${scene.id}-sfx-${idx}`}
                from={sfxStart}
                durationInFrames={Math.min(Math.round(fps * 0.8), durationFrames - sfxStart)}
              >
                <Audio
                  src={staticFile(`sfx/${cue.sfx}.wav`)}
                  volume={cue.volume ?? 0.55}
                />
              </Sequence>
            );
          })}
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
