"use client";

import { motion } from "framer-motion";

type GoldTypeProps = {
  children: string;
  className?: string;
  delay?: number;
  stagger?: number;
};

export default function GoldType({
  children,
  className = "",
  delay = 0.22,
  stagger = 0.14,
}: GoldTypeProps) {
  const chars = Array.from(children);

  return (
    <span className="relative inline-block whitespace-pre align-baseline" style={{ fontWeight: 600 }}>
      <span className={`${className} opacity-0 pointer-events-none select-none`} aria-hidden="true">
        {children}
      </span>
      <motion.span
        className="absolute inset-0 inline-flex whitespace-pre"
        style={{ willChange: "opacity" }}
        variants={{
          hidden: { opacity: 1 },
          visible: {
            opacity: 1,
            transition: {
              delayChildren: delay,
              staggerChildren: stagger,
            },
          },
        }}
      >
        {chars.map((char, index) => (
          <motion.span
            key={`${char}-${index}`}
            className={className}
            variants={{
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                transition: { duration: 0.28, ease: [0.22, 1, 0.36, 1] as const },
              },
            }}
            style={{ display: "inline-block" }}
          >
            {char}
          </motion.span>
        ))}
      </motion.span>
    </span>
  );
}
