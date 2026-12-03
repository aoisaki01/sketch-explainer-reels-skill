import React from "react";
import { AbsoluteFill } from "remotion";
import { COLORS, VIDEO_CONFIG } from "../theme";

export const GraphPaperBackground: React.FC = () => {
  const grid = 80;
  const cols = Math.ceil(VIDEO_CONFIG.width / grid) + 1;
  const rows = Math.ceil(VIDEO_CONFIG.height / grid) + 1;

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.paper }}>
      <svg
        width={VIDEO_CONFIG.width}
        height={VIDEO_CONFIG.height}
        viewBox={`0 0 ${VIDEO_CONFIG.width} ${VIDEO_CONFIG.height}`}
        style={{ position: "absolute", inset: 0 }}
      >
        {Array.from({ length: cols }).map((_, i) => (
          <line
            key={`v-${i}`}
            x1={i * grid}
            y1={0}
            x2={i * grid}
            y2={VIDEO_CONFIG.height}
            stroke={COLORS.gridLine}
            strokeWidth={2}
          />
        ))}
        {Array.from({ length: rows }).map((_, j) => (
          <line
            key={`h-${j}`}
            x1={0}
            y1={j * grid}
            x2={VIDEO_CONFIG.width}
            y2={j * grid}
            stroke={COLORS.gridLine}
            strokeWidth={2}
          />
        ))}
      </svg>
    </AbsoluteFill>
  );
};
