"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useInView,
  useMotionValueEvent,
  useMotionTemplate,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import Navbar from "@/components/Navbar";
import HeroBanner from "@/components/HeroBanner";
import Footer from "@/components/Footer";
import GoldType from "@/components/GoldType";
import RistoranteSection from "@/components/RistoranteSection";
import { useSiteLanguage } from "@/hooks/useSiteLanguage";

const easeLuxury = [0.16, 1, 0.3, 1] as const;

const sectionVariants = {
  hidden: { opacity: 0, y: 60 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 1.5,
      ease: easeLuxury,
      staggerChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 60 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 1.5, ease: easeLuxury },
  },
};

const manifestoSectionVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      duration: 2.05,
      ease: [0.22, 1, 0.36, 1] as const,
      staggerChildren: 0.36,
      delayChildren: 0.34,
    },
  },
};

const manifestoItemVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      duration: 1.85,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

const manifestoLineVariants = {
  hidden: { opacity: 0 },
  visible: (index: number) => ({
    opacity: 1,
    transition: {
      duration: 1.55,
      ease: [0.22, 1, 0.36, 1] as const,
      delay: 0.34 + index * 0.3,
    },
  }),
};

const bannerTextTransition = {
  ease: "linear" as const,
};

const bannerExpandTransition = {
  duration: 2.45,
  ease: [0.22, 1, 0.36, 1] as const,
  delay: 0.05,
};

export default function Home() {
  const { scrollY } = useScroll();
  const { language } = useSiteLanguage("pt");
  const [headerVisible, setHeaderVisible] = useState(true);
  const [logoDocked, setLogoDocked] = useState(false);
  const [heroLogoVisible, setHeroLogoVisible] = useState(false);
  const heroSectionRef = useRef<HTMLElement | null>(null);
  const signatureSectionRef = useRef<HTMLElement | null>(null);
  const menuBannerRef = useRef<HTMLDivElement | null>(null);
  const reserveBannerRef = useRef<HTMLDivElement | null>(null);
  const dockThreshold = 360;

  useMotionValueEvent(scrollY, "change", (latest) => {
    if (!logoDocked && latest >= dockThreshold) {
      setLogoDocked(true);
      setHeaderVisible(true);
      return;
    }
    const previous = scrollY.getPrevious() ?? 0;
    if (latest < 10) {
      setHeaderVisible(true);
      return;
    }
    if (latest > previous) {
      setHeaderVisible(false);
      return;
    }
    if (latest < previous) {
      setHeaderVisible(true);
    }
  });

  const logoScaleRaw = useTransform(scrollY, [0, dockThreshold], [1, 0.24]);
  const logoYRaw = useTransform(scrollY, [0, dockThreshold], [0, -380]);
  const logoScale = useSpring(logoScaleRaw, {
    stiffness: 120,
    damping: 24,
    mass: 0.4,
  });
  const logoY = useSpring(logoYRaw, {
    stiffness: 120,
    damping: 24,
    mass: 0.4,
  });
  const { scrollYProgress: heroProgress } = useScroll({
    target: heroSectionRef,
    offset: ["start start", "end start"],
  });
  const headerBgOpacity = useTransform(heroProgress, [0.99, 1], [0, 1]);
  const headerBg = useMotionTemplate`rgba(26,26,26, ${headerBgOpacity})`;
  const headerColor = useTransform(heroProgress, [0.86, 1], ["#FFFFFF", "#111111"]);

  const { scrollYProgress: signatureParallaxProgress } = useScroll({
    target: signatureSectionRef,
    offset: ["start end", "end start"],
  });
  const signatureImageYRaw = useTransform(
    signatureParallaxProgress,
    [0, 1],
    [-32, 32]
  );
  const signatureImageY = useSpring(signatureImageYRaw, {
    stiffness: 120,
    damping: 24,
    mass: 0.4,
  });
  const menuBannerInView = useInView(menuBannerRef, { once: true, amount: 0.2 });
  const reserveBannerInView = useInView(reserveBannerRef, { once: true, amount: 0.2 });

  const content =
        language === "pt"
      ? {
          manifestoLine1A: "Um espaço feito para",
          manifestoLine1B: "partilhar",
          manifestoLine1C: ".",
          manifestoLine2A: "Tapas, petiscos e",
          manifestoLine2B: "momentos",
          manifestoLine2C: "que se vivem sem pressa.",
          manifestoLine3A: "No Boralá, cada mesa convida ao",
          manifestoLine3B: "convívio",
          manifestoLine3C: "e cada detalhe foi pensado para sabor a retorno.",
          paragraph1:
            "No Boralá, os petiscos ganham identidade num ambiente descontraído, onde o sabor, a partilha e a atenção ao detalhe fazem parte da experiência.",
          paragraph2:
            "Aqui, cada prato é servido com intenção e autenticidade, valorizando bons ingredientes, combinações cheias de sabor e o prazer de estar à mesa.",
          paragraph3:
            "Da cozinha saem tapas e petiscos com carácter, pensados para surpreender, despertar o apetite e criar momentos para recordar.",
          paragraph4:
            "Convidamo-lo a descobrir um lugar acolhedor e cheio de ambiente, onde a boa comida, a boa companhia e o prazer de ficar se encontram naturalmente.",
          menuHeadingA: "Descubra a nossa",
          menuHeadingB: "ementa",
          menuIntro:
            "NO BORALÁ, AS TAPAS E OS PETISCOS GANHAM NOVA EXPRESSÃO, ENTRE O SABOR, A PARTILHA, O AMBIENTE E UMA EXPERIÊNCIA CONTEMPORÂNEA.",
          viewMenu: "VER EMENTA",
          newConcept: "A ESSÊNCIA DO BORALÁ",
          charm: "SABOR &",
          authenticity: "PARTILHA",
          everyDay: "EM CADA PETISCO",
          reserveHeadingA: "Reserve a sua",
          reserveHeadingB: "mesa",
          reserveIntro:
            "VENHA VISITAR O BORALÁ\nE DESCUBRA UM AMBIENTE FEITO PARA PARTILHAR.",
          reserveAction: "RESERVAR AGORA",
          menuImageAlt: "Ambiente da sala e pr\u00E9-visualiza\u00E7\u00E3o da ementa da casa",
          signatureAlt: "Atmosfera intimista do restaurante",
        }
      : {
          manifestoLine1A: "A restaurant made to be",
          manifestoLine1B: "enjoyed",
          manifestoLine1C: ".",
          manifestoLine2A: "Portuguese flavors with a French touch and",
          manifestoLine2B: "moments",
          manifestoLine2C: "to savor without rushing.",
          manifestoLine3A: "At Parce Que, every meal invites you to",
          manifestoLine3B: "share",
          manifestoLine3C: "and every detail was designed to stay in your memory.",
          paragraph1:
            "At Parce Que, Portuguese tradition meets a contemporary approach, in a space where atmosphere, flavor, and attention to detail are part of the experience.",
          paragraph2:
            "Here, each dish is served with balance and intention, valuing quality ingredients, thoughtful combinations, and the pleasure of being at the table.",
          paragraph3:
            "From our kitchen come flavors with identity, between Portuguese references and French touches, designed to surprise without losing authenticity.",
          paragraph4:
            "We invite you to discover a welcoming and elegant place, where great food, good company, and well-being come together naturally.",
          menuHeadingA: "Discover our",
          menuHeadingB: "menu",
          menuIntro:
            "AT PARCE QUE, THE FLAVORS OF PORTUGUESE CUISINE FIND A NEW EXPRESSION, BETWEEN TRADITION, A FRENCH TOUCH, AND A CONTEMPORARY EXPERIENCE.",
          viewMenu: "VIEW MENU",
          newConcept: "THE ESSENCE OF PARCE QUE",
          charm: "FLAVOR &",
          authenticity: "EXPERIENCE",
          everyDay: "IN EVERY DISH",
          reserveHeadingA: "Reserve your",
          reserveHeadingB: "table",
          reserveIntro:
            "COME VISIT PARCE QUE\nAND DISCOVER AN EXPERIENCE MADE TO BE ENJOYED.",
          reserveAction: "BOOK NOW",
          menuImageAlt: "Dining room atmosphere and a preview of the house menu",
          signatureAlt: "Intimate atmosphere of the restaurant",
        };

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      setHeroLogoVisible(true);
    }, 320);

    return () => window.clearTimeout(timeoutId);
  }, []);

  return (
    <main className="min-h-screen overflow-x-clip bg-[#F6F0E4] text-ink">
      <Navbar
        headerBackground={headerBg}
        headerColor={headerColor}
        headerVisible={headerVisible}
        showCenteredLogo={logoDocked}
      />

      {!logoDocked && (
        <div className="pointer-events-none fixed left-1/2 top-1/2 z-[100] -translate-x-1/2 -translate-y-1/2">
          <motion.div
            className="text-center"
            style={{
              y: logoY,
              scale: logoScale,
            }}
            initial={{ opacity: 0, filter: "blur(4px)" }}
            animate={{
              opacity: heroLogoVisible ? 1 : 0,
              filter: heroLogoVisible ? "blur(0px)" : "blur(4px)",
            }}
            transition={{ duration: 1.95, ease: [0.42, 0, 0.58, 1], delay: 0.05 }}
          >
            <img
              src="/Logo.avif?v=20260317"
              alt="Boralá Tapas & Petiscos"
              className="h-[270px] w-auto object-contain sm:h-[clamp(190px,25vw,390px)]"
            />
          </motion.div>
        </div>
      )}

      <section ref={heroSectionRef}>
        <HeroBanner />
      </section>

      <div className="grid grid-cols-12 bg-[#F6F0E4]">
        <motion.section
          key={`historia-${language}`}
          id="historia"
          className="col-span-12 bg-[#F6F0E4] py-20 sm:py-24 lg:py-28"
          variants={manifestoSectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <div className="mx-auto w-full max-w-6xl px-6 sm:px-12 lg:px-16">
            <motion.h2
              variants={manifestoItemVariants}
              className="mx-auto max-w-[1600px] text-center font-manifesto text-[2rem] leading-[1.22] tracking-[-0.01em] text-[#1A1A1A] sm:text-[2.2rem] lg:text-[clamp(1.8rem,2vw,2.2rem)] lg:leading-[1.2]"
            >
              <span className="block">
                <motion.span
                  variants={manifestoLineVariants}
                  custom={0}
                  className="block whitespace-normal lg:whitespace-nowrap"
                >
                  <span className="inline-block">
                    {content.manifestoLine1A}{" "}
                    <GoldType className="text-[#B8913F]">
                      {content.manifestoLine1B}
                    </GoldType>
                    {content.manifestoLine1C}
                  </span>
                </motion.span>
              </span>
              <span className="block">
                <motion.span
                  variants={manifestoLineVariants}
                  custom={1}
                  className="block whitespace-normal lg:whitespace-nowrap"
                >
                  {content.manifestoLine2A}{" "}
                  <GoldType className="text-[#B8913F]">
                    {content.manifestoLine2B}
                  </GoldType>{" "}
                  {content.manifestoLine2C}
                </motion.span>
              </span>
              <span className="block">
                <motion.span
                  variants={manifestoLineVariants}
                  custom={2}
                  className="flex justify-center text-center"
                >
                  <span className="inline-block whitespace-normal sm:whitespace-nowrap text-center">
                    {content.manifestoLine3A}{" "}
                    <GoldType
                      className="text-[#B8913F]"
                      delay={0.42}
                      stagger={0.14}
                    >
                      {content.manifestoLine3B}
                    </GoldType>{" "}
                    {content.manifestoLine3C}
                  </span>
                </motion.span>
              </span>
            </motion.h2>

            <motion.div
              variants={manifestoItemVariants}
              className="mt-12 grid grid-cols-1 gap-y-10 lg:mt-16 lg:grid-cols-2 lg:gap-x-24"
            >
              <motion.div variants={manifestoItemVariants} className="space-y-8">
                <motion.p variants={manifestoItemVariants} className="font-sans text-[16px] leading-relaxed text-[#2A2A2A] sm:text-[18px]">
                  {content.paragraph1}
                </motion.p>
                <motion.p variants={manifestoItemVariants} className="font-sans text-[16px] leading-relaxed text-[#2A2A2A] sm:text-[18px]">
                  {content.paragraph2}
                </motion.p>
              </motion.div>

              <motion.div variants={manifestoItemVariants}>
                <motion.p variants={manifestoItemVariants} className="font-sans text-[16px] leading-relaxed text-[#2A2A2A] sm:text-[18px]">
                  {content.paragraph3}
                </motion.p>
                <motion.p variants={manifestoItemVariants} className="mt-8 font-sans text-[16px] leading-relaxed text-[#2A2A2A] sm:text-[18px]">
                  {content.paragraph4}
                </motion.p>

              </motion.div>
            </motion.div>
          </div>
        </motion.section>

        <RistoranteSection />

        <motion.section
          id="menu"
          className="col-span-12 bg-[#F6F0E4] px-4 py-20 sm:px-8 sm:py-24 md:px-12 lg:py-28"
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <motion.div
            ref={menuBannerRef}
            className="relative h-[clamp(320px,72vw,440px)] overflow-hidden rounded-[20px] sm:h-[520px] sm:rounded-[28px] md:h-[60vh] md:rounded-[36px]"
          >
            <motion.div
              className="absolute inset-0 overflow-hidden rounded-[20px] sm:rounded-[28px] md:rounded-[36px]"
              initial={{ scale: 0.26 }}
              animate={menuBannerInView ? { scale: 1 } : { scale: 0.26 }}
              transition={bannerExpandTransition}
              style={{
                transformOrigin: "50% 50%",
                willChange: "transform",
                backfaceVisibility: "hidden",
              }}
            >
              <picture className="absolute inset-0 block h-full w-full">
                <source
                  media="(max-width: 639px)"
                  srcSet="/banner-ementa-mobile.avif?v=20260317"
                />
                <img
                  src="https://images.unsplash.com/photo-1627435602002-745922e7221c?auto=format&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&ixlib=rb-4.1.0&q=60&w=3000"
                  alt={content.menuImageAlt}
                  className="h-full w-full object-cover object-[50%_44%] sm:object-center brightness-[0.6] sm:brightness-[0.65] transform-gpu"
                  style={{ willChange: "transform", backfaceVisibility: "hidden" }}
                />
              </picture>
              <motion.div
                initial={{ opacity: 0 }}
                animate={menuBannerInView ? { opacity: 1 } : { opacity: 0 }}
                transition={{ duration: 2, ease: [0.25, 0.1, 0.25, 1], delay: 0.18 }}
                className="absolute inset-0 bg-black/35 sm:bg-black/30"
              />

              <motion.div
                initial={{ opacity: 0 }}
                animate={menuBannerInView ? { opacity: 1 } : { opacity: 0 }}
                transition={{ ...bannerTextTransition, duration: 1.5, delay: 2.0 }}
                style={{ willChange: "transform, opacity", backfaceVisibility: "hidden" }}
                className="absolute inset-0 z-10 flex items-start justify-center px-6 pt-16 text-center sm:pt-20 md:items-center md:pt-0"
              >
                <h3 className="whitespace-nowrap font-serif uppercase text-[1.55rem] leading-none text-white antialiased sm:text-5xl md:text-6xl lg:text-7xl">
                  {content.menuHeadingA} <span>{content.menuHeadingB}</span>
                </h3>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={menuBannerInView ? { opacity: 1 } : { opacity: 0 }}
                transition={{ ...bannerTextTransition, duration: 1.7, delay: 2.17 }}
                style={{ willChange: "transform, opacity", backfaceVisibility: "hidden" }}
                className="absolute bottom-6 left-0 z-10 p-6 sm:bottom-0 sm:p-10 lg:pt-16 lg:pr-16 lg:pb-8 lg:pl-8"
              >
                <p className="max-w-[300px] font-sans text-[13px] uppercase leading-[1.6] tracking-[0.08em] text-white/95 sm:max-w-[340px] sm:text-[14px] md:max-w-[360px] md:text-base md:tracking-[0.1em] lg:text-[1.12rem] lg:leading-[1.55]">
                  {content.menuIntro}
                </p>

                <a
                  href="/ementa"
                  className="group mt-10 inline-flex items-center gap-3 sm:mt-8 sm:gap-5"
                >
                  <span className="font-sans text-[19px] uppercase tracking-[0.12em] text-white sm:text-sm sm:tracking-[0.14em] md:text-base lg:text-3xl lg:tracking-[0.12em]">
                    {content.viewMenu}
                  </span>
                  <span
                    className="relative block h-[10px] w-[72px] overflow-hidden sm:w-[100px]"
                    aria-hidden="true"
                  >
                    <svg
                      className="absolute inset-0 h-[10px] w-[72px] transform-gpu will-change-transform transition-all duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-full group-hover:opacity-0 sm:w-[100px]"
                      viewBox="0 0 100 10"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path d="M0 5H94" stroke="white" strokeWidth="1.6" strokeLinecap="round" />
                      <path d="M94 5L88 2" stroke="white" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                      <path d="M94 5L88 8" stroke="white" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    <svg
                      className="absolute inset-0 h-[10px] w-[72px] -translate-x-full opacity-0 transform-gpu will-change-transform transition-all duration-[850ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:delay-[520ms] group-hover:translate-x-0 group-hover:opacity-100 sm:w-[100px]"
                      viewBox="0 0 100 10"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path d="M0 5H94" stroke="white" strokeWidth="1.6" strokeLinecap="round" />
                      <path d="M94 5L88 2" stroke="white" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                      <path d="M94 5L88 8" stroke="white" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                </a>
              </motion.div>
            </motion.div>
          </motion.div>
        </motion.section>

        <section ref={signatureSectionRef} className="col-span-12 bg-[#F6F0E4] py-20 sm:py-24 lg:py-28">
          <motion.div
            className="mx-auto flex w-full max-w-6xl flex-col items-center px-6 text-center"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.35 }}
            variants={{
              hidden: {},
              visible: {
                transition: {
                  staggerChildren: 0.56,
                  delayChildren: 0.3,
                },
              },
            }}
          >
            <div className="relative z-20 -translate-y-4 sm:-translate-y-12 md:-translate-y-14">
              <motion.span
                variants={{
                  hidden: { opacity: 0 },
                  visible: {
                    opacity: 1,
                    transition: { duration: 2.45, ease: [0.33, 0, 0.67, 1] },
                  },
                }}
                style={{ willChange: "opacity" }}
                className="relative mb-1 block font-sans text-xs font-medium uppercase tracking-[0.08em] sm:-top-5 sm:mb-3 sm:text-sm md:-top-6 md:mb-4 md:text-xl"
              >
                <span
                  className="inline-flex whitespace-pre text-[#B8913F] font-semibold tracking-[0.11em] not-italic"
                  style={{ textShadow: "0 0 0.45px rgba(184, 145, 63, 0.45)" }}
                >
                  {content.newConcept}
                </span>
              </motion.span>

              <motion.div
                className="relative z-10 mt-0 flex flex-col items-center leading-[0.86] sm:-mt-8 sm:leading-[0.82] md:-mt-10"
                variants={{
                  hidden: { opacity: 0 },
                  visible: {
                    opacity: 1,
                    transition: {
                      staggerChildren: 0.46,
                    },
                  },
                }}
              >
                <motion.h2
                  variants={{
                    hidden: { opacity: 0 },
                    visible: {
                      opacity: 1,
                      transition: { duration: 2.7, ease: [0.33, 0, 0.67, 1] },
                    },
                  }}
                  style={{ willChange: "opacity" }}
                  className="font-serif text-[8.8vw] font-medium uppercase tracking-[0.002em] text-black sm:text-[11vw] md:text-8xl lg:text-9xl"
                >
                  {content.charm}
                </motion.h2>
                <motion.h2
                  variants={{
                    hidden: { opacity: 0 },
                    visible: {
                      opacity: 1,
                      transition: { duration: 2.7, ease: [0.33, 0, 0.67, 1] },
                    },
                  }}
                  style={{ willChange: "opacity" }}
                  className="-mt-1 font-serif text-[8.8vw] font-medium uppercase tracking-[0.002em] text-black sm:-mt-3 sm:text-[11vw] md:-mt-4 md:text-8xl lg:text-9xl"
                >
                  {content.authenticity}
                </motion.h2>
              </motion.div>
            </div>

            <motion.div
              style={{ y: signatureImageY }}
              className="relative z-0 -mt-12 sm:-mt-20 md:-mt-32"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.56 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 3.8, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
                viewport={{ once: true, amount: 0.45 }}
                className="relative origin-center w-[210px] sm:w-[280px] md:w-[440px] lg:w-[500px] aspect-[1/1.6] overflow-hidden rounded-full shadow-[0_18px_45px_rgba(0,0,0,0.14)]"
              >
                <img
                  src="/oval.avif?v=20260317"
                  alt={content.signatureAlt}
                  className="absolute inset-x-0 -top-[7%] h-[114%] w-full object-cover"
                />
              </motion.div>
            </motion.div>

            <motion.div
              className="relative z-10 -mt-1 text-center sm:mt-1"
              variants={{
                hidden: { opacity: 0 },
                visible: {
                  opacity: 1,
                  transition: { duration: 2.6, ease: [0.33, 0, 0.67, 1] },
                },
              }}
              style={{ willChange: "opacity" }}
            >
              <h3 className="whitespace-nowrap font-serif text-[8.2vw] font-medium uppercase tracking-[0.002em] text-[#111111] leading-none sm:text-[10vw] md:text-8xl lg:text-9xl">
                {content.everyDay}
              </h3>
            </motion.div>
          </motion.div>
        </section>
        <motion.section
          className="col-span-12 bg-[#F6F0E4] px-4 pt-20 pb-36 sm:px-8 sm:pt-24 sm:pb-44 md:px-12 lg:pt-28 lg:pb-52"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          viewport={{ once: true, amount: 0.25 }}
        >
          <motion.div
            ref={reserveBannerRef}
            className="relative h-[clamp(320px,72vw,440px)] overflow-hidden rounded-[20px] sm:h-[520px] sm:rounded-[28px] md:h-[60vh] md:rounded-[36px]"
          >
            <motion.div
              className="absolute inset-0 overflow-hidden rounded-[20px] sm:rounded-[28px] md:rounded-[36px]"
              initial={{ scale: 0.26 }}
              animate={reserveBannerInView ? { scale: 1 } : { scale: 0.26 }}
              transition={bannerExpandTransition}
              style={{
                transformOrigin: "50% 50%",
                willChange: "transform",
                backfaceVisibility: "hidden",
              }}
            >
              <picture className="absolute inset-0 block h-full w-full">
                <source
                  media="(max-width: 639px)"
                  srcSet="/banner-reserva-mobile.avif?v=20260317"
                />
                <img
                  src="https://images.unsplash.com/photo-1690446631359-d6ba0d5e8877?auto=format&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&ixlib=rb-4.1.0&q=60&w=3000"
                  alt="Sala do restaurante preparada para reservas"
                  className="h-full w-full object-cover object-[50%_42%] sm:object-center brightness-[0.6] sm:brightness-[0.65] transform-gpu"
                  style={{ willChange: "transform", backfaceVisibility: "hidden" }}
                />
              </picture>
              <div className="absolute inset-0 bg-black/40 sm:bg-black/35" />

              <motion.div
                initial={{ opacity: 0 }}
                animate={reserveBannerInView ? { opacity: 1 } : { opacity: 0 }}
                transition={{ ...bannerTextTransition, duration: 1.5, delay: 2.0 }}
                style={{ willChange: "transform, opacity", backfaceVisibility: "hidden" }}
                className="absolute inset-0 z-10 flex items-start justify-center px-6 pt-16 text-center sm:pt-20 md:items-center md:pt-0"
              >
                <h3 className="whitespace-nowrap font-serif uppercase text-[1.8rem] leading-none text-white antialiased sm:text-5xl md:text-6xl lg:text-7xl">
                  {content.reserveHeadingA} <span>{content.reserveHeadingB}</span>
                </h3>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={reserveBannerInView ? { opacity: 1 } : { opacity: 0 }}
                transition={{ ...bannerTextTransition, duration: 1.7, delay: 2.17 }}
                style={{ willChange: "transform, opacity", backfaceVisibility: "hidden" }}
                className="absolute bottom-6 left-0 z-10 p-6 sm:bottom-0 sm:p-10 lg:p-16"
              >
                <p className="max-w-[300px] whitespace-pre-line font-sans text-[13px] uppercase leading-[1.6] tracking-[0.08em] text-white/95 sm:max-w-[340px] sm:text-[14px] md:max-w-[560px] md:text-base md:tracking-[0.1em]">
                  {content.reserveIntro}
                </p>

                <a href="/reservas" className="group mt-10 inline-flex items-center gap-3 sm:mt-8 sm:gap-5">
                  <span className="font-sans text-[18px] uppercase tracking-[0.12em] text-white sm:text-sm sm:tracking-[0.14em] md:text-base lg:text-2xl">
                    {content.reserveAction}
                  </span>
                  <span
                    className="relative block h-[10px] w-[72px] overflow-hidden sm:w-[100px]"
                    aria-hidden="true"
                  >
                    <svg
                      className="absolute inset-0 h-[10px] w-[72px] transform-gpu will-change-transform transition-all duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-full group-hover:opacity-0 sm:w-[100px]"
                      viewBox="0 0 100 10"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path d="M0 5H94" stroke="white" strokeWidth="1.6" strokeLinecap="round" />
                      <path d="M94 5L88 2" stroke="white" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                      <path d="M94 5L88 8" stroke="white" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    <svg
                      className="absolute inset-0 h-[10px] w-[72px] -translate-x-full opacity-0 transform-gpu will-change-transform transition-all duration-[850ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:delay-[520ms] group-hover:translate-x-0 group-hover:opacity-100 sm:w-[100px]"
                      viewBox="0 0 100 10"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path d="M0 5H94" stroke="white" strokeWidth="1.6" strokeLinecap="round" />
                      <path d="M94 5L88 2" stroke="white" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                      <path d="M94 5L88 8" stroke="white" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                </a>
              </motion.div>
            </motion.div>
          </motion.div>
        </motion.section>

      </div>

      <div className="relative z-[3] h-10 -mb-10 rounded-b-[42px] bg-[#F6F0E4] sm:rounded-b-[30px] lg:h-12 lg:-mb-12 lg:rounded-b-[36px]" />
      <Footer />
    </main>
  );
}








