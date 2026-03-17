"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { useSiteLanguage } from "@/hooks/useSiteLanguage";

export default function RistoranteSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const galleryRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-60px" });
  const { language } = useSiteLanguage("pt");

  const content =
    language === "pt"
      ? {
          title: "Boralá",
          paragraph:
            "No Boralá, tapas e petiscos são servidos com identidade, num ambiente onde o sabor, a partilha e a atenção ao detalhe fazem parte da experiência. Cada prato é pensado para despertar o apetite e convidar a ficar.",
          paragraph2:
            "Num espaço moderno, acolhedor e feito para bons momentos, a boa comida encontra a boa companhia de forma natural. Entre sabores marcantes, convívio e um ambiente envolvente, cada visita deixa vontade de voltar.",
          previousImage: "Ver imagem anterior",
          nextImage: "Ver imagem seguinte",
          slideAlt1: "Prato de risotto servido na sala",
          slideAlt2: "Interior elegante do restaurante",
          slideAlt3: "Prato principal de polvo",
          slideAlt4: "Pormenor de mesa preparada",
          slideAlt5: "Ambiente do restaurante",
          slideAlt6: "Detalhe gastronómico da casa",
          slideAlt7: "Especialidade da casa",
          slideAlt8: "Prato para partilhar",
          slideAlt9: "Composição gastronómica da casa",
        }
      : {
          title: "Boralá",
          paragraph:
            "At Parce Que, Portuguese tradition finds a new expression through a contemporary approach and delicate French references. Each dish is designed to highlight flavor, balance, and the experience of everyone at the table.",
          paragraph2:
            "In an elegant and welcoming space, great food meets the right atmosphere to be enjoyed without rush. Between thoughtful details, attentive service, and an engaging ambiance, each visit becomes a moment to remember.",
          previousImage: "View previous image",
          nextImage: "View next image",
          slideAlt1: "Risotto dish served in the dining room",
          slideAlt2: "Elegant restaurant interior",
          slideAlt3: "Signature octopus main course",
          slideAlt4: "Fully set table detail",
          slideAlt5: "Restaurant atmosphere",
          slideAlt6: "House gastronomic detail",
          slideAlt7: "House specialty",
          slideAlt8: "Sharing dish",
          slideAlt9: "House gastronomic composition",
        };

  const conceptSlides = [
    {
      src: "/1.jpg?v=20260316b",
      mobileSrc: "/1-mobile.avif?v=20260317",
      desktopSrc: "/1.avif?v=20260317b",
      alt: content.slideAlt1,
    },
    {
      src: "/2.jpg?v=20260316b",
      mobileSrc: "/2-mobile.avif?v=20260317",
      desktopSrc: "/2.avif?v=20260317b",
      alt: content.slideAlt2,
    },
    {
      src: "/3.jpg?v=20260316b",
      mobileSrc: "/3-mobile.avif?v=20260317",
      desktopSrc: "/3.avif?v=20260317b",
      alt: content.slideAlt3,
    },
    {
      src: "/4.jpg?v=20260316b",
      mobileSrc: "/4-mobile.avif?v=20260317",
      desktopSrc: "/4.avif?v=20260317b",
      alt: content.slideAlt4,
    },
    {
      src: "/5.jpg?v=20260316b",
      mobileSrc: "/5-mobile.avif?v=20260317",
      desktopSrc: "/5.avif?v=20260317b",
      alt: content.slideAlt5,
    },
    {
      src: "/6.jpg?v=20260316b",
      mobileSrc: "/6-mobile.avif?v=20260317",
      desktopSrc: "/6.avif?v=20260317b",
      alt: content.slideAlt6,
    },
  ];

  const scrollGallery = (direction: "left" | "right") => {
    const element = galleryRef.current;
    if (!element) {
      return;
    }

    const amount = element.clientWidth * 0.78;
    element.scrollBy({
      left: direction === "left" ? -amount : amount,
      behavior: "smooth",
    });
  };

  return (
    <section className="col-span-12 bg-[#F6F0E4] py-20 sm:py-24 lg:py-28">
      <motion.div
        ref={sectionRef}
        initial={{ opacity: 0, y: 50 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        className="mx-auto w-full max-w-none px-5 sm:px-8 md:px-10 lg:px-16"
      >
        <div className="max-w-[640px]">
          <h2 className="font-serif text-5xl leading-[0.9] tracking-[-0.04em] text-black sm:text-6xl md:text-7xl">
            {content.title}
          </h2>
          <p className="mt-7 max-w-[600px] font-sans text-[16px] leading-relaxed text-[#2A2A2A] sm:hidden">
            {content.paragraph}
            <br />
            <br />
            {content.paragraph2}
          </p>
          <p className="mt-7 hidden max-w-[600px] font-sans text-[16px] leading-relaxed text-[#2A2A2A] sm:block sm:text-[18px]">
            {content.paragraph}
            <br />
            <br />
            {content.paragraph2}
          </p>
        </div>

        <div className="mt-10 hidden items-center gap-3 sm:flex sm:gap-4">
          <button
            type="button"
            onClick={() => scrollGallery("left")}
            aria-label={content.previousImage}
            className="flex h-12 w-12 items-center justify-center rounded-full border border-[#B8913F] font-serif text-2xl leading-none text-black transition-colors hover:bg-[#F5F1E7] sm:h-14 sm:w-14"
          >
            <span aria-hidden="true">{"\u2190"}</span>
          </button>
          <button
            type="button"
            onClick={() => scrollGallery("right")}
            aria-label={content.nextImage}
            className="flex h-12 w-12 items-center justify-center rounded-full border border-[#B8913F] font-serif text-2xl leading-none text-black transition-colors hover:bg-[#F5F1E7] sm:h-14 sm:w-14"
          >
            <span aria-hidden="true">{"\u2192"}</span>
          </button>
        </div>

        <div
          ref={galleryRef}
          className="mt-10 touch-pan-x overflow-x-auto snap-x snap-mandatory sm:mt-8 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          <div className="flex min-w-max gap-3 pb-1 pr-5 sm:gap-6 sm:pr-8 lg:gap-8">
            {conceptSlides.map((slide) => (
              <div
                key={slide.src}
                className="w-[58vw] flex-none snap-start overflow-hidden rounded-3xl sm:w-[70vw] md:w-[56vw] lg:w-[39.5vw]"
              >
                <picture>
                  {slide.mobileSrc && <source media="(max-width: 1023px)" srcSet={slide.mobileSrc} />}
                  {slide.desktopSrc && <source media="(min-width: 1024px)" srcSet={slide.desktopSrc} />}
                  <img
                    src={slide.src}
                    alt={slide.alt}
                    className="aspect-[1.24/1] h-auto w-full object-cover"
                  />
                </picture>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}

