import React from "react";
import { useCurrentFrame } from "remotion";
import { COLORS, FONTS } from "../theme";
import { PumpItemKind } from "../types";

interface PumpArtProps {
  width?: number;
  height?: number;
  accentColor?: string;
}

/** 1. Healthy Water Pump with Spinning Impeller + Strong Gushing Water Stream! */
export const SketchFlowingPump: React.FC<PumpArtProps> = ({
  width = 360,
  height = 270,
}) => {
  const frame = useCurrentFrame();
  const impRot = (frame * 12) % 360;
  const jetOff = -frame * 5.5;

  return (
    <svg width={width} height={height} viewBox="0 0 360 270">
      <g filter="url(#sketch-wobble)">
        {/* Base plate */}
        <rect x="44" y="210" width="232" height="22" rx={8} fill={COLORS.metalMid} stroke={COLORS.ink} strokeWidth={6} />
        {/* Electric Motor Cylinder (left) */}
        <rect x="52" y="122" width="128" height="86" rx={18} fill={COLORS.blue} stroke={COLORS.ink} strokeWidth={8} />
        <line x1="76" y1="142" x2="152" y2="142" stroke={COLORS.ink} strokeWidth={5} strokeLinecap="round" />
        <line x1="76" y1="164" x2="152" y2="164" stroke={COLORS.ink} strokeWidth={5} strokeLinecap="round" />
        <line x1="76" y1="186" x2="152" y2="186" stroke={COLORS.ink} strokeWidth={5} strokeLinecap="round" />

        {/* Pump Volute / Impeller Chamber (right) */}
        <circle cx="218" cy="164" r="48" fill={COLORS.skyLight} stroke={COLORS.ink} strokeWidth={8} />
        <g transform={`translate(218 164) rotate(${impRot})`}>
          {[0, 60, 120, 180, 240, 300].map((d) => (
            <line key={d} x1="0" y1="0" x2="0" y2="-30" stroke={COLORS.blue} strokeWidth={7} strokeLinecap="round" transform={`rotate(${d})`} />
          ))}
          <circle cx="0" cy="0" r="10" fill={COLORS.yellow} stroke={COLORS.ink} strokeWidth={4} />
        </g>

        {/* Outlet pipe shooting strong blue water jet! */}
        <rect x="204" y="84" width="28" height="36" rx={6} fill={COLORS.metalLight} stroke={COLORS.ink} strokeWidth={6} />
        <path
          d="M 218 82 Q 222 46 276 46 Q 318 46 332 96"
          fill="none"
          stroke={COLORS.blue}
          strokeWidth={14}
          strokeLinecap="round"
          strokeDasharray="24 14"
          strokeDashoffset={jetOff}
        />
      </g>
    </svg>
  );
};

/** 2. Dry Roaring Pump Shaking Violently + Empty Sad Drop! */
export const SketchDryRoaringPump: React.FC<PumpArtProps> = ({
  width = 360,
  height = 270,
}) => {
  const frame = useCurrentFrame();
  const shakeX = Math.sin(frame * 1.1) * 4;
  const shakeY = Math.cos(frame * 1.3) * 2.5;
  const waveScale = 0.9 + Math.sin(frame * 0.35) * 0.14;
  const dropY = (frame * 2.2) % 48;

  return (
    <svg width={width} height={height} viewBox="0 0 360 270">
      <g filter="url(#sketch-wobble)">
        <g transform={`translate(${shakeX} ${shakeY})`}>
          <rect x="44" y="210" width="224" height="22" rx={8} fill={COLORS.metalMid} stroke={COLORS.ink} strokeWidth={6} />
          <rect x="52" y="122" width="128" height="86" rx={18} fill={COLORS.red} stroke={COLORS.ink} strokeWidth={8} />
          <circle cx="218" cy="164" r="48" fill={COLORS.paperCard} stroke={COLORS.ink} strokeWidth={8} />
          {/* Empty air chamber */}
          <text x="218" y="173" textAnchor="middle" fontFamily={FONTS.sketch} fontSize="26" fontWeight="700" fill={COLORS.red}>
            KOSONG!
          </text>
          {/* Outlet pipe */}
          <path d="M 218 116 L 218 82 L 296 82" fill="none" stroke={COLORS.ink} strokeWidth={24} strokeLinecap="round" strokeLinejoin="round" />
          <path d="M 218 116 L 218 82 L 296 82" fill="none" stroke={COLORS.metalLight} strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" />
        </g>

        {/* Loud Red Sound Shock Arcs ("NGEEEENG!") */}
        <g transform={`translate(116 74) scale(${waveScale})`}>
          <path d="M -46 8 Q 0 -22 46 8" fill="none" stroke={COLORS.red} strokeWidth={7} strokeLinecap="round" />
          <path d="M -30 22 Q 0 2 30 22" fill="none" stroke={COLORS.orange} strokeWidth={6} strokeLinecap="round" />
        </g>

        {/* Sad single falling water drop from dry spout */}
        <path
          d={`M 304 ${98 + dropY} Q 314 ${114 + dropY} 304 ${122 + dropY} Q 294 ${114 + dropY} 304 ${98 + dropY} Z`}
          fill={COLORS.skyLight}
          stroke={COLORS.ink}
          strokeWidth={4}
        />
      </g>
    </svg>
  );
};

/** 3. Priming Water Pump with Tilted Gayung/Dipper Pouring Water Into Top Cap! */
export const SketchPrimingDipper: React.FC<PumpArtProps> = ({
  width = 360,
  height = 270,
}) => {
  const frame = useCurrentFrame();
  const tilt = -26 + Math.sin(frame * 0.14) * 5;
  const pourOff = -frame * 5;

  return (
    <svg width={width} height={height} viewBox="0 0 360 270">
      <g filter="url(#sketch-wobble)">
        {/* Tilted Yellow Gayung (Dipper) top-left */}
        <g transform={`translate(128 62) rotate(${tilt})`}>
          <path d="M -40 -26 L 34 -26 L 26 30 L -32 30 Z" fill={COLORS.yellow} stroke={COLORS.ink} strokeWidth={7} strokeLinejoin="round" />
          <rect x="-78" y="-18" width="42" height="14" rx={6} fill={COLORS.orange} stroke={COLORS.ink} strokeWidth={5} />
        </g>

        {/* Continuous Pouring Blue Water Stream into Pump Priming Cap! */}
        <path
          d="M 164 68 Q 204 72 212 134"
          fill="none"
          stroke={COLORS.blue}
          strokeWidth={12}
          strokeLinecap="round"
          strokeDasharray="20 12"
          strokeDashoffset={pourOff}
        />

        {/* Pump below filling with blue water */}
        <rect x="54" y="148" width="118" height="80" rx={16} fill={COLORS.blue} stroke={COLORS.ink} strokeWidth={8} />
        <circle cx="212" cy="186" r="46" fill={COLORS.skyLight} stroke={COLORS.ink} strokeWidth={8} />
        {/* Open top priming funnel/plug */}
        <rect x="198" y="124" width="28" height="22" rx={5} fill={COLORS.orange} stroke={COLORS.ink} strokeWidth={5} />
        {/* Air bubbles escaping */}
        <circle cx="250" cy="128" r="8" fill={COLORS.white} stroke={COLORS.ink} strokeWidth={4} />
        <circle cx="272" cy="108" r="10" fill={COLORS.white} stroke={COLORS.ink} strokeWidth={4} />
      </g>
    </svg>
  );
};

/** 4. Spinning Impeller in Empty Air (Zero Suction!) */
export const SketchImpellerAir: React.FC<PumpArtProps> = ({
  width = 210,
  height = 165,
}) => {
  const frame = useCurrentFrame();
  const rot = (frame * 15) % 360;

  return (
    <svg width={width} height={height} viewBox="0 0 220 180">
      <g filter="url(#sketch-wobble)">
        <circle cx="110" cy="90" r="64" fill={COLORS.white} stroke={COLORS.ink} strokeWidth={8} />
        <g transform={`translate(110 90) rotate(${rot})`}>
          {[0, 60, 120, 180, 240, 300].map((d) => (
            <path key={d} d="M 0 0 Q 16 -22 0 -44" fill="none" stroke={COLORS.metalMid} strokeWidth={8} strokeLinecap="round" transform={`rotate(${d})`} />
          ))}
          <circle cx="0" cy="0" r="12" fill={COLORS.red} stroke={COLORS.ink} strokeWidth={5} />
        </g>
      </g>
    </svg>
  );
};

/** 5. Spinning Impeller in Priming Water (Strong Centrifugal Vacuum!) */
export const SketchImpellerWater: React.FC<PumpArtProps> = ({
  width = 210,
  height = 165,
}) => {
  const frame = useCurrentFrame();
  const rot = (frame * 15) % 360;
  const pullOff = frame * 4.5;

  return (
    <svg width={width} height={height} viewBox="0 0 220 180">
      <g filter="url(#sketch-wobble)">
        <circle cx="110" cy="90" r="64" fill={COLORS.skyLight} stroke={COLORS.ink} strokeWidth={8} />
        <g transform={`translate(110 90) rotate(${rot})`}>
          {[0, 60, 120, 180, 240, 300].map((d) => (
            <path key={d} d="M 0 0 Q 18 -24 0 -46" fill="none" stroke={COLORS.blue} strokeWidth={9} strokeLinecap="round" transform={`rotate(${d})`} />
          ))}
          <circle cx="0" cy="0" r="13" fill={COLORS.yellow} stroke={COLORS.ink} strokeWidth={5} />
        </g>
        {/* Strong upward water suction arrow */}
        <path
          d="M 188 156 L 188 30"
          fill="none"
          stroke={COLORS.green}
          strokeWidth={9}
          strokeLinecap="round"
          strokeDasharray="16 10"
          strokeDashoffset={pullOff}
        />
        <path d="M 176 42 L 188 26 L 200 42" fill="none" stroke={COLORS.green} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </svg>
  );
};

/** 6. Outgoing Leaking Pipe ("PANCING TIAP HARI / KLEP BAWAH BOCOR!") */
export const SketchLeakingPipe: React.FC<{ label: string; sublabel: string }> = ({
  label,
  sublabel,
}) => {
  const frame = useCurrentFrame();
  const dropOff = -frame * 4.5;

  return (
    <svg width={460} height={304} viewBox="0 0 460 304">
      <g filter="url(#sketch-wobble)">
        {/* Vertical Pipe with water draining BACK DOWN! */}
        <rect x="196" y="28" width="68" height="122" rx={10} fill={COLORS.metalLight} stroke={COLORS.ink} strokeWidth={7} />
        <path
          d="M 230 38 L 230 146"
          fill="none"
          stroke={COLORS.blue}
          strokeWidth={12}
          strokeLinecap="round"
          strokeDasharray="16 12"
          strokeDashoffset={dropOff}
        />
        <path d="M 216 130 L 230 148 L 244 130" fill="none" stroke={COLORS.red} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" />

        <rect x="44" y="166" width="372" height="58" rx={14} fill={COLORS.paperCard} stroke={COLORS.ink} strokeWidth={7} />
        <text x="230" y="207" textAnchor="middle" fontFamily={FONTS.sketch} fontSize="36" fontWeight="700" fill={COLORS.ink}>
          {label}
        </text>
        <rect x="24" y="234" width="412" height="48" rx={12} fill={COLORS.red} stroke={COLORS.ink} strokeWidth={5} />
        <text x="230" y="266" textAnchor="middle" fontFamily={FONTS.sketch} fontSize="24" fontWeight="700" fill={COLORS.white}>
          {sublabel}
        </text>
      </g>
    </svg>
  );
};

/** 7. Incoming LIVE One-Way Tusen Klep (Foot Valve) Chip Locking Water Tight! */
export const SketchFootValveChip: React.FC<{
  label: string;
  sublabel: string;
  color: string;
  pulse: number;
}> = ({ label, sublabel, color, pulse }) => {
  const frame = useCurrentFrame();
  const rayLen = 22 + pulse * 14;
  const angles = [0, 45, 90, 135, 180, 225, 270, 315];
  const flapAngle = Math.sin(frame * 0.14) > 0.35 ? -22 : 0; // Opens briefly on suction, snaps tightly shut!

  return (
    <svg width={440} height={390} viewBox="0 0 440 390">
      <g filter="url(#sketch-wobble)">
        {angles.map((deg, idx) => {
          const rad = (deg * Math.PI) / 180;
          const r1 = 150;
          const r2 = 150 + rayLen;
          return (
            <line
              key={idx}
              x1={220 + Math.cos(rad) * r1}
              y1={174 + Math.sin(rad) * r1}
              x2={220 + Math.cos(rad) * r2}
              y2={174 + Math.sin(rad) * r2}
              stroke={idx % 2 === 0 ? COLORS.blue : COLORS.yellow}
              strokeWidth={9}
              strokeLinecap="round"
            />
          );
        })}

        <rect x="80" y="54" width="280" height="214" rx={36} fill={color} stroke={COLORS.ink} strokeWidth={9} />
        <rect x="102" y="74" width="236" height="174" rx={22} fill={COLORS.paperCard} stroke={COLORS.ink} strokeWidth={6} />

        {/* Vertical Suction Pipe filled with SOLID BLUE WATER above Foot Valve! */}
        <rect x="174" y="84" width="92" height="150" rx={10} fill={COLORS.white} stroke={COLORS.ink} strokeWidth={7} />
        <rect x="180" y="88" width="80" height="86" fill={COLORS.skyLight} />
        {/* Brass One-Way Tusen Klep Flapper Gate */}
        <g transform={`translate(184 176) rotate(${flapAngle})`}>
          <rect x="0" y="-8" width="72" height="16" rx={6} fill={COLORS.gold} stroke={COLORS.ink} strokeWidth={5} />
        </g>
        {/* Checkmark badge */}
        <circle cx="220" cy="126" r="20" fill={COLORS.green} stroke={COLORS.ink} strokeWidth={5} />
        <path d="M 210 126 L 217 133 L 231 119" fill="none" stroke={COLORS.white} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />

        <rect x="36" y="236" width="368" height="64" rx={16} fill={COLORS.yellow} stroke={COLORS.ink} strokeWidth={7} />
        <text x="220" y="280" textAnchor="middle" fontFamily={FONTS.sketch} fontSize="37" fontWeight="700" fill={COLORS.ink}>
          {label}
        </text>
        <rect x="24" y="312" width="392" height="46" rx={12} fill={COLORS.green} stroke={COLORS.ink} strokeWidth={5} />
        <text x="220" y="343" textAnchor="middle" fontFamily={FONTS.sketch} fontSize="24" fontWeight="700" fill={COLORS.white}>
          {sublabel}
        </text>
      </g>
    </svg>
  );
};

/** 8. LIVING 3-Step Well-to-Pump Mechanism Cutaway inside CurtainTeaser! */
export const SketchThreePumpMechanism: React.FC<{
  step1: boolean;
  step2: boolean;
  step3: boolean;
}> = ({ step1, step2, step3 }) => {
  const frame = useCurrentFrame();
  const impRot = step2 ? (frame * 14) % 360 : 0;
  const pullOff = frame * 5;

  return (
    <svg width={520} height={290} viewBox="0 0 520 290">
      <g filter="url(#sketch-wobble)">
        <rect x="34" y="20" width="452" height="250" rx={20} fill={COLORS.paperCard} stroke={COLORS.ink} strokeWidth={8} />

        {/* Underground Well Water Pool at bottom */}
        <rect x="64" y="214" width="392" height="40" rx={10} fill={COLORS.blue} stroke={COLORS.ink} strokeWidth={6} />

        {/* Vertical Suction Pipe from Well to Pump */}
        <rect x="196" y="106" width="38" height="122" rx={6} fill={step2 ? COLORS.skyLight : COLORS.white} stroke={COLORS.ink} strokeWidth={6} />

        {/* Pump Casing top */}
        <circle cx="215" cy="96" r="42" fill={step1 ? COLORS.skyLight : COLORS.white} stroke={COLORS.ink} strokeWidth={7} />

        {/* Step 1: Priming Water Filling Chamber */}
        {step1 ? (
          <g>
            <rect x="60" y="42" width="118" height="36" rx={10} fill={COLORS.yellow} stroke={COLORS.ink} strokeWidth={4} />
            <text x="119" y="67" textAnchor="middle" fontFamily={FONTS.sketch} fontSize="21" fontWeight="700" fill={COLORS.ink}>
              1. PANCING
            </text>
          </g>
        ) : null}

        {/* Step 2: Spinning Impeller Pulling Water Up! */}
        {step2 ? (
          <g>
            <g transform={`translate(215 96) rotate(${impRot})`}>
              {[0, 60, 120, 180, 240, 300].map((d) => (
                <line key={d} x1="0" y1="0" x2="0" y2="-26" stroke={COLORS.blue} strokeWidth={6} strokeLinecap="round" transform={`rotate(${d})`} />
              ))}
              <circle cx="0" cy="0" r="8" fill={COLORS.yellow} stroke={COLORS.ink} strokeWidth={4} />
            </g>
            <path
              d="M 215 210 L 215 142"
              fill="none"
              stroke={COLORS.blue}
              strokeWidth={8}
              strokeLinecap="round"
              strokeDasharray="14 10"
              strokeDashoffset={pullOff}
            />
            <rect x="278" y="48" width="144" height="36" rx={10} fill={COLORS.blue} stroke={COLORS.ink} strokeWidth={4} />
            <text x="350" y="73" textAnchor="middle" fontFamily={FONTS.sketch} fontSize="21" fontWeight="700" fill={COLORS.white}>
              2. VAKUM NAIK
            </text>
          </g>
        ) : null}

        {/* Step 3: Brass Tusen Klep Foot Valve at Bottom Locking Pipe! */}
        {step3 ? (
          <g>
            <rect x="188" y="198" width="54" height="24" rx={6} fill={COLORS.gold} stroke={COLORS.ink} strokeWidth={5} />
            <rect x="278" y="164" width="154" height="36" rx={10} fill={COLORS.bannerGreen} stroke={COLORS.ink} strokeWidth={4} />
            <text x="355" y="189" textAnchor="middle" fontFamily={FONTS.sketch} fontSize="21" fontWeight="700" fill={COLORS.ink}>
              3. TUSEN KLEP!
            </text>
          </g>
        ) : null}
      </g>
    </svg>
  );
};

/** 9. Strong Water Flow House Hero (Outro & Payoff — ZERO stickman!) */
export const SketchStrongWaterHouse: React.FC<PumpArtProps> = ({
  width = 360,
  height = 320,
  accentColor = COLORS.green,
}) => {
  const frame = useCurrentFrame();
  const impRot = (frame * 10) % 360;
  const jetOff = -frame * 4.5;

  return (
    <svg width={width} height={height} viewBox="0 0 360 320">
      <g filter="url(#sketch-wobble)">
        <circle cx="294" cy="64" r="22" fill={COLORS.yellow} stroke={COLORS.ink} strokeWidth={6} />
        <polygon points="34,142 174,36 314,142" fill={COLORS.orange} stroke={COLORS.ink} strokeWidth={8} strokeLinejoin="round" />
        <rect x="64" y="138" width="220" height="148" rx={10} fill={COLORS.paperCard} stroke={COLORS.ink} strokeWidth={8} />

        {/* Spinning Impeller Emblem inside Window */}
        <rect x="88" y="160" width="70" height="70" rx={12} fill="#e6f6ff" stroke={COLORS.ink} strokeWidth={6} />
        <g transform={`translate(123 195) rotate(${impRot})`}>
          {[0, 90, 180, 270].map((d) => (
            <line key={d} x1="0" y1="0" x2="0" y2="-20" stroke={COLORS.blue} strokeWidth={6} strokeLinecap="round" transform={`rotate(${d})`} />
          ))}
          <circle cx="0" cy="0" r="7" fill={COLORS.yellow} stroke={COLORS.ink} strokeWidth={3} />
        </g>

        <rect x="194" y="166" width="60" height="82" rx={8} fill={COLORS.skyLight} stroke={COLORS.ink} strokeWidth={6} />
        <circle cx="240" cy="208" r="5" fill={COLORS.ink} />

        <rect x="64" y="248" width="220" height="38" rx={6} fill={accentColor} stroke={COLORS.ink} strokeWidth={7} />
        <circle cx="174" cy="267" r="24" fill={COLORS.blue} stroke={COLORS.ink} strokeWidth={6} />
        <path d="M 163 267 L 171 275 L 187 259" fill="none" stroke={COLORS.white} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />

        {/* Flowing strong blue water streams */}
        <path d="M 18 196 Q 60 182 94 196" fill="none" stroke={COLORS.blue} strokeWidth={7} strokeLinecap="round" strokeDasharray="16 12" strokeDashoffset={jetOff} />
        <path d="M 264 152 Q 308 138 344 150" fill="none" stroke={COLORS.blue} strokeWidth={7} strokeLinecap="round" strokeDasharray="16 12" strokeDashoffset={jetOff} />
      </g>
    </svg>
  );
};

export const SketchCoinStack: React.FC<{ width?: number; height?: number }> = ({
  width = 128,
  height = 136,
}) => {
  const frame = useCurrentFrame();
  const bobY = Math.sin(frame * 0.16) * 5;
  return (
    <svg width={width} height={height} viewBox="0 0 160 170" style={{ transform: `translateY(${bobY}px)` }}>
      <g filter="url(#sketch-wobble)">
        {[130, 104, 78, 52].map((y, i) => (
          <g key={i}>
            <path d={`M 26 ${y} L 26 ${y + 22} A 54 18 0 0 0 134 ${y + 22} L 134 ${y} Z`} fill={COLORS.gold} stroke={COLORS.ink} strokeWidth={6} strokeLinejoin="round" />
            <ellipse cx="80" cy={y} rx="54" ry="18" fill={COLORS.yellow} stroke={COLORS.ink} strokeWidth={6} />
          </g>
        ))}
        <text x="80" y="59" textAnchor="middle" fontFamily={FONTS.sketch} fontSize="26" fontWeight="700" fill={COLORS.ink}>
          Rp
        </text>
      </g>
    </svg>
  );
};

export const SketchHeart: React.FC<{ width?: number; height?: number }> = ({
  width = 122,
  height = 112,
}) => {
  const frame = useCurrentFrame();
  const beat = 1 + Math.sin(frame * 0.22) * 0.08;
  return (
    <svg width={width} height={height} viewBox="0 0 136 124" style={{ transform: `scale(${beat})` }}>
      <g filter="url(#sketch-wobble)">
        <path
          d="M 68 112 C 68 112 14 78 14 40 C 14 18 32 8 50 14 C 60 18 65 26 68 33 C 71 26 76 18 86 14 C 104 8 122 18 122 40 C 122 78 68 112 68 112 Z"
          fill={COLORS.red}
          stroke={COLORS.ink}
          strokeWidth={8}
          strokeLinejoin="round"
        />
        <ellipse cx="42" cy="38" rx="10" ry="6" transform="rotate(-28 42 38)" fill={COLORS.white} />
      </g>
    </svg>
  );
};

export const StageCurtains: React.FC<{ openAmount: number }> = ({ openAmount }) => {
  const shift = openAmount * 180;
  return (
    <svg
      width={1080}
      height={920}
      viewBox="0 0 1080 920"
      style={{ position: "absolute", top: 480, left: 0, pointerEvents: "none" }}
    >
      <g filter="url(#sketch-wobble)">
        <path d={`M ${-20 - shift} 12 L ${245 - shift} 12 Q ${205 - shift} 420 ${265 - shift} 840 L ${-20 - shift} 840 Z`} fill={COLORS.red} stroke={COLORS.ink} strokeWidth={8} strokeLinejoin="round" />
        <path d={`M ${65 - shift} 18 Q ${45 - shift} 420 ${85 - shift} 835`} fill="none" stroke={COLORS.redDark} strokeWidth={8} />
        <path d={`M ${150 - shift} 18 Q ${120 - shift} 420 ${170 - shift} 835`} fill="none" stroke={COLORS.ink} strokeWidth={5} />

        <path d={`M ${1100 + shift} 12 L ${835 + shift} 12 Q ${875 + shift} 420 ${815 + shift} 840 L ${1100 + shift} 840 Z`} fill={COLORS.red} stroke={COLORS.ink} strokeWidth={8} strokeLinejoin="round" />
        <path d={`M ${1015 + shift} 18 Q ${1035 + shift} 420 ${995 + shift} 835`} fill="none" stroke={COLORS.redDark} strokeWidth={8} />
        <path d={`M ${930 + shift} 18 Q ${960 + shift} 420 ${910 + shift} 835`} fill="none" stroke={COLORS.ink} strokeWidth={5} />

        <rect x="18" y="0" width="1044" height="28" rx={12} fill={COLORS.shelfWood} stroke={COLORS.ink} strokeWidth={7} />
      </g>
    </svg>
  );
};

export const PumpIcon: React.FC<{
  kind: PumpItemKind;
  accentColor?: string;
  width?: number;
  height?: number;
}> = ({ kind, accentColor, width, height }) => {
  switch (kind) {
    case "flowing-pump":
      return <SketchFlowingPump width={width} height={height} />;
    case "dry-roaring-pump":
      return <SketchDryRoaringPump width={width} height={height} />;
    case "priming-dipper":
      return <SketchPrimingDipper width={width} height={height} />;
    case "impeller-air":
      return <SketchImpellerAir width={width} height={height} />;
    case "impeller-water":
      return <SketchImpellerWater width={width} height={height} />;
    case "water-house":
      return <SketchStrongWaterHouse width={width} height={height} accentColor={accentColor} />;
  }
};
