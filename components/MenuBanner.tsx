"use client";

import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function MenuBanner() {
  const sectionRef = useRef<HTMLElement>(null);
  const trigger = useRef<HTMLDivElement>(null);
  const isInView = useInView(trigger, { once: true, margin: "-80px" });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const imgY = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);

  return (
    <section ref={sectionRef} id="menu" className="py-48 lg:py-64 bg-[#F6F0E4]">
      <div ref={trigger} className="px-4 sm:px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.3, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full rounded-[40px] overflow-hidden"
          style={{ aspectRatio: "21 / 9" }}
        >
          <motion.img
            src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1600&q=90&auto=format"
            alt="Mesa com pratos tradicionais"
            className="absolute inset-0 w-full h-full object-cover"
            style={{ y: imgY }}
          />
          <div className="absolute inset-0 bg-black/30" />

          <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl tracking-[-0.03em] leading-[1] text-white font-normal italic"
            >
              Ver a Nossa Ementa
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, scaleX: 0 }}
              animate={isInView ? { opacity: 1, scaleX: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="mt-6"
            >
              <div className="w-[8vw] max-w-[70px] h-px bg-white/25 mx-auto" />
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

