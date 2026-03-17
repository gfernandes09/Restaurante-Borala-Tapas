"use client";

import CircularText from "@/components/CircularText";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { useSiteLanguage } from "@/hooks/useSiteLanguage";
import { useMotionValueEvent, useScroll } from "framer-motion";
import { useState } from "react";

export default function ContactosClient() {
  const { language } = useSiteLanguage("pt");
  const [headerVisible, setHeaderVisible] = useState(true);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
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

  const content =
    language === "pt"
      ? {
          headingA: "Queremos que a sua visita atinja todas as notas na perfeição.",
          headingB:
            "Partilhe as suas dúvidas, questões e pedidos connosco. Para reservas existentes, contacte-nos por telefone.",
          contacts: "Contactos",
          address: "Morada",
          firstName: "Nome",
          lastName: "Apelido",
          phone: "Contacto telefónico (opcional)",
          email: "Email",
          message: "A sua mensagem",
          messagePlaceholder: "Escreva aqui a sua mensagem",
          consent: "Aceito ser contactado para comunicações de marketing.",
          response: "Responderemos com a maior brevidade possível.",
          send: "ENVIAR",
          city: "Lisboa",
          imageAlt: "Interior acolhedor de restaurante",
          ringText: "contactar boralá\u00A0-\u00A0contactar boralá\u00A0-\u00A0",
          ringTextMobile: "contactar boralá - contactar boralá -",
        }
      : {
          headingA: "We want your visit to hit every note perfectly.",
          headingB:
            "Share your questions and requests with us. For existing reservations, please contact us by phone.",
          contacts: "Contacts",
          address: "Address",
          firstName: "First name",
          lastName: "Last name",
          phone: "Phone contact (optional)",
          email: "Email",
          message: "Your message",
          messagePlaceholder: "Write your message here",
          consent: "I agree to be contacted for marketing communications.",
          response: "We will reply as soon as possible.",
          send: "SEND",
          city: "Lisbon",
          imageAlt: "Warm restaurant interior",
          ringText: "contactar boralá\u00A0-\u00A0contactar boralá\u00A0-\u00A0",
          ringTextMobile: "contactar boralá - contactar boralá -",
        };

  return (
    <main className="min-h-screen bg-[#F6F0E4] text-[#222222]">
      <Navbar
        headerBackground="rgba(247,243,238,1)"
        headerColor="#1d1d1d"
        headerVisible={headerVisible}
        showCenteredLogo={true}
        hideOnScrollMobile={true}
      />

      <section className="px-6 pb-16 pt-28 sm:px-10 sm:pb-20 sm:pt-32 lg:px-20 lg:pb-24 lg:pt-40">
        <div className="mx-auto grid w-full max-w-[1520px] gap-16 lg:grid-cols-[1fr_1.1fr] lg:gap-24">
          <div className="flex flex-col gap-12 lg:gap-20">
            <div className="mx-auto block lg:hidden">
              <div className="relative h-[264px] w-[264px]">
                <CircularText
                  text={content.ringTextMobile}
                  size={264}
                  fontSize={14.6}
                  letterSpacing="0.08em"
                  pathRadius={88}
                  fitToPath={true}
                  pathFillRatio={0.992}
                  fontWeight={700}
                  fontFamily="var(--font-bodoni), Cormorant Garamond, Georgia, serif"
                  className="absolute inset-0 opacity-95"
                />
                <div className="absolute left-1/2 top-1/2 h-[208px] w-[208px] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-full">
                  <img
                    src="/contactos-restaurant.jpg"
                    alt={content.imageAlt}
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 sm:gap-x-12 sm:gap-y-14">
              <div>
                <h2
                  className="font-serif text-[2.9rem] leading-none tracking-[-0.02em] text-[#B8913F] font-semibold"
                  style={{ textShadow: "0 0 0.45px rgba(184, 145, 63, 0.45)" }}
                >
                  {content.contacts}
                </h2>
                <div className="mt-5 space-y-3 font-sans text-[1.08rem] leading-relaxed text-[#515151]">
                  <a href="tel:+351911799433" className="block underline underline-offset-4">
                    +351 911 799 433
                  </a>
                  <a href="mailto:costaetorres2024@hotmail.com" className="block underline underline-offset-4">
                    costaetorres2024@hotmail.com
                  </a>
                </div>
              </div>

              <div>
                <h2
                  className="font-serif text-[2.9rem] leading-none tracking-[-0.02em] text-[#B8913F] font-semibold"
                  style={{ textShadow: "0 0 0.45px rgba(184, 145, 63, 0.45)" }}
                >
                  {content.address}
                </h2>
                <a
                  href="https://www.google.com/maps/place//data=!4m2!3m1!1s0xd24490045ea5891:0xeef4dedbe1dd3c1c?sa=X&ved=1t:8290&ictx=111"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 block font-sans text-[0.96rem] leading-relaxed text-[#515151] underline underline-offset-4 sm:text-[1rem]"
                >
                  R. da Praia 482, 4495-031 Aguçadoura
                </a>
              </div>
            </div>

            <div className="relative hidden h-[438px] w-[438px] lg:block">
              <CircularText
                text={content.ringText}
                size={438}
                fontSize={16}
                letterSpacing="0.31em"
                pathRadius={89}
                fitToPath={true}
                fontWeight={700}
                fontFamily="var(--font-bodoni), Cormorant Garamond, Georgia, serif"
                className="absolute inset-0 opacity-95"
              />
              <div className="absolute left-1/2 top-1/2 h-[354px] w-[354px] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-full">
                <img
                  src="/contactos-restaurant.jpg"
                  alt={content.imageAlt}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>

          <div>
            <p className="max-w-2xl font-sans text-[1.14rem] leading-[1.7] text-[#333333] sm:text-[1.25rem]">
              {content.headingA}
            </p>
            <p className="mt-5 max-w-2xl font-sans text-[1.14rem] leading-[1.7] text-[#333333] sm:text-[1.25rem]">
              {content.headingB}
            </p>

            <form
              action="mailto:costaetorres2024@hotmail.com"
              method="post"
              encType="text/plain"
              className="mt-10 lg:mt-12"
            >
              <div className="grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-2">
                <label className="block">
                  <span className="font-sans text-[13px] uppercase tracking-[0.08em] text-[#B8913F]">
                    {content.firstName}
                  </span>
                  <input
                    required
                    name="first_name"
                    className="mt-3 h-11 w-full border-b border-[#4f2419] bg-transparent font-sans text-[1.03rem] text-[#2a2a2a] outline-none"
                  />
                </label>

                <label className="block">
                  <span className="font-sans text-[13px] uppercase tracking-[0.08em] text-[#B8913F]">
                    {content.lastName}
                  </span>
                  <input
                    required
                    name="last_name"
                    className="mt-3 h-11 w-full border-b border-[#4f2419] bg-transparent font-sans text-[1.03rem] text-[#2a2a2a] outline-none"
                  />
                </label>

                <label className="block">
                  <span className="font-sans text-[13px] uppercase tracking-[0.08em] text-[#B8913F]">
                    {content.phone}
                  </span>
                  <input
                    name="phone"
                    className="mt-3 h-11 w-full border-b border-[#4f2419] bg-transparent font-sans text-[1.03rem] text-[#2a2a2a] outline-none"
                  />
                </label>

                <label className="block">
                  <span className="font-sans text-[13px] uppercase tracking-[0.08em] text-[#B8913F]">
                    {content.email}
                  </span>
                  <input
                    type="email"
                    required
                    name="email"
                    className="mt-3 h-11 w-full border-b border-[#4f2419] bg-transparent font-sans text-[1.03rem] text-[#2a2a2a] outline-none"
                  />
                </label>
              </div>

              <label className="mt-6 block">
                <span className="font-sans text-[13px] uppercase tracking-[0.08em] text-[#B8913F]">
                  {content.message}
                </span>
                <textarea
                  required
                  rows={3}
                  name="message"
                  placeholder={content.messagePlaceholder}
                  className="mt-3 w-full resize-y border-b border-[#4f2419] bg-transparent pb-1 font-sans text-[1.06rem] text-[#2a2a2a] outline-none placeholder:text-[#3a3a3a]"
                />
              </label>

              <label className="mt-5 flex items-start gap-3">
                <input
                  type="checkbox"
                  name="consent"
                  required
                  className="mt-[5px] h-3.5 w-3.5 accent-[#4f2419]"
                />
                <span className="font-sans text-[14px] text-[#5a5a5a]">{content.consent}</span>
              </label>

              <p className="mt-8 font-sans text-[1.02rem] text-[#505050]">{content.response}</p>

              <button
                type="submit"
                className="group mt-5 flex w-full items-center justify-between text-left font-serif text-[3.8rem] leading-none tracking-[-0.03em] text-[#B8913F] sm:text-[4.8rem]"
              >
                <span className="font-semibold" style={{ textShadow: "0 0 0.45px rgba(184, 145, 63, 0.45)" }}>
                  {content.send}
                </span>
                <span className="relative block h-[10px] w-[86px] shrink-0 overflow-hidden" aria-hidden="true">
                  <svg
                    className="absolute inset-0 h-[10px] w-[86px] transform-gpu will-change-transform transition-all duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-full group-hover:opacity-0"
                    viewBox="0 0 100 10"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path d="M0 5H94" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                    <path d="M94 5L88 2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M94 5L88 8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <svg
                    className="absolute inset-0 h-[10px] w-[86px] -translate-x-full opacity-0 transform-gpu will-change-transform transition-all duration-[850ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:delay-[520ms] group-hover:translate-x-0 group-hover:opacity-100"
                    viewBox="0 0 100 10"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path d="M0 5H94" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                    <path d="M94 5L88 2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M94 5L88 8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </button>
            </form>
          </div>
        </div>
      </section>

      <div className="relative z-[3] h-10 -mb-10 rounded-b-[42px] bg-[#F6F0E4] sm:rounded-b-[30px] lg:h-12 lg:-mb-12 lg:rounded-b-[36px]" />
      <Footer />
    </main>
  );
}


