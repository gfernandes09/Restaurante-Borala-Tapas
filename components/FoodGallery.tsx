"use client";

import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import CircularText from "./CircularText";

export default function FoodGallery() {
  const sectionRef = useRef<HTMLElement>(null);
  const triggerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(triggerRef, { once: true, margin: "-80px" });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const yCircleFast = useTransform(scrollYProgress, [0, 1], [0, -150]);
  const yLargeSlow = useTransform(scrollYProgress, [0, 1], [0, -40]);

  return (
    <section
      ref={sectionRef}
      id="menu"
      className="relative overflow-visible bg-[#F6F0E4] py-48 lg:py-64"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.85 }}
        animate={isInView ? { opacity: 1, scale: 1 } : {}}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        className="pointer-events-none absolute -top-20 left-[58%] z-40 hidden -translate-x-1/2 lg:block"
      >
        <CircularText text={"TRADIÇÃO • QUALIDADE • LISBOA • "} size={176} />
      </motion.div>

      <div ref={triggerRef} className="mx-auto max-w-[1400px] px-6 md:px-10 lg:px-16">
        <span className="mb-20 block text-[10px] font-sans tracking-[0.5em] uppercase text-ink/32">
          A Nossa Cozinha
        </span>

        <div className="relative grid grid-cols-12 auto-rows-[70px] md:auto-rows-[86px] lg:auto-rows-[98px]">
          <motion.div
            style={{ y: yCircleFast }}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="col-start-2 col-end-4 row-start-3 z-30 -ml-5 -mt-12"
          >
            <div className="h-32 w-32 overflow-hidden rounded-full">
              <img
                src="https://images.unsplash.com/photo-1529042410759-befb1204b468?w=800&q=90&auto=format"
                alt="Detalhe de marisco fresco"
                className="h-full w-full object-cover"
              />
            </div>
          </motion.div>

          <motion.div
            style={{ y: yLargeSlow }}
            initial={{ opacity: 0, y: 44 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1.05, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="col-start-6 col-end-8 row-start-1 z-20 -mt-6"
          >
            <div className="w-[180px] overflow-hidden rounded-full sm:w-[204px]" style={{ aspectRatio: "2 / 3" }}>
              <img
                src="https://images.unsplash.com/photo-1482049016688-2d3e1b311543?w=900&q=90&auto=format"
                alt="Composição de entrada e vinho"
                className="h-full w-full object-cover"
              />
            </div>
          </motion.div>

          <motion.div
            style={{ y: yLargeSlow }}
            initial={{ opacity: 0, y: 52 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1.1, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="col-start-9 col-end-13 row-start-3 z-10 mt-16"
          >
            <div className="max-w-[520px] overflow-hidden rounded-full aspect-video">
              <img
                src="https://images.unsplash.com/photo-1515669097368-22e68427d265?w=1400&q=90&auto=format"
                alt="Mesa com pratos da casa"
                className="h-full w-full object-cover"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

