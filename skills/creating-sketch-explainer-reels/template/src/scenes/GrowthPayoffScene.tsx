import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { SketchCoinStack, SketchStrongWaterHouse } from "../components/WaterPumpArtwork";
import { SceneWrapper } from "../components/SceneWrapper";
import { ShelfLine, SketchBanner } from "../components/SketchPrimitives";
import { COLORS, FONTS, SAFE_ZONES, clamp01 } from "../theme";
import { GrowthPayoffSceneData } from "../types";

export const GrowthPayoffScene: React.FC<{ scene: GrowthPayoffSceneData }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headPop = spring({ frame, fps, config: { damping: 18, stiffness: 200 } });
  const basePop = spring({ frame: Math.max(0, frame - 6), fps, config: { damping: 16, stiffness: 160 } });
  const baseBarHeight = interpolate(basePop, [0, 1], [0, 155]);

  const surgeF = Math.round(scene.surgeAtSec * fps);
  const surgePop =
    frame < surgeF ? 0 : spring({ frame: frame - surgeF, fps, config: { damping: 14, stiffness: 120, mass: 0.9 } });
  const surgeOpacity = frame < surgeF ? 0 : clamp01(surgePop * 2.0);
  const surgeBarHeight = interpolate(surgePop, [0, 1], [0, 350]);

  const coinF = Math.round(scene.coinAtSec * fps);
  const coinPop =
    frame < coinF ? 0 : spring({ frame: frame - coinF, fps, config: { damping: 15, stiffness: 210 } });
  const coinOpacity = frame < coinF ? 0 : clamp01(coinPop * 1.7);

  const shieldF = Math.round(scene.shieldAtSec * fps);
  const shieldPop =
    frame < shieldF ? 0 : spring({ frame: frame - shieldF, fps, config: { damping: 15, stiffness: 210 } });
  const shieldOpacity = frame < shieldF ? 0 : clamp01(shieldPop * 1.7);

  return (
    <SceneWrapper transitionIn={scene.transitionIn} cameraMotion="zoom-out">
      <SketchBanner
        text={scene.heading}
        backgroundColor={COLORS.bannerGreen}
        textColor={COLORS.ink}
        top={505}
        rotateDeg={-1}
        fontSize={50}
        opacity={clamp01(headPop * 1.6)}
        scale={interpolate(headPop, [0, 1], [0.84, 1])}
      />

      {coinOpacity > 0 ? (
        <div
          style={{
            position: "absolute",
            top: 665,
            left: 84,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            opacity: coinOpacity,
            transform: `scale(${interpolate(coinPop, [0, 1], [0.7, 1])}) rotate(-3deg)`,
          }}
        >
          <SketchCoinStack width={140} height={148} />
          <div
            style={{
              marginTop: -6,
              backgroundColor: COLORS.yellow,
              border: `6px solid ${COLORS.ink}`,
              borderRadius: 14,
              padding: "6px 20px",
              boxShadow: `6px 6px 0px ${COLORS.ink}`,
              fontFamily: FONTS.sketch,
              fontSize: 34,
              color: COLORS.ink,
              textTransform: "uppercase",
            }}
          >
            {scene.coinLabel}
          </div>
        </div>
      ) : null}

      {shieldOpacity > 0 ? (
        <div
          style={{
            position: "absolute",
            top: 895,
            left: 86,
            opacity: shieldOpacity,
            transform: `scale(${interpolate(shieldPop, [0, 1], [0.7, 1])}) rotate(3deg)`,
            backgroundColor: COLORS.blue,
            color: COLORS.white,
            border: `6px solid ${COLORS.ink}`,
            borderRadius: 18,
            padding: "10px 24px",
            boxShadow: `7px 7px 0px ${COLORS.ink}`,
            fontFamily: FONTS.sketch,
            fontSize: 36,
            textTransform: "uppercase",
          }}
        >
          {scene.shieldLabel}
        </div>
      ) : null}

      <ShelfLine y={SAFE_ZONES.shelfY} />

      {/* Fixed left/right slots resting cleanly on ShelfLine */}
      <div
        style={{
          position: "absolute",
          left: 110,
          right: 110,
          bottom: 1920 - SAFE_ZONES.shelfY,
          height: 660,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-end",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            width: 310,
            opacity: clamp01(basePop * 1.8),
          }}
        >
          <div
            style={{
              marginBottom: 8,
              backgroundColor: COLORS.red,
              color: COLORS.white,
              border: `5px solid ${COLORS.ink}`,
              borderRadius: 12,
              padding: "4px 16px",
              fontFamily: FONTS.sketch,
              fontSize: 36,
            }}
          >
            {scene.leftTopLabel}
          </div>
          <div
            style={{
              width: 210,
              height: Math.max(16, baseBarHeight),
              backgroundColor: COLORS.metalLight,
              border: `7px solid ${COLORS.ink}`,
              borderBottom: "none",
              borderTopLeftRadius: 18,
              borderTopRightRadius: 18,
              boxShadow: `8px 0px 0px ${COLORS.ink}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <span
              style={{
                fontFamily: FONTS.sketch,
                fontSize: 32,
                color: COLORS.ink,
                textAlign: "center",
                padding: "0 10px",
              }}
            >
              {scene.leftBarLabel}
            </span>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            width: 340,
          }}
        >
          {surgeOpacity > 0 ? (
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                width: "100%",
                opacity: surgeOpacity,
              }}
            >
              <div style={{ marginBottom: -8 }}>
                <SketchStrongWaterHouse width={196} height={175} accentColor={COLORS.green} />
              </div>

              <div
                style={{
                  marginBottom: 10,
                  backgroundColor: COLORS.yellow,
                  border: `6px solid ${COLORS.ink}`,
                  borderRadius: 16,
                  padding: "4px 24px",
                  boxShadow: `6px 6px 0px ${COLORS.ink}`,
                  fontFamily: FONTS.sketch,
                  fontSize: 48,
                  fontWeight: 700,
                  color: COLORS.ink,
                }}
              >
                {scene.rightTopLabel}
              </div>

              <div
                style={{
                  width: 230,
                  height: Math.max(24, surgeBarHeight),
                  backgroundColor: COLORS.green,
                  border: `7px solid ${COLORS.ink}`,
                  borderBottom: "none",
                  borderTopLeftRadius: 20,
                  borderTopRightRadius: 20,
                  boxShadow: `10px 0px 0px ${COLORS.ink}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  padding: "0 12px",
                }}
              >
                <span
                  style={{
                    fontFamily: FONTS.sketch,
                    fontSize: 38,
                    color: COLORS.white,
                    textAlign: "center",
                    textTransform: "uppercase",
                    lineHeight: 1.1,
                  }}
                >
                  {scene.rightBarLabel}
                </span>
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </SceneWrapper>
  );
};
