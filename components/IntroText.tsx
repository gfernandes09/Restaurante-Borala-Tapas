"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

export default function IntroText() {
  const manifestoRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(manifestoRef, { once: true, margin: "-100px" });

  return (
    <section id="historia" className="py-72 bg-[#F6F0E4]">
      <div ref={manifestoRef} className="mx-auto max-w-[980px] px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="text-center"
        >
          <span className="block mb-12 text-[10px] font-sans tracking-[0.5em] uppercase text-ink/35">
            Manifesto da Casa
          </span>
          <p className="mx-auto max-w-[560px] font-manifesto text-[2rem] sm:text-[2.5rem] leading-[1.45] text-ink/70">
            Nas Escadinhas de Santa Marta, servimos o tempo lento de Lisboa:
            a mesa posta com respeito, a brasa acesa com memória, e o sabor
            antigo de uma cidade que ainda sabe escutar o mar.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

