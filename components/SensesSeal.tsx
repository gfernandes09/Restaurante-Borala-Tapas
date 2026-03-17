"use client";

import { useId } from "react";

interface SensesSealProps {
  size?: number;
  className?: string;
}

export default function SensesSeal({ size = 180, className = "" }: SensesSealProps) {
  const id = useId();
  const pathId = `senses-path-${id}`;

  return (
    <div
      className={`relative animate-spin-slow ${className}`}
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 200 200" width={size} height={size}>
        <defs>
          <path
            id={pathId}
            d="M 100,100 m -78,0 a 78,78 0 1,1 156,0 a 78,78 0 1,1 -156,0"
          />
        </defs>
        <circle
          cx="100"
          cy="100"
          r="89"
          fill="none"
          stroke="#1A1A1A"
          strokeOpacity="0.08"
          strokeWidth="0.5"
        />
        <text
          fill="#1A1A1A"
          opacity="0.45"
          style={{
            fontSize: "10.5px",
            letterSpacing: "0.34em",
            textTransform: "uppercase",
            fontFamily: "var(--font-tenor), Tenor Sans, sans-serif",
          }}
        >
          <textPath href={`#${pathId}`} startOffset="0%">
            UM DESAFIO AOS SENTIDOS • UM DESAFIO AOS SENTIDOS •
          </textPath>
        </text>
      </svg>
    </div>
  );
}
