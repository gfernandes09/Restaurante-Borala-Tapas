"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import CircularText from "./CircularText";

export default function SealSection() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="relative overflow-hidden">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10 lg:px-16">

        {/* Centered seal with accent lines */}
        <div className="flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, scaleX: 0 }}
            animate={isInView ? { opacity: 1, scaleX: 1 } : {}}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="origin-center mb-16"
          >
            <div className="w-[15vw] max-w-[140px] h-px bg-stone-300" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.7 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          >
            <CircularText
              text="TRADIÇÃO • QUALIDADE • LISBOA • "
              size={200}
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scaleX: 0 }}
            animate={isInView ? { opacity: 1, scaleX: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="origin-center mt-16"
          >
            <div className="w-[15vw] max-w-[140px] h-px bg-stone-300" />
          </motion.div>

          {/* Category labels */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-12 flex flex-col sm:flex-row items-center gap-6 sm:gap-12"
          >
            <span className="text-[10px] font-sans tracking-[0.6em] uppercase text-ink/20">
              A Brasa
            </span>
            <span className="hidden sm:block w-1 h-1 rounded-full bg-ink/10" />
            <span className="text-[10px] font-sans tracking-[0.6em] uppercase text-ink/20">
              O Mar
            </span>
            <span className="hidden sm:block w-1 h-1 rounded-full bg-ink/10" />
            <span className="text-[10px] font-sans tracking-[0.6em] uppercase text-ink/20">
              A Garrafeira
            </span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
