import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, FONTS } from "../theme";

/** 1. Squash & Stretch drop-in wrapper (Disney 2D principle!) */
export const SquashLand: React.FC<{
  startFrame: number;
  dropDistance?: number;
  children: React.ReactNode;
}> = ({ startFrame, dropDistance = 240, children }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  if (frame < startFrame) return null;
  const dt = frame - startFrame;
  const fall = spring({
    frame: dt,
    fps,
    config: { damping: 14, stiffness: 220, mass: 0.7 },
  });
  const y = interpolate(fall, [0, 1], [-dropDistance, 0]);

  // Squash briefly right around impact (dt ~ 5..14), then settle to 1,1
  const impact = Math.exp(-Math.pow((dt - 7) / 3.5, 2));
  const scaleX = 1 + impact * 0.14;
  const scaleY = 1 - impact * 0.12;

  return (
    <div
      style={{
        transform: `translateY(${y.toFixed(1)}px) scale(${scaleX.toFixed(3)}, ${scaleY.toFixed(3)})`,
        transformOrigin: "50% 100%",
      }}
    >
      {children}
    </div>
  );
};

/** 2. 2D Hand-Drawn Dust Puffs emitting left/right when an object lands on the shelf */
export const DustPuffs: React.FC<{
  triggerFrame: number;
  x: number;
  y: number;
  spread?: number;
}> = ({ triggerFrame, x, y, spread = 240 }) => {
  const frame = useCurrentFrame();
  if (frame < triggerFrame || frame > triggerFrame + 16) return null;
  const p = (frame - triggerFrame) / 16;
  const r = interpolate(p, [0, 0.35, 1], [6, 22, 0]);
  const dx = interpolate(p, [0, 1], [0, 72]);
  const dy = interpolate(p, [0, 1], [0, -28]);

  return (
    <svg
      width={1080}
      height={1920}
      viewBox="0 0 1080 1920"
      style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 10 }}
    >
      <g filter="url(#sketch-wobble)">
        {/* Left puffs */}
        <circle cx={x - spread - dx} cy={y + dy} r={r} fill={COLORS.paperCard} stroke={COLORS.ink} strokeWidth={5} />
        <circle cx={x - spread - dx * 0.6} cy={y + dy * 1.4 - 10} r={r * 0.7} fill={COLORS.white} stroke={COLORS.ink} strokeWidth={4} />
        {/* Right puffs */}
        <circle cx={x + spread + dx} cy={y + dy} r={r} fill={COLORS.paperCard} stroke={COLORS.ink} strokeWidth={5} />
        <circle cx={x + spread + dx * 0.6} cy={y + dy * 1.4 - 10} r={r * 0.7} fill={COLORS.white} stroke={COLORS.ink} strokeWidth={4} />
      </g>
    </svg>
  );
};

/** 3. Comic Impact Sparkles & Radiating Speed Lines */
export const ComicImpactBurst: React.FC<{
  triggerFrame: number;
  cx: number;
  cy: number;
  radius?: number;
  color?: string;
}> = ({ triggerFrame, cx, cy, radius = 190, color = COLORS.yellow }) => {
  const frame = useCurrentFrame();
  if (frame < triggerFrame || frame > triggerFrame + 18) return null;
  const p = (frame - triggerFrame) / 18;
  const rInner = radius + p * 60;
  const rOuter = radius + 46 + p * 95;
  const strokeW = interpolate(p, [0, 0.3, 1], [10, 9, 0]);
  const angles = [0, 36, 72, 108, 144, 180, 216, 252, 288, 324];

  return (
    <svg
      width={1080}
      height={1920}
      viewBox="0 0 1080 1920"
      style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 10 }}
    >
      <g filter="url(#sketch-wobble)">
        {angles.map((deg, idx) => {
          const rad = (deg * Math.PI) / 180;
          return (
            <line
              key={deg}
              x1={cx + Math.cos(rad) * rInner}
              y1={cy + Math.sin(rad) * rInner}
              x2={cx + Math.cos(rad) * rOuter}
              y2={cy + Math.sin(rad) * rOuter}
              stroke={idx % 2 === 0 ? color : COLORS.red}
              strokeWidth={strokeW}
              strokeLinecap="round"
            />
          );
        })}
      </g>
    </svg>
  );
};

/** 4. Self-Drawing Hand-Drawn Callout Arrow (Live Sketch Draw-On!) */
export const SketchDrawArrow: React.FC<{
  startFrame: number;
  d: string;
  tipX: number;
  tipY: number;
  tipAngleDeg: number;
  color?: string;
}> = ({ startFrame, d, tipX, tipY, tipAngleDeg, color = COLORS.red }) => {
  const frame = useCurrentFrame();
  if (frame < startFrame) return null;
  const p = Math.min(1, (frame - startFrame) / 14);
  const pathLen = 420;
  const dashOff = pathLen * (1 - p);

  return (
    <svg
      width={1080}
      height={1920}
      viewBox="0 0 1080 1920"
      style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 10 }}
    >
      <g filter="url(#sketch-wobble)">
        <path
          d={d}
          fill="none"
          stroke={color}
          strokeWidth={10}
          strokeLinecap="round"
          strokeDasharray={pathLen}
          strokeDashoffset={dashOff}
        />
        {p > 0.85 ? (
          <g transform={`translate(${tipX} ${tipY}) rotate(${tipAngleDeg})`}>
            <path
              d="M -22 -16 L 4 0 L -22 16"
              fill="none"
              stroke={color}
              strokeWidth={10}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
        ) : null}
      </g>
    </svg>
  );
};

/** 5. Live Rolling Number Counter Badge */
export const RollingCounter: React.FC<{
  startFrame: number;
  durationFrames?: number;
  from: number;
  to: number;
  suffix?: string;
  bgColor?: string;
  textColor?: string;
}> = ({
  startFrame,
  durationFrames = 22,
  from,
  to,
  suffix = "",
  bgColor = COLORS.yellow,
  textColor = COLORS.ink,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < startFrame) return null;

  const dt = frame - startFrame;
  const pop = spring({ frame: dt, fps, config: { damping: 14, stiffness: 220 } });
  const t = Math.min(1, dt / durationFrames);
  const eased = 1 - Math.pow(1 - t, 3);
  const val = Math.round(from + (to - from) * eased);

  return (
    <div
      style={{
        display: "inline-block",
        backgroundColor: bgColor,
        color: textColor,
        fontFamily: FONTS.caption,
        fontSize: 44,
        fontWeight: 800,
        padding: "10px 28px",
        borderRadius: 18,
        border: `6px solid ${COLORS.ink}`,
        boxShadow: `8px 8px 0 ${COLORS.ink}`,
        transform: `scale(${pop.toFixed(3)})`,
      }}
    >
      {val.toLocaleString("id-ID")}
      {suffix}
    </div>
  );
};
