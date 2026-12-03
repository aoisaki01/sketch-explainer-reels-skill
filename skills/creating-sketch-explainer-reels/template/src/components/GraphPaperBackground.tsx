import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { COLORS } from "../theme";

interface GraphPaperBackgroundProps {
  parallaxSpeed?: number;
}

/**
 * Warm cream architect graph paper with subtle 2D parallax drift (zero 3D!).
 */
export const GraphPaperBackground: React.FC<GraphPaperBackgroundProps> = ({
  parallaxSpeed = 0.25,
}) => {
  const frame = useCurrentFrame();
  const offsetX = -(frame * parallaxSpeed) % 80;
  const offsetY = -(frame * parallaxSpeed * 0.5) % 80;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.paper,
        backgroundImage: `
          linear-gradient(to right, ${COLORS.gridLine} 2px, transparent 2px),
          linear-gradient(to bottom, ${COLORS.gridLine} 2px, transparent 2px)
        `,
        backgroundSize: "80px 80px",
        backgroundPosition: `${offsetX}px ${offsetY}px`,
      }}
    />
  );
};
