"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

export default function GiftNewsletter() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="overflow-hidden py-48 lg:py-64 bg-[#F6F0E4]">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10 lg:px-16">

        {/* Top separator */}
        <div className="w-full h-px bg-ink/6 mb-24 lg:mb-32" />

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-20 lg:gap-0"
        >
          {/* Column 1: Gift Card */}
          <div className="lg:pr-16 lg:border-r lg:border-ink/6">
            <span className="text-[10px] font-sans tracking-[0.6em] uppercase text-ink/15 mb-8 block">
              Ofereça uma experiência
            </span>

            <h3 className="font-serif text-3xl sm:text-4xl lg:text-5xl tracking-[-0.04em] leading-[0.9] mb-6">
              <span className="font-bold">Cartão</span>{" "}
              <span className="italic font-normal text-ink/40">Presente</span>
            </h3>

            <div className="w-[10vw] max-w-[80px] h-px bg-ink/8 mb-8" />

            <p className="text-ink/20 text-[12px] leading-[1.9] max-w-[300px] mb-10">
              Ofereça a alguém especial uma experiência gastronómica
              no coração de Lisboa.
            </p>

            <a
              href="#gift"
              className="inline-flex items-center justify-center text-[10px] font-sans tracking-[0.4em] uppercase text-ink/50 border border-ink/12 px-10 py-4 rounded-full hover:border-ink/30 hover:text-ink transition-colors duration-500 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
            >
              Comprar Cartão
            </a>
          </div>

          {/* Column 2: Newsletter */}
          <div className="lg:pl-16">
            <span className="text-[10px] font-sans tracking-[0.6em] uppercase text-ink/15 mb-8 block">
              Fique a par
            </span>

            <h3 className="font-serif text-3xl sm:text-4xl lg:text-5xl tracking-[-0.04em] leading-[0.9] mb-6">
              <span className="font-bold">A Nossa</span>{" "}
              <span className="italic font-normal text-ink/40">Newsletter</span>
            </h3>

            <div className="w-[10vw] max-w-[80px] h-px bg-ink/8 mb-8" />

            <p className="text-ink/20 text-[12px] leading-[1.9] max-w-[300px] mb-10">
              Receba novidades sobre eventos especiais e menus sazonais.
            </p>

            <form
              onSubmit={(e) => e.preventDefault()}
              className="flex flex-col sm:flex-row items-start gap-3 max-w-[400px]"
            >
              <input
                type="email"
                placeholder="O seu e-mail"
                className="flex-1 w-full bg-transparent border border-ink/12 rounded-full px-6 py-4 text-[13px] font-sans tracking-wide text-ink/60 placeholder:text-ink/20 focus:outline-none focus:border-ink/30 transition-colors duration-500"
              />
              <button
                type="submit"
                className="text-[10px] font-sans tracking-[0.4em] uppercase text-[#111111] bg-[#D1C5AB] px-8 py-4 rounded-full hover:bg-[#c4b89e] transition-colors duration-500 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#111111] whitespace-nowrap"
              >
                Subscrever
              </button>
            </form>
          </div>
        </motion.div>

        {/* Bottom separator */}
        <div className="w-full h-px bg-ink/6 mt-24 lg:mt-32" />
      </div>
    </section>
  );
}

