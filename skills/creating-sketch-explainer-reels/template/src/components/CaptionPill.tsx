import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, FONTS, SAFE_ZONES, clamp01 } from "../theme";
import { CaptionChunk } from "../types";

interface CaptionPillProps {
  captions: CaptionChunk[];
}

export const CaptionPill: React.FC<CaptionPillProps> = ({ captions }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const currentSec = frame / fps;

  const activeChunk = captions.find(
    (c) => currentSec >= c.startSec && currentSec <= c.endSec
  );

  if (!activeChunk) {
    return null;
  }

  const chunkStartFrame = Math.round(activeChunk.startSec * fps);
  const entry = spring({
    frame: Math.max(0, frame - chunkStartFrame),
    fps,
    config: { damping: 20, stiffness: 260, mass: 0.7 },
  });
  const opacity = clamp01(entry * 2.2);
  const translateY = (1 - entry) * 14;

  // Determine the currently spoken word index
  let activeWordIdx = -1;
  for (let i = 0; i < activeChunk.words.length; i++) {
    if (currentSec >= activeChunk.words[i].atSec) {
      activeWordIdx = i;
    }
  }

  return (
    <div
      style={{
        position: "absolute",
        top: SAFE_ZONES.captionTop,
        left: 0,
        right: 0,
        display: "flex",
        justifyContent: "center",
        paddingLeft: 52,
        paddingRight: 52,
        zIndex: 40,
        opacity,
        transform: `translateY(${translateY}px)`,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          backgroundColor: COLORS.paperCard,
          border: `5px solid ${COLORS.ink}`,
          borderRadius: 28,
          padding: "16px 26px",
          boxShadow: `8px 8px 0px ${COLORS.ink}`,
          maxWidth: 990,
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          alignItems: "center",
          rowGap: 8,
          columnGap: 10,
        }}
      >
        {activeChunk.words.map((word, idx) => {
          const isSpoken = idx <= activeWordIdx;
          const isCurrent = idx === activeWordIdx;
          const showMarker = isSpoken && Boolean(word.highlight);
          const wordStartFrame = Math.round(word.atSec * fps);
          const wordPop =
            frame >= wordStartFrame
              ? spring({
                  frame: frame - wordStartFrame,
                  fps,
                  config: { damping: 16, stiffness: 280, mass: 0.6 },
                })
              : 0;
          const scale = isCurrent ? 1 + (1 - Math.abs(wordPop - 0.5) * 2) * 0.04 : 1;

          return (
            <span
              key={`${idx}-${word.text}`}
              style={{
                fontFamily: FONTS.caption,
                fontSize: 40,
                fontWeight: 800,
                lineHeight: 1.22,
                letterSpacing: "-0.015em",
                color: isSpoken ? COLORS.ink : COLORS.upcomingText,
                backgroundColor: showMarker ? COLORS.yellow : "transparent",
                borderRadius: showMarker ? 10 : 0,
                padding: showMarker ? "1px 10px 3px 10px" : "1px 2px 3px 2px",
                display: "inline-block",
                transform: `scale(${scale})`,
              }}
            >
              {word.text}
            </span>
          );
        })}
      </div>
    </div>
  );
};
