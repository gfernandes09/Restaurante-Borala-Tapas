"use client";

import { useId } from "react";

interface CircularTextProps {
  text?: string;
  size?: number;
  className?: string;
  fontSize?: number;
  letterSpacing?: string;
  pathRadius?: number;
  fitToPath?: boolean;
  fontWeight?: number;
  fontFamily?: string;
  pathFillRatio?: number;
}

export default function CircularText({
  text = "TRADI\u00c7\u00c3O \u2022 QUALIDADE \u2022 LISBOA \u2022 ",
  size = 160,
  className = "",
  fontSize = 10.5,
  letterSpacing = "0.34em",
  pathRadius = 78,
  fitToPath = false,
  fontWeight = 700,
  fontFamily = "var(--font-tenor), Tenor Sans, sans-serif",
  pathFillRatio = 1,
}: CircularTextProps) {
  const id = useId();
  const pathId = `seal-path-${id}`;
  const pathLength = 2 * Math.PI * pathRadius;
  const effectiveTextLength = pathLength * pathFillRatio;

  return (
    <div
      className={`relative seal-ring animate-spin-slow ${className}`}
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 200 200" width={size} height={size}>
        <defs>
          <path
            id={pathId}
            d={`M 100,100 m -${pathRadius},0 a ${pathRadius},${pathRadius} 0 1,1 ${pathRadius * 2},0 a ${pathRadius},${pathRadius} 0 1,1 -${pathRadius * 2},0`}
          />
        </defs>
        <text
          fill="#000000"
          opacity="1"
          style={{
            fontSize: `${fontSize}px`,
            letterSpacing,
            textTransform: "uppercase",
            fontFamily,
            fontWeight,
          }}
        >
          <textPath
            href={`#${pathId}`}
            startOffset="0%"
            lengthAdjust={fitToPath ? "spacingAndGlyphs" : undefined}
            textLength={fitToPath ? effectiveTextLength : undefined}
          >
            {text}
          </textPath>
        </text>
      </svg>
    </div>
  );
}
