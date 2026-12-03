import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { SketchStrongWaterHouse, SketchHeart } from "../components/WaterPumpArtwork";
import { SceneWrapper } from "../components/SceneWrapper";
import { ShelfLine, SketchBanner } from "../components/SketchPrimitives";
import { COLORS, FONTS, SAFE_ZONES, clamp01 } from "../theme";
import { OutroCtaSceneData } from "../types";

// Clean graphic outro scene: strictly NO stickman or human figure.
export const OutroCtaScene: React.FC<{ scene: OutroCtaSceneData }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const headPop = spring({ frame, fps, config: { damping: 18, stiffness: 200 } });
  const housePop = spring({ frame: Math.max(0, frame - 6), fps, config: { damping: 15, stiffness: 170 } });

  const heartF = Math.round(scene.showHeartAtSec * fps);
  const heartPop =
    frame < heartF ? 0 : spring({ frame: frame - heartF, fps, config: { damping: 11, stiffness: 220 } });
  const heartOpacity = frame < heartF ? 0 : clamp01(heartPop * 2.0);
  const heartPulse = frame >= heartF ? 1 + Math.sin((t - scene.showHeartAtSec) * 6.5) * 0.05 : 1;

  const ctaF = Math.round(scene.ctaAtSec * fps);
  const ctaPop =
    frame < ctaF ? 0 : spring({ frame: frame - ctaF, fps, config: { damping: 14, stiffness: 210 } });
  const ctaOpacity = frame < ctaF ? 0 : clamp01(ctaPop * 1.8);

  const subF = Math.round(scene.sublabelAtSec * fps);
  const subPop =
    frame < subF ? 0 : spring({ frame: frame - subF, fps, config: { damping: 16, stiffness: 190 } });
  const subOpacity = frame < subF ? 0 : clamp01(subPop * 1.8);

  return (
    <SceneWrapper transitionIn={scene.transitionIn} cameraMotion="zoom-in">
      <SketchBanner
        text={scene.headline}
        backgroundColor={COLORS.paperCard}
        textColor={COLORS.ink}
        top={505}
        rotateDeg={-1}
        fontSize={46}
        opacity={clamp01(headPop * 1.6)}
        scale={interpolate(headPop, [0, 1], [0.84, 1])}
      />

      {heartOpacity > 0 ? (
        <div
          style={{
            position: "absolute",
            top: 632,
            left: 0,
            right: 0,
            display: "flex",
            justifyContent: "center",
            opacity: heartOpacity,
            transform: `scale(${interpolate(heartPop, [0, 1], [0.35, 1]) * heartPulse}) rotate(${Math.sin(t * 4) * 4}deg)`,
            zIndex: 10,
          }}
        >
          <SketchHeart width={122} height={112} />
        </div>
      ) : null}

      <div
        style={{
          position: "absolute",
          top: 724,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
          opacity: clamp01(housePop * 1.6),
          transform: `scale(${interpolate(housePop, [0, 1], [0.8, 1])})`,
        }}
      >
        <div
          style={{
            backgroundColor: COLORS.paperCard,
            border: `8px solid ${COLORS.ink}`,
            borderRadius: 34,
            padding: "22px 46px",
            boxShadow: `12px 12px 0px ${COLORS.ink}`,
          }}
        >
          <SketchStrongWaterHouse width={360} height={320} accentColor={scene.cardAccent} />
        </div>
      </div>

      <ShelfLine y={SAFE_ZONES.shelfY + 75} />

      {ctaOpacity > 0 ? (
        <div
          style={{
            position: "absolute",
            top: 1138,
            left: 0,
            right: 0,
            display: "flex",
            justifyContent: "center",
            opacity: ctaOpacity,
            transform: `scale(${interpolate(ctaPop, [0, 1], [0.72, 1])}) rotate(-1.2deg)`,
          }}
        >
          <div
            style={{
              backgroundColor: COLORS.yellow,
              color: COLORS.ink,
              border: `8px solid ${COLORS.ink}`,
              borderRadius: 24,
              padding: "16px 46px",
              boxShadow: `10px 10px 0px ${COLORS.ink}`,
              fontFamily: FONTS.sketch,
              fontSize: 54,
              fontWeight: 700,
              letterSpacing: "0.06em",
              textTransform: "uppercase",
            }}
          >
            {scene.ctaBadge}
          </div>
        </div>
      ) : null}

      {subOpacity > 0 ? (
        <div
          style={{
            position: "absolute",
            top: 1270,
            left: 0,
            right: 0,
            display: "flex",
            justifyContent: "center",
            opacity: subOpacity,
            transform: `translateY(${interpolate(subPop, [0, 1], [24, 0])}px)`,
          }}
        >
          <div
            style={{
              backgroundColor: COLORS.blue,
              color: COLORS.white,
              border: `6px solid ${COLORS.ink}`,
              borderRadius: 18,
              padding: "10px 32px",
              boxShadow: `7px 7px 0px ${COLORS.ink}`,
              fontFamily: FONTS.sketch,
              fontSize: 40,
              letterSpacing: "0.03em",
            }}
          >
            {scene.sublabel}
          </div>
        </div>
      ) : null}
    </SceneWrapper>
  );
};
