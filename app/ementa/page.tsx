"use client";

import { useMemo, useState } from "react";
import { useMotionValue, useMotionValueEvent, useScroll } from "framer-motion";
import Navbar from "@/components/Navbar";
import { useSiteLanguage } from "@/hooks/useSiteLanguage";

type MenuGroup = "main" | "wines";

type LocalizedText = {
  pt: string;
  en: string;
};

type MenuItem = {
  name: LocalizedText;
  desc?: LocalizedText;
};

type MenuSection = {
  id: string;
  title: LocalizedText;
  group: MenuGroup;
  items: MenuItem[];
};

const localizeMenuText = (value: LocalizedText, language: "pt" | "en") => value[language];

const MENU_SECTIONS: MenuSection[] = [
  {
    id: "para-comecar",
    title: { pt: "Para começar", en: "To start" },
    group: "main",
    items: [
      {
        name: {
          pt: "Pão rústico, manteiga aromatizada e azeitonas temperadas",
          en: "Rustic bread, herb butter, and seasoned olives",
        },
      },
      {
        name: { pt: "Pimentos padrón com flor de sal", en: "Padron peppers with sea salt flakes" },
      },
      {
        name: { pt: "Batatas bravas Boralá", en: "Boralá patatas bravas" },
      },
      {
        name: { pt: "Cogumelos salteados com alho e ervas", en: "Sauteed mushrooms with garlic and herbs" },
      },
    ],
  },
  {
    id: "tapas-petiscos",
    title: { pt: "Tapas & petiscos", en: "Tapas & small bites" },
    group: "main",
    items: [
      {
        name: { pt: "Bolinhas de alheira com maionese de mostarda e mel", en: "Alheira bites with mustard and honey mayo" },
      },
      {
        name: { pt: "Croquetes de novilho com mostarda antiga", en: "Veal croquettes with wholegrain mustard" },
      },
      {
        name: { pt: "Ovos rotos com presunto crocante", en: "Huevos rotos with crispy ham" },
      },
      {
        name: { pt: "Pica-pau do lombo com pickles caseiros", en: "Pork tenderloin pica-pau with homemade pickles" },
      },
      {
        name: { pt: "Mini pregos em bolo do caco", en: "Mini pregos on bolo do caco bread" },
      },
      {
        name: { pt: "Tábua de queijos e enchidos", en: "Cheese and cured meats board" },
      },
    ],
  },
  {
    id: "do-mar",
    title: { pt: "Do mar", en: "From the sea" },
    group: "main",
    items: [
      {
        name: { pt: "Camarão ao alho e malagueta", en: "Garlic and chili shrimp" },
      },
      {
        name: { pt: "Lulas crocantes com maionese cítrica", en: "Crispy squid with citrus mayo" },
      },
      {
        name: { pt: "Mexilhão salteado em vinho branco e alho", en: "Sauteed mussels in white wine and garlic" },
      },
      {
        name: { pt: "Bacalhau desfiado com grão crocante e ervas", en: "Shredded cod with crispy chickpeas and herbs" },
      },
      {
        name: { pt: "Polvo à galega em versão petisco", en: "Galician-style octopus, tapas version" },
      },
    ],
  },
  {
    id: "para-partilhar",
    title: { pt: "Para partilhar", en: "To share" },
    group: "main",
    items: [
      {
        name: { pt: "Tábua Boralá", en: "Boralá board" },
        desc: {
          pt: "Seleção de queijos, enchidos, azeitonas, compota e pão rústico",
          en: "Selection of cheeses, cured meats, olives, jam, and rustic bread",
        },
      },
      {
        name: { pt: "Petiscada do Mar", en: "Sea sharing board" },
        desc: {
          pt: "Camarão ao alho, lulas crocantes e mexilhão salteado",
          en: "Garlic shrimp, crispy squid, and sauteed mussels",
        },
      },
      {
        name: { pt: "Petiscada da Casa", en: "House sharing board" },
        desc: {
          pt: "Bolinhas de alheira, croquetes, ovos rotos e pica-pau",
          en: "Alheira bites, croquettes, huevos rotos, and pica-pau",
        },
      },
    ],
  },
  {
    id: "sobremesas",
    title: { pt: "Sobremesas", en: "Desserts" },
    group: "main",
    items: [
      {
        name: { pt: "Brownie morno com gelado de baunilha", en: "Warm brownie with vanilla ice cream" },
      },
      {
        name: { pt: "Cheesecake de limão", en: "Lemon cheesecake" },
      },
      {
        name: { pt: "Mousse de chocolate com flor de sal", en: "Chocolate mousse with sea salt flakes" },
      },
      {
        name: { pt: "Pão de ló com gelado de limão", en: "Sponge cake with lemon ice cream" },
      },
    ],
  },
  {
    id: "bebidas",
    title: { pt: "Bebidas", en: "Drinks" },
    group: "wines",
    items: [
      {
        name: { pt: "Sangria branca", en: "White sangria" },
      },
      {
        name: { pt: "Sangria de frutos vermelhos", en: "Red berry sangria" },
      },
      {
        name: { pt: "Sangria de maracujá", en: "Passion fruit sangria" },
      },
      {
        name: { pt: "Vinho da casa", en: "House wine" },
      },
      {
        name: { pt: "Cerveja", en: "Beer" },
      },
      {
        name: { pt: "Água", en: "Water" },
      },
      {
        name: { pt: "Refrigerantes", en: "Soft drinks" },
      },
      {
        name: { pt: "Café", en: "Coffee" },
      },
    ],
  },
];

function MenuArticle({ section, language }: { section: MenuSection; language: "pt" | "en" }) {
  return (
    <article id={section.id} className="scroll-mt-40 pt-6 md:pt-7">
      <h2 className="font-serif text-5xl leading-none text-[#121212] md:text-[4.3rem]">
        {localizeMenuText(section.title, language)}
      </h2>
      <ul className="mt-8">
        {section.items.map((item, index) => (
          <li
            key={`${section.id}-${localizeMenuText(item.name, language)}-${index}`}
            className="flex items-center justify-between border-b border-[#C9B07A] py-[1.04em]"
          >
            <div className="w-full md:w-[70%]">
              <p className="font-manifesto font-medium text-[1.58em] leading-[1.14] tracking-[0.002em] text-[#141414] antialiased [text-rendering:geometricPrecision] md:text-[1.72em]">
                {localizeMenuText(item.name, language)}
              </p>
              {item.desc && (
                <p className="mt-[4px] font-manifesto text-[1.08em] leading-[1.48] text-[#1e1e1e] md:text-[1.18em]">
                  {localizeMenuText(item.desc, language)}
                </p>
              )}
            </div>
            <span aria-hidden="true" className="select-none text-transparent">
              .
            </span>
          </li>
        ))}
      </ul>
    </article>
  );
}

export default function EmentaPage() {
  const { language } = useSiteLanguage("pt");
  const [activeGroup, setActiveGroup] = useState<MenuGroup>("main");
  const [headerVisible, setHeaderVisible] = useState(true);

  const firstSectionIdByGroup = useMemo(
    () =>
      MENU_SECTIONS.reduce(
        (acc, section) => {
          if (!acc[section.group]) {
            acc[section.group] = section.id;
          }
          return acc;
        },
        {} as Record<MenuGroup, string>
      ),
    []
  );

  const sections = useMemo(
    () => MENU_SECTIONS.filter((section) => section.group === activeGroup),
    [activeGroup]
  );

  const [activeCategory, setActiveCategory] = useState<string>(firstSectionIdByGroup.main);
  const headerBackground = useMotionValue("rgba(247,243,238,1)");
  const headerColor = useMotionValue("#111111");
  const { scrollY } = useScroll();

  const content =
    language === "pt"
      ? {
          intro:
            "Descubra os sabores que tornam cada petisco mais especial e cada momento mais memorável.\nEscolha as tapas que mais o conquistam e viva a experiência sem pressa.\nNo Boralá, cada visita sabe melhor.",
          mainMenu: "PETISCOS & PRATOS",
          bar: "BEBIDAS",
        }
      : {
          intro:
            "Discover a menu designed for sharing, with tapas, small bites, and bold flavors.\nChoose your favorites and enjoy every moment at your own pace.\nAt Boralá, every visit makes you want to come back.",
          mainMenu: "FOOD",
          bar: "DRINKS",
        };

  const renderIntroLines = (keyPrefix: string, lineClassName = "") => (
    <>
      {content.intro.split("\n").map((line, index) => (
        <span key={`${keyPrefix}-${index}`} className={`block ${lineClassName}`.trim()}>
          {line}
        </span>
      ))}
    </>
  );

  const groupTabs: Array<{ group: MenuGroup; label: string }> = [
    { group: "main", label: content.mainMenu },
    { group: "wines", label: content.bar },
  ];

  const handleGroupChange = (group: MenuGroup) => {
    setActiveGroup(group);
    setActiveCategory(firstSectionIdByGroup[group] ?? "");
  };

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

  return (
    <main className="min-h-screen bg-[#F6F0E4]">
      <Navbar
        headerBackground={headerBackground}
        headerColor={headerColor}
        headerVisible={headerVisible}
        showCenteredLogo={true}
      />

      <section className="bg-[#F6F0E4] px-4 pb-24 pt-28 md:px-6 md:pt-44 lg:pt-44">
        <div className="mx-auto max-w-[1560px]">
          <div className="mx-auto max-w-5xl pb-6 pt-0 text-center md:py-0">
            <p className="mx-auto max-w-4xl whitespace-normal text-[15px] leading-[1.5] text-[#1a1a1a] sm:hidden">
              {renderIntroLines("intro-mobile")}
            </p>
            <p className="mx-auto hidden text-center text-lg leading-relaxed text-[#1a1a1a] sm:block md:text-[1.55rem]">
              {renderIntroLines("intro-desktop", "lg:whitespace-nowrap")}
            </p>
          </div>

          <div className="space-y-2 md:hidden">
            <div className="overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              <div className="flex min-w-max items-end gap-5 border-b border-[#C9B07A] pr-6">
                {groupTabs.map((tab) => (
                  <button
                    key={tab.group}
                    type="button"
                    onClick={() => handleGroupChange(tab.group)}
                    className={`-mb-px shrink-0 whitespace-nowrap border-b-[4px] pb-2 text-center text-[1rem] font-medium leading-none transition-none ${
                      activeGroup === tab.group
                        ? "border-[#B8913F] text-[#B8913F] font-semibold"
                        : "border-transparent text-[#595959] font-medium"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            {sections.length > 1 && (
              <div className="mt-0.5 overflow-x-auto snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                <div className="flex min-w-max items-end gap-6 border-b border-[#C9B07A] pr-8">
                  {sections.map((section) => (
                    <a
                      key={section.id}
                      href={`#${section.id}`}
                      onClick={() => setActiveCategory(section.id)}
                      className={`snap-start whitespace-nowrap pb-[8px] text-[0.89rem] font-medium leading-none tracking-[0.001em] ${
                        activeCategory === section.id
                          ? "border-b-[4px] border-[#B8913F] text-[#111111] font-semibold"
                          : "text-[#444444]"
                      }`}
                    >
                      {localizeMenuText(section.title, language)}
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="mt-10 hidden md:block">
            <div className="flex flex-nowrap gap-6 md:gap-16">
              {groupTabs.map((tab) => (
                <button
                  key={tab.group}
                  type="button"
                  onClick={() => handleGroupChange(tab.group)}
                  className={`-mb-px shrink-0 whitespace-nowrap border-b-[5px] pb-3.5 text-xl font-medium transition-none md:min-w-[230px] md:pb-5 md:text-[2.35rem] ${
                    activeGroup === tab.group
                      ? "border-b-[6px] border-[#B8913F] text-[#B8913F] font-semibold"
                      : "border-transparent text-[#595959] font-medium"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
            <div className="h-px w-full bg-[#C9B07A]" />
          </div>

          {sections.length > 1 && (
            <div className="hidden pb-1 pt-2 md:block md:py-4">
              <div className="overflow-x-auto md:overflow-visible [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                <div className="flex min-w-max items-end gap-5 border-b border-[#C9B07A] pb-[1px] md:min-w-0 md:flex-wrap md:gap-12 md:border-b-0 md:pb-0">
                  {sections.map((section) => (
                    <a
                      key={section.id}
                      href={`#${section.id}`}
                      onClick={() => setActiveCategory(section.id)}
                      className={`whitespace-nowrap pb-[7px] text-[0.83rem] font-medium leading-none tracking-[0.005em] md:pb-2 md:text-[1.15rem] ${
                        activeCategory === section.id
                          ? "border-b-[4px] border-[#B8913F] text-[#111111] font-semibold"
                          : "text-[#444444]"
                      }`}
                    >
                      {localizeMenuText(section.title, language)}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          )}

          <div>
            {sections.map((section) => (
              <MenuArticle key={section.id} section={section} language={language} />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

