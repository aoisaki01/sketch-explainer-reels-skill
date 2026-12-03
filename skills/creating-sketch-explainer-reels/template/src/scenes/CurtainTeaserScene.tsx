import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { SketchThreePumpMechanism, StageCurtains } from "../components/WaterPumpArtwork";
import { SceneWrapper } from "../components/SceneWrapper";
import { SketchBanner, SketchBar } from "../components/SketchPrimitives";
import { COLORS, clamp01 } from "../theme";
import { CurtainTeaserSceneData } from "../types";

export const CurtainTeaserScene: React.FC<{ scene: CurtainTeaserSceneData }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const curtainOpen = spring({ frame, fps, config: { damping: 18, stiffness: 95 } });
  const titlePop = spring({ frame: Math.max(0, frame - 4), fps, config: { damping: 18, stiffness: 200 } });

  const s1F = Math.round(scene.step1AtSec * fps);
  const s2F = Math.round(scene.step2AtSec * fps);
  const s3F = Math.round(scene.step3AtSec * fps);

  return (
    <SceneWrapper transitionIn={scene.transitionIn} cameraMotion="zoom-in">
      <StageCurtains openAmount={curtainOpen} />

      <SketchBanner
        text={scene.titleBadge}
        backgroundColor={scene.titleBadgeColor ?? COLORS.yellow}
        top={515}
        rotateDeg={-1}
        fontSize={46}
        opacity={clamp01(titlePop * 1.6)}
        scale={interpolate(titlePop, [0, 1], [0.8, 1])}
      />

      {/* Progressive 3-layer wall repair cutaway */}
      <div
        style={{
          position: "absolute",
          top: 632,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
          opacity: clamp01(curtainOpen * 1.8),
          transform: `scale(${interpolate(curtainOpen, [0, 1], [0.86, 1])})`,
        }}
      >
        <SketchThreePumpMechanism
          step1={frame >= s1F}
          step2={frame >= s2F}
          step3={frame >= s3F}
        />
      </div>

      {/* 3 Staged Action Checklist Bars cleanly inset inside red curtains */}
      <div
        style={{
          position: "absolute",
          top: 958,
          left: 142,
          right: 142,
          display: "flex",
          flexDirection: "column",
          gap: 24,
        }}
      >
        {scene.claims.map((claim, idx) => {
          const triggerF = Math.round(claim.atSec * fps);
          if (frame < triggerF) return null;
          const pop = spring({ frame: frame - triggerF, fps, config: { damping: 16, stiffness: 180 } });
          return (
            <div
              key={idx}
              style={{
                opacity: clamp01(pop * 1.7),
                transform: `translateY(${interpolate(pop, [0, 1], [24, 0])}px)`,
              }}
            >
              <SketchBar
                label={claim.label}
                widthPct={pop * claim.widthPct}
                color={claim.color}
                height={44}
                opacity={1}
              />
            </div>
          );
        })}
      </div>
    </SceneWrapper>
  );
};
