import React from "react";
import { COLORS, FONTS } from "../theme";

interface ShelfLineProps {
  y?: number;
  width?: number;
  x?: number;
}

export const ShelfLine: React.FC<ShelfLineProps> = ({
  y = 1320,
  width = 920,
  x = 80,
}) => {
  return (
    <svg
      width={1080}
      height={1920}
      viewBox="0 0 1080 1920"
      style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
    >
      <g filter="url(#sketch-wobble)">
        {/* Wooden shelf board */}
        <rect
          x={x}
          y={y}
          width={width}
          height={28}
          rx={8}
          fill={COLORS.shelfWood}
          stroke={COLORS.ink}
          strokeWidth={7}
        />
        {/* Underside wood thickness */}
        <path
          d={`M ${x + 14} ${y + 28} L ${x + width - 14} ${y + 28} L ${x + width - 26} ${y + 44} L ${x + 26} ${y + 44} Z`}
          fill={COLORS.shelfWoodDark}
          stroke={COLORS.ink}
          strokeWidth={6}
          strokeLinejoin="round"
        />
        {/* Left & right brackets */}
        <path
          d={`M ${x + 70} ${y + 44} L ${x + 70} ${y + 82} L ${x + 115} ${y + 44} Z`}
          fill={COLORS.shelfWood}
          stroke={COLORS.ink}
          strokeWidth={6}
          strokeLinejoin="round"
        />
        <path
          d={`M ${x + width - 70} ${y + 44} L ${x + width - 70} ${y + 82} L ${x + width - 115} ${y + 44} Z`}
          fill={COLORS.shelfWood}
          stroke={COLORS.ink}
          strokeWidth={6}
          strokeLinejoin="round"
        />
      </g>
    </svg>
  );
};

interface SketchBannerProps {
  text: string;
  backgroundColor?: string;
  textColor?: string;
  top?: number;
  rotateDeg?: number;
  fontSize?: number;
  opacity?: number;
  scale?: number;
}

export const SketchBanner: React.FC<SketchBannerProps> = ({
  text,
  backgroundColor = COLORS.yellow,
  textColor = COLORS.ink,
  top = 505,
  rotateDeg = -1.5,
  fontSize = 54,
  opacity = 1,
  scale = 1,
}) => {
  if (opacity <= 0) return null;
  return (
    <div
      style={{
        position: "absolute",
        top,
        left: 0,
        right: 0,
        display: "flex",
        justifyContent: "center",
        opacity,
        transform: `scale(${scale}) rotate(${rotateDeg}deg)`,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          backgroundColor,
          color: textColor,
          border: `7px solid ${COLORS.ink}`,
          borderRadius: 18,
          padding: "12px 38px",
          boxShadow: `9px 9px 0px ${COLORS.ink}`,
          fontFamily: FONTS.sketch,
          fontSize,
          fontWeight: 700,
          letterSpacing: "0.04em",
          textTransform: "uppercase",
          lineHeight: 1.1,
          textAlign: "center",
          maxWidth: 920,
        }}
      >
        {text}
      </div>
    </div>
  );
};

interface SketchStampProps {
  text: string;
  color?: string;
  rotateDeg?: number;
  scale?: number;
  opacity?: number;
  fontSize?: number;
}

export const SketchStamp: React.FC<SketchStampProps> = ({
  text,
  color = COLORS.red,
  rotateDeg = -11,
  scale = 1,
  opacity = 1,
  fontSize = 68,
}) => {
  if (opacity <= 0) return null;
  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        opacity,
        transform: `rotate(${rotateDeg}deg) scale(${scale})`,
        backgroundColor: COLORS.paperCard,
        border: `9px solid ${color}`,
        borderRadius: 20,
        padding: "10px 32px",
        boxShadow: `0 0 0 4px ${COLORS.ink}, 10px 10px 0px ${COLORS.ink}`,
      }}
    >
      <div
        style={{
          border: `4px dashed ${color}`,
          borderRadius: 12,
          padding: "8px 24px",
          fontFamily: FONTS.sketch,
          fontSize,
          fontWeight: 700,
          color,
          letterSpacing: "0.06em",
          textTransform: "uppercase",
          lineHeight: 1,
          whiteSpace: "nowrap",
        }}
      >
        {text}
      </div>
    </div>
  );
};

interface PriceTagProps {
  text: string;
  color?: string;
  textColor?: string;
  rotateDeg?: number;
  scale?: number;
  opacity?: number;
}

export const PriceTag: React.FC<PriceTagProps> = ({
  text,
  color = COLORS.yellow,
  textColor = COLORS.ink,
  rotateDeg = -6,
  scale = 1,
  opacity = 1,
}) => {
  if (opacity <= 0) return null;
  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 12,
        backgroundColor: color,
        color: textColor,
        border: `6px solid ${COLORS.ink}`,
        borderRadius: 16,
        padding: "8px 24px 8px 18px",
        boxShadow: `7px 7px 0px ${COLORS.ink}`,
        transform: `rotate(${rotateDeg}deg) scale(${scale})`,
        opacity,
      }}
    >
      <div
        style={{
          width: 16,
          height: 16,
          borderRadius: 99,
          backgroundColor: COLORS.paper,
          border: `4px solid ${COLORS.ink}`,
          flexShrink: 0,
        }}
      />
      <span
        style={{
          fontFamily: FONTS.sketch,
          fontSize: 42,
          fontWeight: 700,
          letterSpacing: "0.03em",
          textTransform: "uppercase",
          whiteSpace: "nowrap",
        }}
      >
        {text}
      </span>
    </div>
  );
};

interface SketchBarProps {
  label: string;
  widthPct: number; // 0..100
  color: string;
  rightText?: string;
  opacity?: number;
  height?: number;
}

export const SketchBar: React.FC<SketchBarProps> = ({
  label,
  widthPct,
  color,
  rightText,
  opacity = 1,
  height = 54,
}) => {
  if (opacity <= 0) return null;
  const clamped = Math.max(0, Math.min(100, widthPct));
  return (
    <div style={{ width: "100%", opacity }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "baseline",
          marginBottom: 8,
        }}
      >
        <span
          style={{
            fontFamily: FONTS.sketch,
            fontSize: 36,
            color: COLORS.ink,
            textTransform: "uppercase",
            letterSpacing: "0.03em",
          }}
        >
          {label}
        </span>
        {rightText ? (
          <span
            style={{
              fontFamily: FONTS.sketch,
              fontSize: 36,
              color: COLORS.ink,
              textTransform: "uppercase",
            }}
          >
            {rightText}
          </span>
        ) : null}
      </div>
      <div
        style={{
          width: "100%",
          height,
          backgroundColor: COLORS.paperCard,
          border: `6px solid ${COLORS.ink}`,
          borderRadius: 16,
          overflow: "hidden",
          boxShadow: `6px 6px 0px ${COLORS.ink}`,
          padding: 4,
        }}
      >
        <div
          style={{
            width: `${clamped}%`,
            height: "100%",
            backgroundColor: color,
            borderRadius: 9,
            borderRight: clamped > 2 && clamped < 98 ? `5px solid ${COLORS.ink}` : "none",
          }}
        />
      </div>
    </div>
  );
};
