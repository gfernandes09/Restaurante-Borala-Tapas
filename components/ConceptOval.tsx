"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

export default function ConceptOval() {
  const triggerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(triggerRef, { once: true, margin: "-80px" });

  return (
    <section className="bg-[#F6F0E4] py-64">
      <div ref={triggerRef} className="mx-auto max-w-[1400px] px-6 md:px-10 lg:px-16">
        <div className="relative flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="absolute left-1/2 top-0 z-20 w-full -translate-x-1/2 -mt-28 pointer-events-none"
          >
            <h2 className="text-center font-serif tracking-[-0.05em] leading-[0.82] hero-title-shadow">
              <span className="block text-7xl sm:text-8xl lg:text-9xl font-semibold text-ink">
                Charme
              </span>
              <span className="my-3 block text-[10px] font-sans tracking-[0.5em] uppercase text-ink/30">
                &
              </span>
              <span className="block text-7xl sm:text-8xl lg:text-9xl italic font-normal text-ink/45">
                Autenticidade
              </span>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 44 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 mt-8 w-[58vw] min-w-[220px] max-w-[340px] overflow-hidden rounded-full"
          >
            <div className="aspect-[1/2]">
              <img
                src="https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=900&q=90&auto=format"
                alt="Ambiente elegante do restaurante"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/22 via-transparent to-black/10" />
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.35 }}
          className="mt-20 text-center"
        >
          <span className="mb-6 block text-[10px] font-sans font-light tracking-[0.9em] uppercase text-ink/28">
            Todos os Dias
          </span>
          <div className="mx-auto h-[0.5px] w-[96px] bg-ink/18" />
        </motion.div>
      </div>
    </section>
  );
}

