import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { PumpIcon } from "../components/WaterPumpArtwork";
import { SceneWrapper } from "../components/SceneWrapper";
import { PriceTag, ShelfLine, SketchBanner } from "../components/SketchPrimitives";
import { COLORS, FONTS, SAFE_ZONES, clamp01 } from "../theme";
import { ShelfHookSceneData } from "../types";

export const ShelfHookScene: React.FC<{ scene: ShelfHookSceneData }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const itemSpacing = 760;
  let panIndex = 0;
  for (let i = 0; i < scene.panStepsSec.length; i++) {
    const stepF = Math.round(scene.panStepsSec[i] * fps);
    if (frame >= stepF) {
      const p = spring({ frame: frame - stepF, fps, config: { damping: 18, stiffness: 140, mass: 0.8 } });
      panIndex += p;
    }
  }
  const cameraOffsetX = -panIndex * itemSpacing;

  const bannerPop = spring({ frame, fps, config: { damping: 18, stiffness: 200 } });

  const warnF =
    scene.warnBadgeAtSec !== undefined ? Math.round(scene.warnBadgeAtSec * fps) : 999999;
  const warnPop =
    frame < warnF ? 0 : spring({ frame: frame - warnF, fps, config: { damping: 14, stiffness: 230 } });
  const warnOpacity = frame < warnF ? 0 : clamp01(warnPop * 1.8);

  return (
    <SceneWrapper transitionIn={scene.transitionIn} cameraMotion="zoom-in">
      <SketchBanner
        text={scene.bannerText}
        backgroundColor={scene.bannerColor ?? COLORS.yellow}
        top={505}
        rotateDeg={-1.2}
        fontSize={48}
        opacity={clamp01(bannerPop * 1.6)}
        scale={interpolate(bannerPop, [0, 1], [0.82, 1])}
      />

      <ShelfLine y={SAFE_ZONES.shelfY} />

      <div
        style={{
          position: "absolute",
          top: 635,
          left: 0,
          width: 1080,
          height: 695,
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "relative",
            width: "100%",
            height: "100%",
            transform: `translateX(${cameraOffsetX}px)`,
          }}
        >
          {scene.items.map((item, idx) => {
            const triggerF = Math.round(item.appearAtSec * fps);
            if (frame < triggerF) return null;
            const pop = spring({ frame: frame - triggerF, fps, config: { damping: 16, stiffness: 190 } });
            const opacity = clamp01(pop * 1.6);
            const scale = interpolate(pop, [0, 1], [0.76, 1]);
            const bob = Math.sin(t * 2.4 + idx) * 4;
            const centerX = 540 + idx * itemSpacing;

            return (
              <div
                key={item.label}
                style={{
                  position: "absolute",
                  left: centerX - 255,
                  bottom: 6,
                  width: 510,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  opacity,
                  transform: `translateY(${bob}px) scale(${scale})`,
                  transformOrigin: "bottom center",
                }}
              >
                {item.showQuestionMark ? (
                  <div
                    style={{
                      marginBottom: 18,
                      marginRight: 270,
                      backgroundColor: COLORS.red,
                      color: COLORS.white,
                      border: `6px solid ${COLORS.ink}`,
                      borderRadius: 99,
                      width: 86,
                      height: 86,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontFamily: FONTS.sketch,
                      fontSize: 62,
                      fontWeight: 700,
                      boxShadow: `6px 6px 0px ${COLORS.ink}`,
                      transform: `rotate(${Math.sin(t * 5) * 6}deg)`,
                      zIndex: 4,
                    }}
                  >
                    ?
                  </div>
                ) : null}

                <div
                  style={{
                    position: "relative",
                    backgroundColor: COLORS.paperCard,
                    border: `7px solid ${COLORS.ink}`,
                    borderRadius: 28,
                    padding: "24px 36px 18px 36px",
                    boxShadow: `10px 10px 0px ${COLORS.ink}`,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                  }}
                >
                  <div style={{ position: "absolute", top: -22, right: -18 }}>
                    <PriceTag
                      text={item.tagBadge}
                      color={item.accentColor}
                      textColor={item.accentColor === COLORS.yellow ? COLORS.ink : COLORS.white}
                      rotateDeg={5}
                    />
                  </div>

                  <PumpIcon kind={item.kind} width={360} height={265} />
                  <div
                    style={{
                      marginTop: 6,
                      fontFamily: FONTS.sketch,
                      fontSize: 44,
                      color: COLORS.ink,
                      textTransform: "uppercase",
                      lineHeight: 1.05,
                    }}
                  >
                    {item.label}
                  </div>
                  {item.sublabel ? (
                    <div
                      style={{
                        fontFamily: FONTS.sketch,
                        fontSize: 28,
                        color: COLORS.metalDark,
                        textTransform: "uppercase",
                        marginTop: 2,
                      }}
                    >
                      {item.sublabel}
                    </div>
                  ) : null}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {warnOpacity > 0 && scene.warnBadgeText ? (
        <div
          style={{
            position: "absolute",
            top: 632,
            left: 84,
            opacity: warnOpacity,
            transform: `rotate(-7deg) scale(${interpolate(warnPop, [0, 1], [0.65, 1])})`,
            backgroundColor: COLORS.blue,
            color: COLORS.white,
            border: `7px solid ${COLORS.ink}`,
            borderRadius: 18,
            padding: "10px 28px",
            boxShadow: `8px 8px 0px ${COLORS.ink}`,
            fontFamily: FONTS.sketch,
            fontSize: 42,
            fontWeight: 700,
            textTransform: "uppercase",
          }}
        >
          {scene.warnBadgeText}
        </div>
      ) : null}
    </SceneWrapper>
  );
};
