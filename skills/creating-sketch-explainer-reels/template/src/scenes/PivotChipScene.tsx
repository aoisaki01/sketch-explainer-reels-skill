import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { SketchFootValveChip, SketchLeakingPipe } from "../components/WaterPumpArtwork";
import { SceneWrapper } from "../components/SceneWrapper";
import { ShelfLine, SketchBanner, SketchStamp } from "../components/SketchPrimitives";
import { COLORS, FONTS, SAFE_ZONES, clamp01 } from "../theme";
import { PivotChipSceneData } from "../types";

export const PivotChipScene: React.FC<{ scene: PivotChipSceneData }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const rejectF = Math.round(scene.rejectAtSec * fps);
  const newBannerF = Math.round(scene.newBannerAtSec * fps);
  const pivotF = Math.round(scene.pivotAtSec * fps);

  const oldIn = spring({ frame, fps, config: { damping: 17, stiffness: 180 } });

  const knockProgress =
    frame < rejectF ? 0 : spring({ frame: frame - rejectF, fps, config: { damping: 14, stiffness: 95, mass: 0.9 } });
  const oldX = interpolate(knockProgress, [0, 1], [0, -980]);
  const oldY = interpolate(knockProgress, [0, 0.5, 1], [0, -100, 300]);
  const oldRot = interpolate(knockProgress, [0, 1], [0, -390]);
  const oldVisible = knockProgress < 0.96;

  const rejectStampPop =
    frame < rejectF ? 0 : spring({ frame: frame - rejectF, fps, config: { damping: 14, stiffness: 260 } });
  const showRejectStamp = frame >= rejectF && frame < pivotF;

  const newBannerPop =
    frame < newBannerF ? 0 : spring({ frame: frame - newBannerF, fps, config: { damping: 16, stiffness: 200 } });
  const newBannerOpacity = frame < newBannerF ? 0 : clamp01(newBannerPop * 1.6);

  const chipPop =
    frame < pivotF ? 0 : spring({ frame: frame - pivotF, fps, config: { damping: 13, stiffness: 160, mass: 0.85 } });
  const chipOpacity = frame < pivotF ? 0 : clamp01(chipPop * 2.0);
  const chipY = interpolate(chipPop, [0, 1], [-540, 0]);
  const chipScale = interpolate(chipPop, [0, 1], [0.85, 1]);
  const pulse = (Math.sin(t * 7.5) + 1) * 0.5;

  const landElapsed = frame - (pivotF + 6);
  const shakeY =
    landElapsed >= 0 && landElapsed < 7 ? Math.sin(landElapsed * 3.0) * (7 - landElapsed) * 1.5 : 0;

  return (
    <SceneWrapper transitionIn={scene.transitionIn} cameraMotion="breathe">
      <div style={{ position: "absolute", inset: 0, transform: `translateY(${shakeY}px)` }}>
        {newBannerOpacity > 0 ? (
          <SketchBanner
            text={scene.newBannerText}
            backgroundColor={COLORS.blue}
            textColor={COLORS.white}
            top={505}
            rotateDeg={1.2}
            fontSize={46}
            opacity={newBannerOpacity}
            scale={interpolate(newBannerPop, [0, 1], [0.76, 1])}
          />
        ) : (
          <SketchBanner
            text={scene.topOldBanner}
            backgroundColor={COLORS.stoneLight}
            textColor={COLORS.ink}
            top={505}
            rotateDeg={-1}
            fontSize={46}
            opacity={clamp01(oldIn * 1.6)}
            scale={interpolate(oldIn, [0, 1], [0.82, 1])}
          />
        )}

        <ShelfLine y={SAFE_ZONES.shelfY} />

        {oldVisible ? (
          <div
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              top: 1015,
              display: "flex",
              justifyContent: "center",
              opacity: clamp01(oldIn * 1.6),
              transform: `translate(${oldX}px, ${oldY}px) rotate(${oldRot}deg) scale(${interpolate(oldIn, [0, 1], [0.78, 1])})`,
            }}
          >
            <SketchLeakingPipe label={scene.outgoingLabel} sublabel={scene.outgoingSublabel} />
          </div>
        ) : null}

        {showRejectStamp ? (
          <div
            style={{
              position: "absolute",
              top: 840,
              left: 0,
              right: 0,
              display: "flex",
              justifyContent: "center",
            }}
          >
            <SketchStamp
              text={scene.rejectStampText}
              color={COLORS.red}
              rotateDeg={8}
              scale={interpolate(rejectStampPop, [0, 1], [1.9, 1])}
              opacity={clamp01(rejectStampPop * 2)}
              fontSize={68}
            />
          </div>
        ) : null}

        {chipOpacity > 0 ? (
          <div
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              top: 755,
              display: "flex",
              justifyContent: "center",
              opacity: chipOpacity,
              transform: `translateY(${chipY}px) scale(${chipScale})`,
            }}
          >
            <SketchFootValveChip
              label={scene.incomingLabel}
              sublabel={scene.incomingSublabel}
              color={scene.incomingColor}
              pulse={pulse}
            />
          </div>
        ) : null}

        <div
          style={{
            position: "absolute",
            top: 1185,
            left: 56,
            right: 56,
            display: "flex",
            justifyContent: "center",
            gap: 18,
          }}
        >
          {scene.perks.map((perk, i) => {
            const pF = Math.round(perk.atSec * fps);
            if (frame < pF) return null;
            const pPop = spring({ frame: frame - pF, fps, config: { damping: 14, stiffness: 220 } });
            return (
              <div
                key={i}
                style={{
                  backgroundColor: perk.color,
                  color: perk.color === COLORS.yellow ? COLORS.ink : COLORS.white,
                  border: `6px solid ${COLORS.ink}`,
                  borderRadius: 16,
                  padding: "10px 22px",
                  boxShadow: `6px 6px 0px ${COLORS.ink}`,
                  fontFamily: FONTS.sketch,
                  fontSize: 34,
                  fontWeight: 700,
                  textTransform: "uppercase",
                  opacity: clamp01(pPop * 1.8),
                  transform: `scale(${interpolate(pPop, [0, 1], [0.68, 1])}) rotate(${i === 1 ? 1.5 : -1.5}deg)`,
                }}
              >
                {perk.text}
              </div>
            );
          })}
        </div>
      </div>
    </SceneWrapper>
  );
};
