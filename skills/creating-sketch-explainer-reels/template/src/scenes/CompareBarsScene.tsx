import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { PumpIcon } from "../components/WaterPumpArtwork";
import { SceneWrapper } from "../components/SceneWrapper";
import { PriceTag, SketchBanner, SketchBar } from "../components/SketchPrimitives";
import { COLORS, FONTS, clamp01 } from "../theme";
import { CompareBarsSceneData } from "../types";

export const CompareBarsScene: React.FC<{ scene: CompareBarsSceneData }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headPop = spring({ frame, fps, config: { damping: 18, stiffness: 200 } });

  const topF = Math.round(scene.topCard.appearAtSec * fps);
  const topPop =
    frame < topF ? 0 : spring({ frame: frame - topF, fps, config: { damping: 17, stiffness: 190 } });
  const topOpacity = frame < topF ? 0 : clamp01(topPop * 1.6);
  const topX = interpolate(topPop, [0, 1], [-120, 0]);

  const topBarF = Math.round(scene.topCard.barAtSec * fps);
  const topBarSpring =
    frame < topBarF ? 0 : spring({ frame: frame - topBarF, fps, config: { damping: 18, stiffness: 140 } });
  const topBarWidth = topBarSpring * scene.topCard.metricValue;

  const botF = Math.round(scene.bottomCard.appearAtSec * fps);
  const botPop =
    frame < botF ? 0 : spring({ frame: frame - botF, fps, config: { damping: 15, stiffness: 190 } });
  const botOpacity = frame < botF ? 0 : clamp01(botPop * 1.6);
  const botX = interpolate(botPop, [0, 1], [120, 0]);

  const botBarF = Math.round(scene.bottomCard.barAtSec * fps);
  const botBarSpring =
    frame < botBarF ? 0 : spring({ frame: frame - botBarF, fps, config: { damping: 16, stiffness: 120 } });
  const botBarWidth = botBarSpring * scene.bottomCard.metricValue;

  return (
    <SceneWrapper transitionIn={scene.transitionIn} cameraMotion="zoom-in">
      <SketchBanner
        text={scene.headingText}
        backgroundColor={COLORS.yellow}
        top={500}
        rotateDeg={-1}
        fontSize={48}
        opacity={clamp01(headPop * 1.6)}
        scale={interpolate(headPop, [0, 1], [0.84, 1])}
      />

      <div
        style={{
          position: "absolute",
          top: 625,
          left: 72,
          right: 72,
          display: "flex",
          flexDirection: "column",
          gap: 38,
        }}
      >
        {topOpacity > 0 ? (
          <div
            style={{
              position: "relative",
              backgroundColor: COLORS.paperCard,
              border: `7px solid ${COLORS.ink}`,
              borderRadius: 28,
              padding: "24px 32px 26px 32px",
              boxShadow: `10px 10px 0px ${COLORS.ink}`,
              opacity: topOpacity,
              transform: `translateX(${topX}px)`,
            }}
          >
            <div style={{ position: "absolute", top: -24, right: 24 }}>
              <PriceTag
                text={scene.topCard.price}
                color={scene.topCard.priceColor ?? COLORS.blue}
                textColor={COLORS.white}
                rotateDeg={4}
              />
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
              <PumpIcon kind={scene.topCard.kind} width={205} height={162} />
              <div style={{ flex: 1 }}>
                <div
                  style={{
                    fontFamily: FONTS.sketch,
                    fontSize: 46,
                    color: COLORS.ink,
                    textTransform: "uppercase",
                    lineHeight: 1.05,
                    marginBottom: 8,
                  }}
                >
                  {scene.topCard.name}
                </div>
                <div
                  style={{
                    display: "inline-block",
                    backgroundColor: COLORS.stoneLight,
                    border: `4px solid ${COLORS.ink}`,
                    borderRadius: 10,
                    padding: "4px 14px",
                    fontFamily: FONTS.sketch,
                    fontSize: 28,
                    color: COLORS.blue,
                    textTransform: "uppercase",
                  }}
                >
                  {scene.topCard.subtitle}
                </div>
              </div>
            </div>

            <div style={{ marginTop: 14 }}>
              <SketchBar
                label={scene.topCard.metricLabel}
                widthPct={topBarWidth}
                color={scene.topCard.barColor}
                rightText={frame >= topBarF ? "HAMPIR NOL!" : ""}
                opacity={frame >= topBarF ? clamp01(topBarSpring * 2) : 0}
                height={46}
              />
            </div>
          </div>
        ) : null}

        {botOpacity > 0 ? (
          <div
            style={{
              position: "relative",
              backgroundColor: COLORS.paperCard,
              border: `7px solid ${COLORS.ink}`,
              borderRadius: 28,
              padding: "24px 32px 26px 32px",
              boxShadow: `10px 10px 0px ${COLORS.ink}`,
              opacity: botOpacity,
              transform: `translateX(${botX}px)`,
            }}
          >
            <div style={{ position: "absolute", top: -24, right: 24 }}>
              <PriceTag
                text={scene.bottomCard.price}
                color={scene.bottomCard.priceColor ?? COLORS.red}
                textColor={COLORS.white}
                rotateDeg={-4}
              />
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
              <PumpIcon kind={scene.bottomCard.kind} width={205} height={162} />
              <div style={{ flex: 1 }}>
                <div
                  style={{
                    fontFamily: FONTS.sketch,
                    fontSize: 46,
                    color: COLORS.ink,
                    textTransform: "uppercase",
                    lineHeight: 1.05,
                    marginBottom: 8,
                  }}
                >
                  {scene.bottomCard.name}
                </div>
                <div
                  style={{
                    display: "inline-block",
                    backgroundColor: COLORS.yellow,
                    border: `4px solid ${COLORS.ink}`,
                    borderRadius: 10,
                    padding: "4px 14px",
                    fontFamily: FONTS.sketch,
                    fontSize: 28,
                    color: COLORS.ink,
                    textTransform: "uppercase",
                  }}
                >
                  {scene.bottomCard.subtitle}
                </div>
              </div>
            </div>

            <div style={{ marginTop: 14 }}>
              <SketchBar
                label={scene.bottomCard.metricLabel}
                widthPct={botBarWidth}
                color={scene.bottomCard.barColor}
                rightText={frame >= botBarF ? "VAKUM KUAT!" : ""}
                opacity={frame >= botBarF ? clamp01(botBarSpring * 2) : 0}
                height={46}
              />
            </div>
          </div>
        ) : null}
      </div>
    </SceneWrapper>
  );
};
