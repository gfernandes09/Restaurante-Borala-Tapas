"use client";

import { motion } from "framer-motion";

export default function HeroBanner() {
  return (
    <section className="relative h-[100svh] min-h-[560px] w-full sm:min-h-[640px]">
      <motion.div
        className="absolute inset-0"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
      >
        <picture className="absolute inset-0 h-full w-full">
          <source
            media="(max-width: 639px)"
            srcSet="/hero-mobile.avif?v=20260317b"
          />
          <img
            src="https://images.unsplash.com/photo-1758537697448-dbfc1cb83e49?auto=format&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&ixlib=rb-4.1.0&q=60&w=3000"
            alt="Interior do Boralá Tapas & Petiscos"
            className="absolute inset-0 h-full w-full object-cover object-[50%_46%] sm:object-center brightness-[0.68] sm:brightness-[0.74]"
          />
        </picture>

        <div className="absolute inset-0 bg-black/34 sm:bg-black/28" />
      </motion.div>
    </section>
  );
}
