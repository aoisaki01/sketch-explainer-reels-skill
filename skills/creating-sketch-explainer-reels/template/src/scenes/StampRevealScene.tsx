import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { PumpIcon } from "../components/WaterPumpArtwork";
import { SceneWrapper } from "../components/SceneWrapper";
import { ShelfLine, SketchStamp } from "../components/SketchPrimitives";
import { COLORS, FONTS, SAFE_ZONES, clamp01 } from "../theme";
import { StampRevealSceneData } from "../types";

export const StampRevealScene: React.FC<{ scene: StampRevealSceneData }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const heroPop = spring({ frame, fps, config: { damping: 16, stiffness: 180 } });
  const heroOpacity = clamp01(heroPop * 1.6);
  const heroScale = interpolate(heroPop, [0, 1], [0.78, 1]);

  const badgeF = Math.round(scene.badgeTopAtSec * fps);
  const badgePop =
    frame < badgeF ? 0 : spring({ frame: frame - badgeF, fps, config: { damping: 15, stiffness: 180 } });
  const badgeOpacity = frame < badgeF ? 0 : clamp01(badgePop * 1.6);
  const badgeY = interpolate(badgePop, [0, 1], [85, 0]);

  const stampF = Math.round(scene.stampAtSec * fps);
  const stampPop =
    frame < stampF ? 0 : spring({ frame: frame - stampF, fps, config: { damping: 12, stiffness: 280, mass: 0.7 } });
  const stampOpacity = frame < stampF ? 0 : clamp01(stampPop * 2.2);
  const stampScale = interpolate(stampPop, [0, 1], [2.2, 1]);

  const shakeElapsed = frame - stampF;
  const shakeAmt =
    shakeElapsed >= 0 && shakeElapsed < 9
      ? Math.sin(shakeElapsed * 2.8) * (9 - shakeElapsed) * 1.6
      : 0;

  return (
    <SceneWrapper transitionIn={scene.transitionIn} cameraMotion="zoom-out" shakeAtFrame={stampF}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `translate(${shakeAmt}px, ${shakeAmt * 0.6}px)`,
        }}
      >
        <ShelfLine y={SAFE_ZONES.shelfY} />

        {badgeOpacity > 0 ? (
          <div
            style={{
              position: "absolute",
              top: 525,
              left: 0,
              right: 0,
              display: "flex",
              justifyContent: "center",
              opacity: badgeOpacity,
              transform: `translateY(${badgeY}px)`,
            }}
          >
            <div
              style={{
                backgroundColor: scene.badgeTopColor,
                color: COLORS.ink,
                border: `7px solid ${COLORS.ink}`,
                borderRadius: 22,
                padding: "14px 40px",
                boxShadow: `9px 9px 0px ${COLORS.ink}`,
                fontFamily: FONTS.sketch,
                fontSize: 46,
                fontWeight: 700,
                letterSpacing: "0.04em",
                textTransform: "uppercase",
                transform: "rotate(-1.5deg)",
              }}
            >
              {scene.badgeTopText}
            </div>
          </div>
        ) : null}

        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: 765,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            opacity: heroOpacity,
            transform: `scale(${heroScale})`,
            transformOrigin: "bottom center",
          }}
        >
          <div
            style={{
              backgroundColor: COLORS.paperCard,
              border: `8px solid ${COLORS.ink}`,
              borderRadius: 34,
              padding: "30px 44px 24px 44px",
              boxShadow: `12px 12px 0px ${COLORS.ink}`,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            <PumpIcon
              kind={frame >= stampF - 10 ? "priming-dipper" : scene.cardKind}
              width={450}
              height={340}
            />
            <div
              style={{
                marginTop: 8,
                fontFamily: FONTS.sketch,
                fontSize: 52,
                color: COLORS.ink,
                textTransform: "uppercase",
                letterSpacing: "0.04em",
              }}
            >
              {scene.cardLabel}
            </div>
          </div>
        </div>

        {stampOpacity > 0 ? (
          <div
            style={{
              position: "absolute",
              top: 945,
              left: 0,
              right: 0,
              display: "flex",
              justifyContent: "center",
              zIndex: 10,
            }}
          >
            <SketchStamp
              text={scene.stampText}
              color={scene.stampColor ?? COLORS.red}
              rotateDeg={-10}
              scale={stampScale}
              opacity={stampOpacity}
              fontSize={68}
            />
          </div>
        ) : null}
      </div>
    </SceneWrapper>
  );
};
