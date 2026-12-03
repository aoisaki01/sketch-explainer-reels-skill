import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { TransitionKind } from "../types";

export type CameraMotionKind = "none" | "zoom-in" | "zoom-out" | "breathe";

interface SceneWrapperProps {
  transitionIn?: TransitionKind;
  cameraMotion?: CameraMotionKind;
  shakeAtFrame?: number;
  children: React.ReactNode;
}

export const SceneWrapper: React.FC<SceneWrapperProps> = ({
  transitionIn = "cut",
  cameraMotion = "zoom-in",
  shakeAtFrame,
  children,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const progress = spring({
    frame,
    fps,
    config: { damping: 20, stiffness: 210, mass: 0.75 },
  });

  const transforms: string[] = [];
  let clipPath: string | undefined;

  if (transitionIn === "slide-left") {
    const x = interpolate(progress, [0, 1], [1080, 0]);
    transforms.push(`translateX(${x}px)`);
  } else if (transitionIn === "slide-up") {
    const y = interpolate(progress, [0, 1], [680, 0]);
    transforms.push(`translateY(${y}px)`);
  } else if (transitionIn === "zoom") {
    const s = interpolate(progress, [0, 1], [0.86, 1]);
    transforms.push(`scale(${s})`);
  } else if (transitionIn === "diagonal-wipe") {
    const p = interpolate(progress, [0, 1], [0, 140]);
    clipPath = `polygon(0 0, ${p}% 0, ${Math.max(0, p - 40)}% 100%, 0 100%)`;
  }

  // Smooth continuous cinema camera zoom-in / zoom-out / breathe
  const tNorm = Math.min(1, frame / Math.max(1, durationInFrames));
  if (cameraMotion === "zoom-in") {
    const camScale = interpolate(tNorm, [0, 1], [1.0, 1.065]);
    transforms.push(`scale(${camScale.toFixed(4)})`);
  } else if (cameraMotion === "zoom-out") {
    const camScale = interpolate(tNorm, [0, 1], [1.07, 1.0]);
    transforms.push(`scale(${camScale.toFixed(4)})`);
  } else if (cameraMotion === "breathe") {
    const camScale = 1.02 + Math.sin(frame * 0.05) * 0.025;
    transforms.push(`scale(${camScale.toFixed(4)})`);
  }

  // Tactile impact camera shake (e.g. when red stamp slams down!)
  if (typeof shakeAtFrame === "number" && frame >= shakeAtFrame && frame < shakeAtFrame + 14) {
    const dt = frame - shakeAtFrame;
    const decay = Math.max(0, 1 - dt / 14);
    const sx = Math.sin(dt * 2.4) * 12 * decay;
    const sy = Math.cos(dt * 2.9) * 8 * decay;
    transforms.push(`translate(${sx.toFixed(1)}px, ${sy.toFixed(1)}px)`);
  }

  return (
    <AbsoluteFill
      style={{
        transform: transforms.length > 0 ? transforms.join(" ") : "none",
        transformOrigin: "50% 56%",
        clipPath,
      }}
    >
      {children}
    </AbsoluteFill>
  );
};
