import React from "react";
import { staticFile, useCurrentFrame } from "remotion";

/**
 * Loads local .woff2 fonts AND provides the upgraded v3.0 Hand-Drawn "Line Boil" SVG filter!
 * Shifting feTurbulence seed every 5 frames (6 fps stop-motion boil over 30 fps animation)
 * gives every flat 2D ink stroke authentic indie hand-drawn charm.
 */
export const FontsAndFilters: React.FC = () => {
  const frame = useCurrentFrame();
  const boilSeed = (Math.floor(frame / 5) % 8) + 1;

  return (
    <>
      <style>
        {`
          @font-face {
            font-family: 'Inter';
            font-style: normal;
            font-weight: 600;
            src: url('${staticFile("fonts/inter_600_latin.woff2")}') format('woff2');
          }
          @font-face {
            font-family: 'Inter';
            font-style: normal;
            font-weight: 700;
            src: url('${staticFile("fonts/inter_700_latin.woff2")}') format('woff2');
          }
          @font-face {
            font-family: 'Inter';
            font-style: normal;
            font-weight: 800;
            src: url('${staticFile("fonts/inter_800_latin.woff2")}') format('woff2');
          }
          @font-face {
            font-family: 'Patrick Hand';
            font-style: normal;
            font-weight: 400;
            src: url('${staticFile("fonts/patrick_hand_400_latin.woff2")}') format('woff2');
          }
          * { box-sizing: border-box; }
        `}
      </style>
      <svg
        width="0"
        height="0"
        style={{ position: "absolute", width: 0, height: 0, overflow: "hidden" }}
      >
        <defs>
          <filter id="sketch-wobble" x="-6%" y="-6%" width="112%" height="112%">
            <feTurbulence
              type="turbulence"
              baseFrequency="0.022"
              numOctaves="2"
              seed={boilSeed}
              result="noise"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="noise"
              scale="2.4"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>
      </svg>
    </>
  );
};
