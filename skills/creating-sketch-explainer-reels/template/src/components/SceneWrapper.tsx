import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS } from "../theme";
import { TransitionKind } from "../types";

export type CameraMotionKind = "none" | "zoom-in" | "zoom-out" | "breathe";
export type V3CameraMotion = CameraMotionKind;

interface SceneWrapperProps {
  transitionIn?: TransitionKind;
  highlighterColor?: string;
  cameraMotion?: CameraMotionKind;
  /** Optional smooth inspect camera zoom target! */
  inspectZoom?: {
    startFrame: number;
    endFrame: number;
    scale: number;
    focusX?: string; // e.g. "54%"
    focusY?: string; // e.g. "58%"
  };
  shakeAtFrame?: number;
  children: React.ReactNode;
}

export const SceneWrapper: React.FC<SceneWrapperProps> = ({
  transitionIn = "cut",
  highlighterColor = COLORS.yellow,
  cameraMotion = "zoom-in",
  inspectZoom,
  shakeAtFrame,
  children,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const progress = spring({
    frame,
    fps,
    config: { damping: 18, stiffness: 200, mass: 0.75 },
  });

  const transforms: string[] = [];
  let clipPath: string | undefined;
  let origin = "50% 56%";

  if (transitionIn === "slide-left") {
    const x = interpolate(progress, [0, 1], [1080, 0]);
    transforms.push(`translateX(${x}px)`);
  } else if (transitionIn === "slide-up") {
    const y = interpolate(progress, [0, 1], [680, 0]);
    transforms.push(`translateY(${y}px)`);
  } else if (transitionIn === "zoom") {
    const s = interpolate(progress, [0, 1], [0.88, 1]);
    transforms.push(`scale(${s})`);
  } else if (transitionIn === "diagonal-wipe") {
    const p = interpolate(progress, [0, 1], [0, 140]);
    clipPath = `polygon(0 0, ${p}% 0, ${Math.max(0, p - 40)}% 100%, 0 100%)`;
  } else if (transitionIn === "highlighter-wipe") {
    const p = interpolate(progress, [0, 1], [0, 145]);
    clipPath = `polygon(0 0, ${p}% 0, ${Math.max(0, p - 35)}% 100%, 0 100%)`;
  }

  // Smooth continuous cinema camera motion OR focused Inspect Zoom!
  if (inspectZoom) {
    origin = `${inspectZoom.focusX ?? "50%"} ${inspectZoom.focusY ?? "58%"}`;
    const zIn =
      frame >= inspectZoom.startFrame
        ? spring({
            frame: frame - inspectZoom.startFrame,
            fps,
            config: { damping: 18, stiffness: 95, mass: 0.9 },
          })
        : 0;
    const zOut =
      frame >= inspectZoom.endFrame
        ? spring({
            frame: frame - inspectZoom.endFrame,
            fps,
            config: { damping: 18, stiffness: 100, mass: 0.9 },
          })
        : 0;
    const zoomAmt = Math.max(0, zIn - zOut);
    const camScale = 1 + zoomAmt * (inspectZoom.scale - 1);
    transforms.push(`scale(${camScale.toFixed(4)})`);
  } else {
    const tNorm = Math.min(1, frame / Math.max(1, durationInFrames));
    if (cameraMotion === "zoom-in") {
      transforms.push(`scale(${interpolate(tNorm, [0, 1], [1.0, 1.06]).toFixed(4)})`);
    } else if (cameraMotion === "zoom-out") {
      transforms.push(`scale(${interpolate(tNorm, [0, 1], [1.07, 1.0]).toFixed(4)})`);
    } else if (cameraMotion === "breathe") {
      transforms.push(`scale(${(1.02 + Math.sin(frame * 0.05) * 0.02).toFixed(4)})`);
    }
  }

  if (typeof shakeAtFrame === "number" && frame >= shakeAtFrame && frame < shakeAtFrame + 14) {
    const dt = frame - shakeAtFrame;
    const decay = Math.max(0, 1 - dt / 14);
    transforms.push(
      `translate(${(Math.sin(dt * 2.5) * 13 * decay).toFixed(1)}px, ${(Math.cos(dt * 3.0) * 9 * decay).toFixed(1)}px)`
    );
  }

  // Bold diagonal highlighter bar leading the wipe edge!
  const showHighlighterBar = transitionIn === "highlighter-wipe" && frame < 18;
  const barX = interpolate(progress, [0, 1], [-220, 1280]);

  return (
    <AbsoluteFill>
      <AbsoluteFill
        style={{
          transform: transforms.length > 0 ? transforms.join(" ") : "none",
          transformOrigin: origin,
          clipPath,
        }}
      >
        {children}
      </AbsoluteFill>
      {showHighlighterBar ? (
        <div
          style={{
            position: "absolute",
            top: -120,
            left: barX,
            width: 150,
            height: 2200,
            backgroundColor: highlighterColor,
            borderLeft: `8px solid ${COLORS.ink}`,
            borderRight: `8px solid ${COLORS.ink}`,
            transform: "rotate(12deg)",
            pointerEvents: "none",
          }}
        />
      ) : null}
    </AbsoluteFill>
  );
};
