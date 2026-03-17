"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useSiteLanguage } from "@/hooks/useSiteLanguage";
import { useMotionValueEvent, useScroll } from "framer-motion";
import { useState } from "react";

export default function ReservasClient() {
  const { language } = useSiteLanguage("pt");
  const [headerVisible, setHeaderVisible] = useState(true);
  const { scrollY } = useScroll();
  const mapsUrl =
    "https://www.google.com/maps/place//data=!4m2!3m1!1s0xd24490045ea5891:0xeef4dedbe1dd3c1c?sa=X&ved=1t:8290&ictx=111";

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
          title: "Reservas",
          subtitle:
            "Preencha o pedido abaixo. Em caso de urgência, contacte-nos diretamente por telefone.",
          formName: "Nome",
          formPhone: "Telefone",
          formEmail: "Email",
          formGuests: "Número de Pessoas",
          formDate: "Data",
          formTime: "Hora",
          formNotes: "Observações",
          formSelect: "Selecione",
          lunch: "Almoço",
          dinner: "Jantar",
          send: "Enviar",
          directContacts: "Contactos",
          phone: "Telefone",
          email: "E-mail",
          address: "Morada",
          openingHours: "Horário",
          scheduleLines: [
            "Segunda a Quarta",
            "12:00-15:00, 19:00-22:00",
            "Sexta a Domingo",
            "12:00-15:00, 19:00-22:00",
            "Quinta",
            "Encerrado",
          ],
          city: "Aguçadoura",
        }
      : {
          title: "Reservations",
          subtitle:
            "Fill in the request form below. For urgent requests, please contact us directly by phone.",
          formName: "Name",
          formPhone: "Phone",
          formEmail: "Email",
          formGuests: "Number of Guests",
          formDate: "Date",
          formTime: "Time",
          formNotes: "Notes",
          formSelect: "Select",
          lunch: "Lunch",
          dinner: "Dinner",
          send: "Send",
          directContacts: "Direct Contacts",
          phone: "Phone",
          email: "E-mail",
          address: "Address",
          openingHours: "Opening Hours",
          scheduleLines: [
            "Monday to Wednesday",
            "12:00-15:00, 19:00-22:00",
            "Friday to Sunday",
            "12:00-15:00, 19:00-22:00",
            "Thursday",
            "Closed",
          ],
          city: "Aguçadoura",
        };

  return (
    <main className="min-h-screen bg-[#F6F0E4] text-[#111111]">
      <Navbar
        headerBackground="rgba(247,243,238,1)"
        headerColor="#111111"
        headerVisible={headerVisible}
        showCenteredLogo={true}
        showReservationsButton={false}
      />

      <section className="px-6 pb-4 pt-28 sm:px-10 sm:pb-14 sm:pt-40 lg:px-16 lg:pb-4">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-6">
          <h1 className="max-w-4xl font-serif text-5xl leading-[0.94] tracking-[-0.04em] sm:text-6xl lg:text-7xl">
            {content.title}
          </h1>
          <p className="max-w-2xl font-sans text-sm leading-relaxed text-black/75 sm:text-base">
            {content.subtitle}
          </p>
        </div>
      </section>

      <section className="px-6 pb-14 pt-4 sm:px-10 sm:py-16 lg:px-16 lg:pb-20 lg:pt-4">
        <div className="mx-auto grid w-full max-w-6xl gap-10 lg:grid-cols-[1.45fr_1fr] lg:gap-16">
          <form
            action="mailto:costaetorres2024@hotmail.com"
            method="post"
            encType="text/plain"
            className="rounded-[28px] border border-[#D9CCB5] bg-[#FBF8F1] p-6 sm:p-8"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="flex flex-col gap-2">
                <span className="font-sans text-xs uppercase tracking-[0.08em] text-[#7A674B]">
                  {content.formName}
                </span>
                <input
                  name="name"
                  required
                  className="h-11 rounded-md border border-[#CFC2A8] bg-[#FFFDF8] px-3 text-sm text-[#2A241F] outline-none transition-colors focus:border-[#CFC2A8]"
                />
              </label>

              <label className="flex flex-col gap-2">
                <span className="font-sans text-xs uppercase tracking-[0.08em] text-[#7A674B]">
                  {content.formPhone}
                </span>
                <input
                  name="phone"
                  required
                  className="h-11 rounded-md border border-[#CFC2A8] bg-[#FFFDF8] px-3 text-sm text-[#2A241F] outline-none transition-colors focus:border-[#CFC2A8]"
                />
              </label>

              <label className="flex flex-col gap-2">
                <span className="font-sans text-xs uppercase tracking-[0.08em] text-[#7A674B]">
                  {content.formEmail}
                </span>
                <input
                  type="email"
                  name="email"
                  required
                  className="h-11 rounded-md border border-[#CFC2A8] bg-[#FFFDF8] px-3 text-sm text-[#2A241F] outline-none transition-colors focus:border-[#CFC2A8]"
                />
              </label>

              <label className="flex flex-col gap-2">
                <span className="font-sans text-xs uppercase tracking-[0.08em] text-[#7A674B]">
                  {content.formGuests}
                </span>
                <input
                  type="number"
                  min={1}
                  max={20}
                  defaultValue={2}
                  name="guests"
                  required
                  className="h-11 rounded-md border border-[#CFC2A8] bg-[#FFFDF8] px-3 text-sm text-[#2A241F] outline-none transition-colors focus:border-[#CFC2A8]"
                />
              </label>

              <label className="flex flex-col gap-2">
                <span className="font-sans text-xs uppercase tracking-[0.08em] text-[#7A674B]">
                  {content.formDate}
                </span>
                <input
                  type="date"
                  name="date"
                  required
                  className="h-11 rounded-md border border-[#CFC2A8] bg-[#FFFDF8] px-3 text-sm text-[#2A241F] outline-none transition-colors focus:border-[#CFC2A8]"
                />
              </label>

              <label className="flex flex-col gap-2">
                <span className="font-sans text-xs uppercase tracking-[0.08em] text-[#7A674B]">
                  {content.formTime}
                </span>
                <select
                  name="time"
                  required
                  className="h-11 rounded-md border border-[#CFC2A8] bg-[#FFFDF8] px-3 text-sm text-[#2A241F] outline-none transition-colors focus:border-[#CFC2A8]"
                  defaultValue=""
                >
                  <option value="" disabled>
                    {content.formSelect}
                  </option>
                  <optgroup label={content.lunch}>
                    <option value="12:30">12:30</option>
                    <option value="13:00">13:00</option>
                    <option value="13:30">13:30</option>
                    <option value="14:00">14:00</option>
                    <option value="14:30">14:30</option>
                  </optgroup>
                  <optgroup label={content.dinner}>
                    <option value="19:30">19:30</option>
                    <option value="20:00">20:00</option>
                    <option value="20:30">20:30</option>
                    <option value="21:00">21:00</option>
                    <option value="21:30">21:30</option>
                  </optgroup>
                </select>
              </label>
            </div>

            <label className="mt-5 flex flex-col gap-2">
              <span className="font-sans text-xs uppercase tracking-[0.08em] text-[#7A674B]">
                {content.formNotes}
              </span>
              <textarea
                name="notes"
                rows={5}
                className="resize-y rounded-md border border-[#CFC2A8] bg-[#FFFDF8] px-3 py-2 text-sm text-[#2A241F] outline-none transition-colors focus:border-[#CFC2A8]"
              />
            </label>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <button
                type="submit"
                className="inline-flex h-11 items-center justify-center rounded-sm bg-[#D1C5AB] px-8 font-sans text-[13px] font-semibold uppercase tracking-[0.08em] text-[#111111] transition-colors hover:bg-[#c4b89e]"
              >
                {content.send}
              </button>
            </div>
          </form>

          <aside className="rounded-[28px] border border-[#D9CCB5] bg-[#FBF8F1] p-6 sm:p-8">
            <h2 className="font-serif text-3xl tracking-[-0.03em] sm:text-4xl">{content.directContacts}</h2>
            <div className="mt-6 space-y-6 text-sm leading-relaxed text-black/80">
              <div>
                <p className="font-sans text-xs uppercase tracking-[0.08em] text-[#7A674B]">{content.phone}</p>
                <a
                  href="tel:+351911799433"
                  className="mt-1 block text-base text-black underline underline-offset-4"
                >
                  +351 911 799 433
                </a>
              </div>
              <div>
                <p className="font-sans text-xs uppercase tracking-[0.08em] text-[#7A674B]">{content.email}</p>
                <a
                  href="mailto:costaetorres2024@hotmail.com"
                  className="mt-1 block text-base text-black underline underline-offset-4"
                >
                  costaetorres2024@hotmail.com
                </a>
              </div>
              <div>
                <p className="font-sans text-xs uppercase tracking-[0.08em] text-[#7A674B]">{content.address}</p>
                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 block text-base text-black underline underline-offset-4"
                >
                  R. da Praia 482
                  <br />
                  4495-031 {content.city}
                </a>
              </div>
              <div>
                <p className="font-sans text-xs uppercase tracking-[0.08em] text-[#7A674B]">{content.openingHours}</p>
                <div className="mt-1 space-y-1 text-base text-black">
                  {content.scheduleLines.map((line, index) => (
                    <p key={`${line}-${index}`}>{line}</p>
                  ))}
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <div className="relative z-[3] h-10 -mb-10 rounded-b-[42px] bg-[#F6F0E4] sm:rounded-b-[30px] lg:h-12 lg:-mb-12 lg:rounded-b-[36px]" />
      <Footer />
    </main>
  );
}



