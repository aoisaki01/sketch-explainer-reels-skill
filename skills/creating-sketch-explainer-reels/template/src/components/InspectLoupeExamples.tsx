import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, FONTS } from "../theme";

/**
 * SIGNATURE v3.0 COMPONENT:
 * Normal Closed Water Pump with Live X-Ray "Inspect Loupe" Magnifying Cutaway!
 * Outside the lens = solid blue pump casing.
 * Inside the lens (SVG clipPath) = live spinning golden/blue centrifugal impeller,
 * swirling vortex streamlines, and rising vacuum suction arrows!
 */
export const SketchPumpWithInspectLoupe: React.FC<{
  inspectStartFrame: number;
  width?: number;
  height?: number;
}> = ({ inspectStartFrame, width = 760, height = 540 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const loupeIn =
    frame >= inspectStartFrame
      ? spring({
          frame: frame - inspectStartFrame,
          fps,
          config: { damping: 15, stiffness: 130, mass: 0.85 },
        })
      : 0;

  // Loupe glides from off-right into exact center of pump volute (cx=465, cy=300)
  const lensX = interpolate(loupeIn, [0, 1], [760, 465]);
  const lensY = interpolate(loupeIn, [0, 1], [110, 295]);
  const lensR = interpolate(loupeIn, [0, 1], [0, 134]);

  const impRot = (frame * 16) % 360;
  const jetOff = -frame * 6;
  const vortexOff = -frame * 7;
  const pullOff = frame * 5.5;

  return (
    <svg width={width} height={height} viewBox="0 0 760 540">
      <defs>
        <clipPath id="pump-inspect-lens-clip">
          <circle cx={lensX} cy={lensY} r={Math.max(0.1, lensR)} />
        </clipPath>
      </defs>

      {/* LAYER 1: NORMAL CLOSED EXTERIOR WATER PUMP */}
      <g filter="url(#sketch-wobble)">
        {/* Suction Pipe going down */}
        <rect x="444" y="370" width="42" height="128" rx={8} fill={COLORS.metalLight} stroke={COLORS.ink} strokeWidth={8} />
        {/* Mounting Base */}
        <rect x="120" y="388" width="420" height="32" rx={10} fill={COLORS.metalMid} stroke={COLORS.ink} strokeWidth={8} />
        {/* Solid Electric Motor Body (left) */}
        <rect x="138" y="218" width="236" height="168" rx={28} fill={COLORS.blue} stroke={COLORS.ink} strokeWidth={10} />
        <line x1="176" y1="258" x2="328" y2="258" stroke={COLORS.ink} strokeWidth={7} strokeLinecap="round" />
        <line x1="176" y1="298" x2="328" y2="298" stroke={COLORS.ink} strokeWidth={7} strokeLinecap="round" />
        <line x1="176" y1="338" x2="328" y2="338" stroke={COLORS.ink} strokeWidth={7} strokeLinecap="round" />

        {/* Closed Solid Exterior Pump Volute (right) */}
        <circle cx="465" cy="295" r="96" fill="#2348c7" stroke={COLORS.ink} strokeWidth={10} />
        <circle cx="465" cy="295" r="64" fill={COLORS.blue} stroke={COLORS.ink} strokeWidth={6} />
        {/* Exterior bolts */}
        {[0, 60, 120, 180, 240, 300].map((d) => {
          const rad = (d * Math.PI) / 180;
          return (
            <circle
              key={d}
              cx={465 + Math.cos(rad) * 78}
              cy={295 + Math.sin(rad) * 78}
              r="7"
              fill={COLORS.paperCard}
              stroke={COLORS.ink}
              strokeWidth={4}
            />
          );
        })}

        {/* Outlet Pipe + Gushing Blue Water Stream */}
        <rect x="440" y="138" width="50" height="64" rx={8} fill={COLORS.metalLight} stroke={COLORS.ink} strokeWidth={8} />
        <path
          d="M 465 134 Q 470 68 574 68 Q 662 68 686 168"
          fill="none"
          stroke={COLORS.blue}
          strokeWidth={20}
          strokeLinecap="round"
          strokeDasharray="32 18"
          strokeDashoffset={jetOff}
        />
      </g>

      {/* LAYER 2: LIVE X-RAY INTERNAL CUTAWAY (CLIPPED STRICTLY INSIDE MAGNIFYING LENS!) */}
      {loupeIn > 0.02 ? (
        <g clipPath="url(#pump-inspect-lens-clip)">
          {/* Bright X-Ray Blueprint Chamber Backdrop */}
          <rect x="0" y="0" width="760" height="540" fill="#e8f5ff" />
          {/* Internal Suction Pipe with Live Rising Water Flow */}
          <rect x="440" y="365" width="50" height="140" fill={COLORS.skyLight} stroke={COLORS.ink} strokeWidth={8} />
          <path
            d="M 465 490 L 465 340"
            fill="none"
            stroke={COLORS.blue}
            strokeWidth={12}
            strokeLinecap="round"
            strokeDasharray="18 12"
            strokeDashoffset={pullOff}
          />
          {/* Cutaway Volute Cavity */}
          <circle cx="465" cy="295" r="108" fill={COLORS.paperCard} stroke={COLORS.ink} strokeWidth={9} />
          <circle cx="465" cy="295" r="94" fill={COLORS.skyLight} stroke={COLORS.blue} strokeWidth={5} />

          {/* Swirling Centrifugal Water Vortex Ring */}
          <circle
            cx="465"
            cy="295"
            r="74"
            fill="none"
            stroke={COLORS.blue}
            strokeWidth={10}
            strokeDasharray="28 18"
            strokeDashoffset={vortexOff}
            strokeLinecap="round"
          />

          {/* Live Spinning 6-Blade Golden Centrifugal Impeller! */}
          <g transform={`translate(465 295) rotate(${impRot})`}>
            {[0, 60, 120, 180, 240, 300].map((d) => (
              <path
                key={d}
                d="M 0 0 Q 28 -36 4 -72"
                fill="none"
                stroke={COLORS.orange}
                strokeWidth={13}
                strokeLinecap="round"
                transform={`rotate(${d})`}
              />
            ))}
            <circle cx="0" cy="0" r="22" fill={COLORS.yellow} stroke={COLORS.ink} strokeWidth={7} />
            <circle cx="0" cy="0" r="8" fill={COLORS.ink} />
          </g>

          {/* Upward Vacuum Pressure Arrow */}
          <path
            d="M 465 204 L 465 144 M 447 162 L 465 142 L 483 162"
            fill="none"
            stroke={COLORS.green}
            strokeWidth={9}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      ) : null}

      {/* LAYER 3: HAND-DRAWN MAGNIFYING LOUPE RING & HANDLE */}
      {loupeIn > 0.02 ? (
        <g filter="url(#sketch-wobble)">
          {/* Handle */}
          <line
            x1={lensX + lensR * 0.72}
            y1={lensY + lensR * 0.72}
            x2={lensX + lensR * 1.48}
            y2={lensY + lensR * 1.48}
            stroke={COLORS.ink}
            strokeWidth={28}
            strokeLinecap="round"
          />
          <line
            x1={lensX + lensR * 0.72}
            y1={lensY + lensR * 0.72}
            x2={lensX + lensR * 1.48}
            y2={lensY + lensR * 1.48}
            stroke={COLORS.shelfWood}
            strokeWidth={14}
            strokeLinecap="round"
          />
          {/* Outer Rim */}
          <circle
            cx={lensX}
            cy={lensY}
            r={lensR}
            fill="none"
            stroke={COLORS.ink}
            strokeWidth={16}
          />
          <circle
            cx={lensX}
            cy={lensY}
            r={lensR - 6}
            fill="none"
            stroke={COLORS.yellow}
            strokeWidth={6}
          />
          {/* Crisp Glass Glint */}
          <path
            d={`M ${lensX - lensR * 0.62} ${lensY - lensR * 0.42} A ${lensR * 0.74} ${lensR * 0.74} 0 0 1 ${lensX - lensR * 0.16} ${lensY - lensR * 0.72}`}
            fill="none"
            stroke={COLORS.white}
            strokeWidth={9}
            strokeLinecap="round"
          />
        </g>
      ) : null}
    </svg>
  );
};

/**
 * Second X-Ray Inspect Demo: Cozy House with Swinging Hanging Lamp + Roof Foil Inspect Loupe!
 */
export const SketchHouseWithInspectLoupe: React.FC<{
  inspectStartFrame: number;
  width?: number;
  height?: number;
}> = ({ inspectStartFrame, width = 760, height = 520 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const loupeIn =
    frame >= inspectStartFrame
      ? spring({
          frame: frame - inspectStartFrame,
          fps,
          config: { damping: 15, stiffness: 130, mass: 0.85 },
        })
      : 0;

  const lensX = interpolate(loupeIn, [0, 1], [100, 380]);
  const lensY = interpolate(loupeIn, [0, 1], [100, 210]);
  const lensR = interpolate(loupeIn, [0, 1], [0, 132]);

  const lampSwing = Math.sin(frame * 0.14) * 14;
  const sunRot = (frame * 1.8) % 360;
  const windOff = -frame * 5.5;
  const bounceY = Math.sin(frame * 0.22) * 7;

  return (
    <svg width={width} height={height} viewBox="0 0 760 520">
      <defs>
        <clipPath id="house-inspect-lens-clip">
          <circle cx={lensX} cy={lensY} r={Math.max(0.1, lensR)} />
        </clipPath>
      </defs>

      {/* LAYER 1: EXTERIOR COZY HOUSE WITH SWINGING LAMP */}
      <g filter="url(#sketch-wobble)">
        <g transform={`translate(620 92) rotate(${sunRot})`}>
          <circle cx="0" cy="0" r="32" fill={COLORS.yellow} stroke={COLORS.ink} strokeWidth={7} />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((d) => (
            <line key={d} x1="0" y1="-40" x2="0" y2="-54" stroke={COLORS.orange} strokeWidth={6} strokeLinecap="round" transform={`rotate(${d})`} />
          ))}
        </g>
        {/* Exterior Roof */}
        <polygon points="124,230 380,82 636,230" fill={COLORS.orange} stroke={COLORS.ink} strokeWidth={10} strokeLinejoin="round" />
        {/* Exterior Walls */}
        <rect x="176" y="230" width="408" height="240" rx={14} fill={COLORS.paperCard} stroke={COLORS.ink} strokeWidth={10} />
        {/* Large Living Window with Live Swinging Hanging Lamp! */}
        <rect x="218" y="274" width="166" height="122" rx={14} fill="#fff3c4" stroke={COLORS.ink} strokeWidth={8} />
        <g transform={`translate(301 274) rotate(${lampSwing})`}>
          <line x1="0" y1="0" x2="0" y2="48" stroke={COLORS.ink} strokeWidth={6} />
          <path d="M -22 48 L 22 48 L 14 66 L -14 66 Z" fill={COLORS.ink} />
          <circle cx="0" cy="76" r="13" fill={COLORS.yellow} stroke={COLORS.ink} strokeWidth={5} />
        </g>
        {/* Door */}
        <rect x="434" y="294" width="106" height="176" rx={12} fill={COLORS.skyLight} stroke={COLORS.ink} strokeWidth={8} />
        <circle cx="516" cy="382" r="8" fill={COLORS.ink} />
      </g>

      {/* LAYER 2: X-RAY ROOF INSULATION + CROSS-VENTILATION INSIDE LOUPE */}
      {loupeIn > 0.02 ? (
        <g clipPath="url(#house-inspect-lens-clip)">
          <rect x="0" y="0" width="760" height="520" fill="#e6f6ff" />
          {/* Cutaway Attic & Foil */}
          <polygon points="124,230 380,82 636,230" fill="#ffe7a3" stroke={COLORS.ink} strokeWidth={10} strokeLinejoin="round" />
          {/* Shimmering Silver Aluminium Foil Barrier */}
          <polyline
            points="146,230 380,98 614,230"
            fill="none"
            stroke="#c5d6ea"
            strokeWidth={18}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <polyline
            points="146,230 380,98 614,230"
            fill="none"
            stroke={COLORS.ink}
            strokeWidth={5}
            strokeDasharray="16 10"
          />
          {/* Bouncing Heat Rays Reflected Upward! */}
          <g transform={`translate(0 ${-bounceY})`}>
            <path d="M 310 116 L 348 152 L 380 110" fill="none" stroke={COLORS.red} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
            <path d="M 390 110 L 422 152 L 458 116" fill="none" stroke={COLORS.orange} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
          </g>
          {/* Flowing Cool Breeze underneath ceiling */}
          <path
            d="M 220 272 C 300 248 390 296 540 264"
            fill="none"
            stroke={COLORS.blue}
            strokeWidth={12}
            strokeLinecap="round"
            strokeDasharray="24 14"
            strokeDashoffset={windOff}
          />
          {/* Label inside X-ray */}
          <rect x="304" y="182" width="152" height="40" rx={10} fill={COLORS.yellow} stroke={COLORS.ink} strokeWidth={5} />
          <text x="380" y="210" textAnchor="middle" fontFamily={FONTS.sketch} fontSize="26" fontWeight="700" fill={COLORS.ink}>
            FOIL PANTUL!
          </text>
        </g>
      ) : null}

      {/* LAYER 3: MAGNIFYING LOUPE RIM */}
      {loupeIn > 0.02 ? (
        <g filter="url(#sketch-wobble)">
          <line
            x1={lensX - lensR * 0.72}
            y1={lensY + lensR * 0.72}
            x2={lensX - lensR * 1.45}
            y2={lensY + lensR * 1.45}
            stroke={COLORS.ink}
            strokeWidth={28}
            strokeLinecap="round"
          />
          <line
            x1={lensX - lensR * 0.72}
            y1={lensY + lensR * 0.72}
            x2={lensX - lensR * 1.45}
            y2={lensY + lensR * 1.45}
            stroke={COLORS.shelfWood}
            strokeWidth={14}
            strokeLinecap="round"
          />
          <circle cx={lensX} cy={lensY} r={lensR} fill="none" stroke={COLORS.ink} strokeWidth={16} />
          <circle cx={lensX} cy={lensY} r={lensR - 6} fill="none" stroke={COLORS.yellow} strokeWidth={6} />
          <path
            d={`M ${lensX - lensR * 0.62} ${lensY - lensR * 0.42} A ${lensR * 0.74} ${lensR * 0.74} 0 0 1 ${lensX - lensR * 0.16} ${lensY - lensR * 0.72}`}
            fill="none"
            stroke={COLORS.white}
            strokeWidth={9}
            strokeLinecap="round"
          />
        </g>
      ) : null}
    </svg>
  );
};

/** Dry Roaring Pump for Scene 2 Impact Demo */
export const SketchDryPumpShake: React.FC<{ width?: number; height?: number }> = ({
  width = 520,
  height = 380,
}) => {
  const frame = useCurrentFrame();
  const sx = Math.sin(frame * 1.2) * 5;
  const sy = Math.cos(frame * 1.4) * 3;
  const waveS = 0.9 + Math.sin(frame * 0.35) * 0.14;

  return (
    <svg width={width} height={height} viewBox="0 0 520 380">
      <g filter="url(#sketch-wobble)">
        <g transform={`translate(${sx} ${sy})`}>
          <rect x="74" y="294" width="330" height="30" rx={10} fill={COLORS.metalMid} stroke={COLORS.ink} strokeWidth={8} />
          <rect x="88" y="166" width="184" height="126" rx={24} fill={COLORS.red} stroke={COLORS.ink} strokeWidth={9} />
          <circle cx="328" cy="228" r="70" fill={COLORS.paperCard} stroke={COLORS.ink} strokeWidth={9} />
          <text x="328" y="240" textAnchor="middle" fontFamily={FONTS.sketch} fontSize="34" fontWeight="700" fill={COLORS.red}>
            KOSONG!
          </text>
        </g>
        <g transform={`translate(180 96) scale(${waveS})`}>
          <path d="M -68 12 Q 0 -30 68 12" fill="none" stroke={COLORS.red} strokeWidth={10} strokeLinecap="round" />
          <path d="M -42 32 Q 0 4 42 32" fill="none" stroke={COLORS.orange} strokeWidth={8} strokeLinecap="round" />
        </g>
      </g>
    </svg>
  );
};
