"use client";

import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function StorySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const trigger = useRef<HTMLDivElement>(null);
  const isInView = useInView(trigger, { once: true, margin: "-80px" });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  // Large oval: slow. Small circle/pill: fast for visual depth.
  const leftY = useTransform(scrollYProgress, [0, 1], ["4%", "-4%"]);
  const rightCircleY = useTransform(scrollYProgress, [0, 1], ["-8%", "12%"]);
  const rightPillY = useTransform(scrollYProgress, [0, 1], ["10%", "-14%"]);

  return (
    <section
      ref={sectionRef}
      id="historia"
      className="relative py-48 lg:py-64 overflow-hidden"
    >
      <div className="mx-auto max-w-[1400px] px-6 md:px-10 lg:px-16">
        {/* Headline */}
        <motion.div
          ref={trigger}
          initial={{ opacity: 0, y: 60 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="mb-28 lg:mb-44 max-w-5xl lg:ml-[3%]"
        >
          <span className="block text-[10px] font-sans tracking-[0.6em] uppercase text-ink/18 mb-12">
            A nossa história
          </span>
          <h2 className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-[6.5rem] xl:text-[8rem] tracking-[-0.05em] leading-[0.88]">
            <span className="font-bold">Nas Escadinhas,</span>
            <br />
            <span className="italic font-normal text-ink/40 lg:ml-12">
              cada degrau conta
            </span>
            <br />
            <span className="font-bold lg:ml-4">uma história</span>
          </h2>

          <div className="w-[20vw] max-w-[180px] h-px bg-stone-300 mt-12 lg:ml-12" />
        </motion.div>

        {/* Asymmetric editorial grid */}
        <div className="grid grid-cols-12 gap-0 lg:gap-4 items-start">
          {/* Left tall oval: cols 1-4, slow parallax */}
          <motion.div
            style={{ y: leftY }}
            className="col-span-12 md:col-span-4 md:col-start-1"
          >
            <motion.div
              initial={{ opacity: 0, y: 60 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
            >
              <div className="aspect-[2/3] rounded-full overflow-hidden max-w-[320px]">
                <img
                  src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&q=85&auto=format"
                  alt="Cozinha do restaurante"
                  className="w-full h-full object-cover"
                />
              </div>
            </motion.div>
          </motion.div>

          {/* Center text: cols 5-9 */}
          <motion.div
            initial={{ opacity: 0, y: 45 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.35 }}
            className="col-span-12 md:col-span-5 md:col-start-5 -mt-16 md:mt-0 md:-ml-8 md:pt-28 lg:pt-44 relative z-10"
          >
            <div className="w-[20vw] max-w-[140px] h-px bg-stone-300 mb-10" />

            <div className="space-y-7 text-ink/30 text-sm leading-[1.8] max-w-[360px]">
              <p>
                No coração de Lisboa, entre os azulejos centenários e as sombras
                dos plátanos, as Escadinhas de Santa Marta guardam um segredo que
                só os lisboetas mais atentos conhecem.
              </p>
              <p>
                Desde 1987, a nossa família mantém viva a tradição da cozinha
                portuguesa de brasa. Não seguimos tendências, honramos a
                simplicidade.
              </p>
              <p>
                A verdadeira cozinha portuguesa precisa apenas de{" "}
                <em className="font-serif italic text-ink">tempo, fogo e alma</em>.
              </p>
            </div>

            <div className="mt-20 flex gap-20">
              <div>
                <span className="block font-serif text-5xl lg:text-7xl tracking-[-0.05em] leading-[0.88] text-ink">
                  37
                </span>
                <span className="block mt-4 text-[10px] font-sans tracking-[0.6em] uppercase text-ink/18">
                  Anos
                </span>
              </div>
              <div>
                <span className="block font-serif text-5xl lg:text-7xl tracking-[-0.05em] leading-[0.88] text-ink">
                  200+
                </span>
                <span className="block mt-4 text-[10px] font-sans tracking-[0.6em] uppercase text-ink/18">
                  Vinhos
                </span>
              </div>
            </div>
          </motion.div>

          {/* Right: circle + pill, fast parallax */}
          <div className="col-span-12 md:col-span-3 md:col-start-10 flex flex-col items-end gap-8 md:pt-8 lg:pt-12 -mt-12 md:mt-0">
            <motion.div style={{ y: rightCircleY }}>
              <motion.div
                initial={{ opacity: 0, scale: 0.88 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.4 }}
              >
                <div className="w-44 h-44 lg:w-56 lg:h-56 rounded-full overflow-hidden frame-gold">
                  <img
                    src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=500&q=85&auto=format"
                    alt="Interior do restaurante"
                    className="w-full h-full object-cover"
                  />
                </div>
              </motion.div>
            </motion.div>

            <motion.div style={{ y: rightPillY }}>
              <motion.div
                initial={{ opacity: 0, y: 25 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.6 }}
                className="w-24 h-40 lg:w-28 lg:h-48 rounded-full overflow-hidden mr-8 -mt-4"
              >
                <img
                  src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=400&q=80&auto=format"
                  alt="Ambiente do restaurante"
                  className="w-full h-full object-cover"
                />
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* Floating accent line */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 1, delay: 0.8 }}
          className="hidden lg:block mt-20 lg:ml-[55%]"
        >
          <div className="w-[18vw] h-px bg-stone-300/30" />
        </motion.div>
      </div>
    </section>
  );
}
