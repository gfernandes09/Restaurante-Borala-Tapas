"use client";

import { Clock, Facebook, Instagram, MapPin, Phone } from "lucide-react";
import { useSiteLanguage } from "@/hooks/useSiteLanguage";

export default function Footer() {
  const { language } = useSiteLanguage("pt");
  const mapsUrl =
    "https://www.google.com/maps/place//data=!4m2!3m1!1s0xd24490045ea5891:0xeef4dedbe1dd3c1c?sa=X&ved=1t:8290&ictx=111";

  const content =
    language === "pt"
      ? {
          description: "Tapas e petiscos servidos com sabor, partilha e identidade junto ao mar.",
          contacts: "Contactos",
          openingHours: "Horário",
          followUs: "Siga-nos",
          schedule: [
            { day: "Segunda a Quarta", hours: "12:00-15:00, 19:00-22:00" },
            { day: "Sexta a Domingo", hours: "12:00-15:00, 19:00-22:00" },
            { day: "Quinta", hours: "Encerrado" },
          ],
          privacyPolicy: "Política de Privacidade",
          instagramAria: "Instagram",
          facebookAria: "Facebook",
        }
      : {
          description: "Traditional Portuguese homemade cuisine with flavor and tradition in the heart of Lisbon.",
          contacts: "Contacts",
          openingHours: "Opening Hours",
          followUs: "Follow Us",
          schedule: [
            { day: "Monday to Wednesday", hours: "12:00-15:00, 19:00-22:00" },
            { day: "Friday to Sunday", hours: "12:00-15:00, 19:00-22:00" },
            { day: "Thursday", hours: "Closed" },
          ],
          privacyPolicy: "Política de Privacidade",
          instagramAria: "Instagram",
          facebookAria: "Facebook",
        };

  return (
    <footer id="contactos" className="relative overflow-hidden bg-[#1A1A1A] font-sans text-[#C7B99B]">
      <div className="relative z-[1] pb-10 pt-24 sm:pb-12 sm:pt-28 lg:pb-14 lg:pt-32">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 md:px-10 lg:px-16">
          <div className="mb-10 flex flex-col justify-between gap-10 sm:mb-12 sm:gap-12 lg:mb-14 lg:flex-row lg:gap-10">
            <div className="max-w-sm">
              <a
                href="/"
                aria-label="Go to homepage"
                className="mb-7 inline-block sm:mb-8"
              >
                <span className="inline-flex items-center justify-center bg-[#1A1A1A] px-1 py-0.5">
                  <img
                    src="/Logo.avif?v=20260317"
                    alt="Boralá Tapas & Petiscos"
                    className="h-32 w-auto object-contain sm:h-36 lg:h-44 xl:h-48"
                  />
                </span>
              </a>
              <p className="text-[0.98rem] font-medium leading-[1.7] text-[#C7B99B] sm:text-[1.04rem] lg:text-[1.08rem]">
                {content.description}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 sm:gap-12 lg:grid-cols-3 lg:gap-14">
              <div>
                <h4 className="mb-5 font-sans text-[14px] font-semibold uppercase tracking-[0.06em] text-[#E7DCC2] sm:mb-6 sm:text-[15px]">
                  {content.contacts}
                </h4>
                <ul className="space-y-4 text-[16px] leading-[1.7] sm:space-y-5 sm:text-[17px] sm:leading-[1.74]">
                  <li className="grid grid-cols-[18px_1fr] items-start gap-3">
                    <span className="flex h-[1.75em] items-center">
                      <MapPin size={17} className="shrink-0 text-[#C7B99B]" />
                    </span>
                    <a
                      href={mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="leading-[1.75] text-[#C7B99B]"
                    >
                      R. da Praia 482
                      <br />
                      4495-031 Aguçadoura
                    </a>
                  </li>
                  <li className="grid grid-cols-[18px_1fr] items-start gap-3">
                    <span className="flex h-[1.75em] items-center">
                      <Phone size={17} className="shrink-0 text-[#C7B99B]" />
                    </span>
                    <a
                      href="tel:+351911799433"
                      className="rounded-sm leading-[1.75] text-[#C7B99B] transition-colors duration-500 hover:text-[#E7DCC2] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E7DCC2]"
                    >
                      +351 911 799 433
                    </a>
                  </li>
                </ul>
              </div>

              <div>
                <h4 className="mb-5 font-sans text-[14px] font-semibold uppercase tracking-[0.06em] text-[#E7DCC2] sm:mb-6 sm:text-[15px]">
                  {content.openingHours}
                </h4>
                <ul className="space-y-3 text-[15px] leading-[1.6] sm:text-[16px]">
                  {content.schedule.map((item) => (
                    <li key={item.day} className="grid grid-cols-[18px_1fr] items-start gap-3">
                      <span className="flex h-[1.55em] items-center">
                        <Clock size={15} className="shrink-0 text-[#C7B99B]" />
                      </span>
                      <div className="leading-[1.45]">
                        <span className="block text-[#C7B99B]">{item.day}</span>
                        <span className="mt-1 block text-[#C7B99B]">{item.hours}</span>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="mb-5 font-sans text-[14px] font-semibold uppercase tracking-[0.06em] text-[#E7DCC2] sm:mb-6 sm:text-[15px]">
                  {content.followUs}
                </h4>
                <div className="mb-6 flex gap-4">
                  <a
                    href="https://www.instagram.com/boralatapas/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={content.instagramAria}
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-[#C7B99B]/50 text-[#C7B99B] transition-colors duration-500 hover:border-[#E7DCC2] hover:text-[#E7DCC2] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E7DCC2]"
                  >
                    <Instagram size={16} />
                  </a>
                  <a
                    href="https://www.facebook.com/p/Boral%C3%A1-Tapas-e-Petiscos-61567686883581/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={content.facebookAria}
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-[#C7B99B]/50 text-[#C7B99B] transition-colors duration-500 hover:border-[#E7DCC2] hover:text-[#E7DCC2] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E7DCC2]"
                  >
                    <Facebook size={16} />
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col items-center justify-between gap-3 pt-6 sm:flex-row sm:pt-7">
            <p className="text-[13px] font-medium uppercase tracking-[0.09em] text-[#E7DCC2] sm:text-[14px] sm:tracking-[0.1em]">
              &copy; 2026 Boralá Tapas & Petiscos
            </p>
            <div className="flex items-center gap-4">
              <a
                href="/politica-de-privacidade"
                className="text-[13px] font-medium uppercase tracking-[0.09em] text-[#E7DCC2] underline-offset-4 hover:text-[#C7B99B] hover:underline sm:text-[14px] sm:tracking-[0.1em]"
              >
                {content.privacyPolicy}
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}






