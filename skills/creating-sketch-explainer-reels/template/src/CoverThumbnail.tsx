import React from "react";
import { AbsoluteFill } from "remotion";
import { FontsAndFilters } from "./components/FontsAndFilters";
import { GraphPaperBackground } from "./components/GraphPaperBackground";
import { ShelfLine } from "./components/SketchPrimitives";
import { SketchFlowingPump, SketchPrimingDipper } from "./components/WaterPumpArtwork";
import { COLORS, FONTS } from "./theme";

/**
 * TikTok / Reels / Shorts Cover Thumbnail (1080x1920)
 * Center 1080x1440 (y = 240..1680) is 100% safe for 3:4 profile grid crop!
 */
export const CoverThumbnail: React.FC = () => {
  return (
    <AbsoluteFill>
      <FontsAndFilters />
      <GraphPaperBackground />

      <div
        style={{
          position: "absolute",
          top: 295,
          left: 0,
          width: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 18,
        }}
      >
        <div
          style={{
            backgroundColor: COLORS.red,
            color: COLORS.white,
            fontFamily: FONTS.sketch,
            fontSize: 50,
            fontWeight: 700,
            padding: "12px 44px",
            borderRadius: 20,
            border: `7px solid ${COLORS.ink}`,
            boxShadow: `10px 10px 0 ${COLORS.ink}`,
            transform: "rotate(-1.8deg)",
          }}
        >
          BUKAN TRIK ASAL-ASALAN!
        </div>

        <div
          style={{
            backgroundColor: COLORS.paperCard,
            color: COLORS.ink,
            fontFamily: FONTS.caption,
            fontSize: 70,
            fontWeight: 800,
            padding: "14px 46px",
            borderRadius: 24,
            border: `8px solid ${COLORS.ink}`,
            boxShadow: `12px 12px 0 ${COLORS.ink}`,
            transform: "rotate(-1deg)",
            letterSpacing: "-1px",
          }}
        >
          KENAPA POMPA AIR
        </div>

        <div
          style={{
            backgroundColor: COLORS.yellow,
            color: COLORS.ink,
            fontFamily: FONTS.caption,
            fontSize: 66,
            fontWeight: 800,
            padding: "16px 46px",
            borderRadius: 24,
            border: `8px solid ${COLORS.ink}`,
            boxShadow: `12px 12px 0 ${COLORS.ink}`,
            transform: "rotate(1.2deg)",
            letterSpacing: "-1px",
          }}
        >
          HARUS DIPANCING?!
        </div>
      </div>

      {/* Two angled showcase cards on wooden shelf */}
      <div
        style={{
          position: "absolute",
          top: 895,
          left: 0,
          width: "100%",
          display: "flex",
          justifyContent: "center",
          gap: 44,
          zIndex: 4,
        }}
      >
        <div
          style={{
            width: 452,
            height: 422,
            backgroundColor: COLORS.paperCard,
            border: `8px solid ${COLORS.ink}`,
            borderRadius: 30,
            boxShadow: `14px 14px 0 ${COLORS.ink}`,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "24px 18px 26px",
            transform: "rotate(-2deg)",
          }}
        >
          <SketchPrimingDipper width={360} height={268} />
          <div
            style={{
              backgroundColor: COLORS.orange,
              color: COLORS.white,
              fontFamily: FONTS.sketch,
              fontSize: 40,
              fontWeight: 700,
              padding: "6px 30px",
              borderRadius: 16,
              border: `5px solid ${COLORS.ink}`,
            }}
          >
            TUANG AIR DULU!
          </div>
        </div>

        <div
          style={{
            width: 452,
            height: 422,
            backgroundColor: COLORS.paperCard,
            border: `8px solid ${COLORS.ink}`,
            borderRadius: 30,
            boxShadow: `14px 14px 0 ${COLORS.ink}`,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "24px 18px 26px",
            transform: "rotate(2deg)",
          }}
        >
          <SketchFlowingPump width={360} height={268} />
          <div
            style={{
              backgroundColor: COLORS.blue,
              color: COLORS.white,
              fontFamily: FONTS.sketch,
              fontSize: 40,
              fontWeight: 700,
              padding: "6px 30px",
              borderRadius: 16,
              border: `5px solid ${COLORS.ink}`,
            }}
          >
            VAKUM &amp; DERAS!
          </div>
        </div>
      </div>

      <ShelfLine y={1314} width={990} x={45} />

      <div
        style={{
          position: "absolute",
          top: 1444,
          left: 0,
          width: "100%",
          display: "flex",
          justifyContent: "center",
          zIndex: 6,
        }}
      >
        <div
          style={{
            backgroundColor: COLORS.ink,
            color: COLORS.yellow,
            fontFamily: FONTS.caption,
            fontSize: 44,
            fontWeight: 800,
            padding: "20px 48px",
            borderRadius: 24,
            border: `7px solid ${COLORS.ink}`,
            boxShadow: `10px 10px 0 ${COLORS.yellow}`,
          }}
        >
          MEKANISME IMPELLER &amp; TUSEN KLEP!
        </div>
      </div>

      <svg
        width={1080}
        height={1920}
        viewBox="0 0 1080 1920"
        style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
      >
        <g stroke={COLORS.ink} strokeWidth={8} fill="none" strokeLinecap="round">
          <path d="M 68 330 L 68 270 L 128 270" />
          <path d="M 1012 330 L 1012 270 L 952 270" />
          <path d="M 68 1595 L 68 1655 L 128 1655" />
          <path d="M 1012 1595 L 1012 1655 L 952 1655" />
        </g>
      </svg>
    </AbsoluteFill>
  );
};
