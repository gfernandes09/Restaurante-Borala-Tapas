"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, MotionValue, motion } from "framer-motion";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useSiteLanguage } from "@/hooks/useSiteLanguage";

type NavbarProps = {
  headerBackground: MotionValue<string> | string;
  headerColor: MotionValue<string> | string;
  headerVisible: boolean;
  showCenteredLogo: boolean;
  showReservationsButton?: boolean;
  hideOnScrollMobile?: boolean;
};

export default function Navbar({
  headerBackground,
  headerColor,
  headerVisible,
  showCenteredLogo,
  showReservationsButton = true,
  hideOnScrollMobile = false,
}: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isMobileViewport, setIsMobileViewport] = useState(false);
  const [mobileHeaderVisible, setMobileHeaderVisible] = useState(true);
  const [introHeaderVisible, setIntroHeaderVisible] = useState(false);
  const [introAnimationDone, setIntroAnimationDone] = useState(false);
  const { language, setSiteLanguage } = useSiteLanguage("pt");
  const lastScrollYRef = useRef(0);
  const pathname = usePathname();
  const router = useRouter();
  const isHomePage = pathname === "/";
  const menuIconOnlyIntro = pathname === "/ementa" || pathname === "/reservas";
  const PENDING_ANCHOR_KEY = "pendingHomeAnchor";

  useEffect(() => {
    if (menuIconOnlyIntro) {
      setIntroHeaderVisible(true);
      setIntroAnimationDone(true);
      return;
    }

    const showTimeoutId = window.setTimeout(() => {
      setIntroHeaderVisible(true);
    }, 260);

    const doneTimeoutId = window.setTimeout(() => {
      setIntroAnimationDone(true);
    }, 2300);

    return () => {
      window.clearTimeout(showTimeoutId);
      window.clearTimeout(doneTimeoutId);
    };
  }, [menuIconOnlyIntro]);

  useEffect(() => {
    if (!menuOpen) {
      document.body.style.overflow = "";
      return;
    }

    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    if (!hideOnScrollMobile) {
      return;
    }

    const onResize = () => {
      setIsMobileViewport(window.matchMedia("(max-width: 1023px)").matches);
    };

    const onScroll = () => {
      const currentY = window.scrollY;
      const previousY = lastScrollYRef.current;

      if (currentY < 8) {
        setMobileHeaderVisible(true);
      } else if (currentY > previousY + 2) {
        setMobileHeaderVisible(false);
      } else if (currentY < previousY - 2) {
        setMobileHeaderVisible(true);
      }

      lastScrollYRef.current = currentY;
    };

    lastScrollYRef.current = window.scrollY;
    onResize();
    onScroll();
    window.addEventListener("resize", onResize);
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.removeEventListener("resize", onResize);
      window.removeEventListener("scroll", onScroll);
    };
  }, [hideOnScrollMobile]);

  const dictionary =
    language === "en"
      ? {
          menu: [
            { label: "Concept", href: "#historia", number: "01", numberSide: "left" as const },
            { label: "Menu", href: "/ementa", number: "02", numberSide: "right" as const },
            { label: "Book", href: "/reservas", number: "03", numberSide: "left" as const },
            { label: "Contacts", href: "/contactos", number: "04", numberSide: "right" as const },
          ],
          reservations: "BOOK",
          openMenu: "Open menu",
          closeMenu: "Close menu",
        }
      : {
          menu: [
            { label: "Conceito", href: "#historia", number: "01", numberSide: "left" as const },
            { label: "Ementa", href: "/ementa", number: "02", numberSide: "right" as const },
            { label: "Reservar", href: "/reservas", number: "03", numberSide: "left" as const },
            { label: "Contactos", href: "/contactos", number: "04", numberSide: "right" as const },
          ],
          reservations: "RESERVAR",
          openMenu: "Abrir menu",
          closeMenu: "Fechar menu",
        };
  const menuItems = dictionary.menu;
  const menuEase = [0.4, 0, 0.2, 1] as const;

  const menuListVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.18,
        delayChildren: 0.2,
      },
    },
  };

  const menuItemVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { duration: 0.95, ease: menuEase },
    },
  };

  const hideHeaderForMobileScroll =
    hideOnScrollMobile && isMobileViewport && !mobileHeaderVisible;
  const headerShouldShow = (headerVisible && !hideHeaderForMobileScroll) || menuOpen;
  const headerBackgroundColor = menuOpen
    ? "#1A1A1A"
    : isHomePage
      ? headerBackground
      : "#1A1A1A";
  const canRevealHeader = menuIconOnlyIntro || introHeaderVisible || menuOpen;
  const isIntroHeaderEnter =
    !introAnimationDone && headerShouldShow && canRevealHeader && !menuOpen;
  const introEase = [0.42, 0, 0.58, 1] as const;
  const menuIconIntro = {
    initial: { opacity: 0, y: -6, filter: "blur(2px)" },
    animate: { opacity: 1, y: 0, filter: "blur(0px)" },
    transition: { duration: 1.55, ease: [0.42, 0, 0.58, 1] as const, delay: 0.1 },
  };

  const handleLanguageSwitch = (nextLanguage: "pt" | "en") => {
    if (nextLanguage === language) {
      return;
    }

    setSiteLanguage(nextLanguage);
  };

  const scrollToSection = (href: string) => {
    const id = href.startsWith("#") ? href.slice(1) : href;
    const target = document.getElementById(id);

    if (!target) {
      return false;
    }

    const headerOffset = 124;
    const targetTop = target.getBoundingClientRect().top + window.scrollY - headerOffset;
    window.history.replaceState(null, "", `#${id}`);
    window.scrollTo({ top: Math.max(0, targetTop), behavior: "smooth" });
    return true;
  };

  useEffect(() => {
    if (pathname !== "/") {
      return;
    }

    const storedAnchor =
      typeof window !== "undefined" ? window.sessionStorage.getItem(PENDING_ANCHOR_KEY) : null;
    const hashFromUrl = window.location.hash;
    const nextHash = storedAnchor ?? hashFromUrl;
    if (!nextHash || !nextHash.startsWith("#")) {
      return;
    }

    let attempts = 0;
    const maxAttempts = 20;
    const tryScroll = () => {
      if (scrollToSection(nextHash)) {
        if (typeof window !== "undefined") {
          window.sessionStorage.removeItem(PENDING_ANCHOR_KEY);
        }
        return;
      }
      attempts += 1;
      if (attempts < maxAttempts) {
        window.setTimeout(tryScroll, 60);
      }
    };

    window.setTimeout(tryScroll, 40);
  }, [pathname]);

  const handleMenuAnchor = (event: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    event.preventDefault();
    setMenuOpen(false);

    if (!href.startsWith("#")) {
      window.setTimeout(() => {
        router.push(href);
      }, 30);
      return;
    }

    if (pathname !== "/") {
      if (typeof window !== "undefined") {
        window.sessionStorage.setItem(PENDING_ANCHOR_KEY, href);
      }
      window.setTimeout(() => {
        router.push("/");
      }, 30);
      return;
    }

    window.setTimeout(() => {
      scrollToSection(href);
    }, 30);
  };

  return (
    <>
      <motion.header
        className={`fixed top-0 left-0 z-50 w-full ${headerShouldShow ? "pointer-events-auto" : "pointer-events-none"}`}
        style={{ backgroundColor: headerBackgroundColor }}
        initial={menuIconOnlyIntro ? false : { opacity: 0, y: -14 }}
        animate={{
          opacity: headerShouldShow && canRevealHeader ? 1 : 0,
          y: headerShouldShow && canRevealHeader ? 0 : -22,
        }}
        transition={{
          duration: headerShouldShow ? (isIntroHeaderEnter ? 1.85 : 0.45) : 0.3,
          ease: isIntroHeaderEnter ? introEase : ([0.22, 1, 0.36, 1] as const),
          delay: isIntroHeaderEnter ? 0.05 : 0,
        }}
      >
        <div className="grid h-20 grid-cols-[72px_1fr_72px] items-center px-4 sm:h-24 sm:grid-cols-[120px_1fr_120px] sm:px-6 md:h-28 md:px-8 lg:h-32 lg:grid-cols-[220px_1fr_220px] lg:px-24">
          <motion.div style={{ color: "#F4EBDD" }} className="flex h-full translate-y-[2px] items-center justify-start">
            <motion.button
              {...(menuIconOnlyIntro ? menuIconIntro : {})}
              type="button"
              className="inline-flex items-center"
              aria-label={dictionary.openMenu}
              onClick={() => setMenuOpen(true)}
            >
              <svg
                viewBox="0 0 160 28"
                className="block h-[14px] w-[72px] origin-center scale-x-[0.82] sm:h-3 sm:w-[78px] sm:scale-x-100 lg:h-[14px] lg:w-[160px]"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path d="M0 2H160" stroke="currentColor" strokeWidth="3" />
                <path d="M0 26H160" stroke="currentColor" strokeWidth="3" />
              </svg>
            </motion.button>
          </motion.div>

          <motion.a
            href="/"
            style={{ color: "#B8913F" }}
            className={`flex h-full items-center justify-self-center select-none transition-opacity duration-300 ${
              showCenteredLogo ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
            }`}
            aria-label="Go to homepage"
          >
            <span className="inline-flex items-center justify-center px-1 py-0">
              <img
                src="/Logo.avif?v=20260317"
                alt="Boralá Tapas & Petiscos"
                className="block h-24 w-auto scale-[1.18] -translate-y-[9px] object-contain sm:h-28 sm:scale-100 sm:-translate-y-[7px] md:h-32 lg:h-40 xl:h-44"
              />
            </span>
          </motion.a>

          <div className="flex h-full translate-y-[2px] items-center justify-end">
            <motion.div
              style={{ color: "#F4EBDD" }}
              className="mr-20 hidden h-full items-center gap-5 sm:mr-24 sm:flex"
            >
              <button
                type="button"
                onClick={() => handleLanguageSwitch("pt")}
                className={`lang-switch-btn inline-flex h-7 items-center justify-center font-sans text-[12px] font-semibold tracking-[0.11em] transition-colors duration-200 ${
                  language === "pt"
                    ? "lang-switch-active text-current"
                    : "lang-switch-draw text-current/85 hover:text-current"
                }`}
                aria-pressed={language === "pt"}
              >
                <svg
                  viewBox="0 0 58 28"
                  preserveAspectRatio="none"
                  className={`lang-switch-trace ${language === "pt" ? "lang-switch-trace-static" : ""}`}
                  aria-hidden="true"
                >
                  <path
                    className="lang-switch-trace-path"
                    pathLength="100"
                    d="M5.5 14C5.5 8.1 12.2 2.4 27.3 1.9C44.7 1.4 53.3 7 52.9 14.2C52.5 21.4 43.3 26.1 27.9 26.2C13.8 26.3 5.5 20.8 5.5 14Z"
                  />
                </svg>
                <span className="relative z-[1]">PT</span>
              </button>
              <button
                type="button"
                onClick={() => handleLanguageSwitch("en")}
                className={`lang-switch-btn inline-flex h-7 items-center justify-center font-sans text-[12px] font-semibold tracking-[0.11em] transition-colors duration-200 ${
                  language === "en"
                    ? "lang-switch-active text-current"
                    : "lang-switch-draw text-current/85 hover:text-current"
                }`}
                aria-pressed={language === "en"}
              >
                <svg
                  viewBox="0 0 58 28"
                  preserveAspectRatio="none"
                  className={`lang-switch-trace ${language === "en" ? "lang-switch-trace-static" : ""}`}
                  aria-hidden="true"
                >
                  <path
                    className="lang-switch-trace-path"
                    pathLength="100"
                    d="M5.5 14C5.5 8.1 12.2 2.4 27.3 1.9C44.7 1.4 53.3 7 52.9 14.2C52.5 21.4 43.3 26.1 27.9 26.2C13.8 26.3 5.5 20.8 5.5 14Z"
                  />
                </svg>
                <span className="relative z-[1]">EN</span>
              </button>
            </motion.div>
            {showReservationsButton && (
              <Link
                href="/reservas"
                className="hidden sm:inline-flex items-center justify-center rounded-sm bg-[#D1C5AB] px-4 py-2 font-sans text-[10px] font-bold tracking-[0.18em] text-[#111111] sm:px-6 sm:py-2.5 sm:text-[11px] md:px-7 md:text-xs lg:px-8 lg:py-2.5"
              >
                {dictionary.reservations}
              </Link>
            )}
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="fixed inset-0 z-[200] bg-[#F6F0E4] text-[#111111]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.15, ease: menuEase }}
          >
            <div className="grid h-20 grid-cols-[72px_1fr_72px] items-center px-4 sm:h-24 sm:grid-cols-[120px_1fr_120px] sm:px-6 md:h-28 md:px-8 lg:h-32 lg:grid-cols-[220px_1fr_220px] lg:px-16">
              <div className="flex h-full translate-y-[2px] items-center justify-start">
                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  aria-label={dictionary.closeMenu}
                  className="relative h-10 w-10"
                >
                  <span className="absolute left-1/2 top-1/2 h-[1.5px] w-10 -translate-x-1/2 -translate-y-1/2 rotate-45 bg-[#111111]" />
                  <span className="absolute left-1/2 top-1/2 h-[1.5px] w-10 -translate-x-1/2 -translate-y-1/2 -rotate-45 bg-[#111111]" />
                </button>
              </div>

              <a href="/" className="flex h-full items-center justify-self-center" aria-label="Go to homepage">
                <span className="inline-flex items-center justify-center px-1 py-0.5">
                  <img
                    src="/Logo.avif?v=20260317"
                    alt="Boralá Tapas & Petiscos"
                    className="block h-24 w-auto scale-[1.18] -translate-y-[9px] object-contain sm:h-32 sm:scale-100 lg:h-44 xl:h-48"
                  />
                </span>
              </a>

              <div className="h-full" />
            </div>

            <div className="mx-auto flex h-[calc(100svh-5rem)] w-full max-w-6xl flex-col items-center px-6 pb-8 pt-2 sm:h-[calc(100svh-6rem)] sm:px-10 sm:pb-10 md:h-[calc(100svh-7rem)] lg:h-[calc(100svh-8rem)] lg:px-16">
              <div className="mt-2 flex items-center justify-center gap-5 sm:hidden">
                <button
                  type="button"
                  onClick={() => handleLanguageSwitch("pt")}
                  className={`lang-switch-btn inline-flex h-7 items-center justify-center font-sans text-[12px] font-semibold tracking-[0.11em] transition-colors duration-200 ${
                    language === "pt"
                      ? "lang-switch-active text-[#111111]"
                      : "lang-switch-draw text-[#111111]/80 hover:text-[#111111]"
                  }`}
                  aria-pressed={language === "pt"}
                >
                  <svg
                    viewBox="0 0 58 28"
                    preserveAspectRatio="none"
                    className={`lang-switch-trace ${language === "pt" ? "lang-switch-trace-static" : ""}`}
                    aria-hidden="true"
                  >
                    <path
                      className="lang-switch-trace-path"
                      pathLength="100"
                      d="M5.5 14C5.5 8.1 12.2 2.4 27.3 1.9C44.7 1.4 53.3 7 52.9 14.2C52.5 21.4 43.3 26.1 27.9 26.2C13.8 26.3 5.5 20.8 5.5 14Z"
                    />
                  </svg>
                  <span className="relative z-[1]">PT</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleLanguageSwitch("en")}
                  className={`lang-switch-btn inline-flex h-7 items-center justify-center font-sans text-[12px] font-semibold tracking-[0.11em] transition-colors duration-200 ${
                    language === "en"
                      ? "lang-switch-active text-[#111111]"
                      : "lang-switch-draw text-[#111111]/80 hover:text-[#111111]"
                  }`}
                  aria-pressed={language === "en"}
                >
                  <svg
                    viewBox="0 0 58 28"
                    preserveAspectRatio="none"
                    className={`lang-switch-trace ${language === "en" ? "lang-switch-trace-static" : ""}`}
                    aria-hidden="true"
                  >
                    <path
                      className="lang-switch-trace-path"
                      pathLength="100"
                      d="M5.5 14C5.5 8.1 12.2 2.4 27.3 1.9C44.7 1.4 53.3 7 52.9 14.2C52.5 21.4 43.3 26.1 27.9 26.2C13.8 26.3 5.5 20.8 5.5 14Z"
                    />
                  </svg>
                  <span className="relative z-[1]">EN</span>
                </button>
              </div>
              <nav className="mt-4 flex w-full flex-1 items-start justify-center overflow-y-auto pb-10 sm:mt-8 lg:mt-12">
                <motion.ul
                  className="w-full space-y-3 text-center sm:space-y-4"
                  variants={menuListVariants}
                  initial="hidden"
                  animate="visible"
                >
                  {menuItems.map((item) => (
                    <motion.li key={`${item.number}-${item.href}`} variants={menuItemVariants} style={{ willChange: "opacity" }}>
                      <a
                        href={item.href}
                        onClick={(event) => handleMenuAnchor(event, item.href)}
                        className="group relative z-10 inline-block bg-[#F6F0E4] px-1 font-serif text-[clamp(2.3rem,9vw,6.1rem)] uppercase leading-[0.95] tracking-[-0.015em] text-[#111111] antialiased transition-opacity duration-300 hover:opacity-75"
                      >
                        <span
                          className={`absolute top-[18%] font-sans text-sm tracking-[0.08em] text-[#6A6152] sm:text-lg ${
                            item.numberSide === "left" ? "-left-12 sm:-left-16" : "-right-12 sm:-right-16"
                          }`}
                        >
                          {item.number}
                        </span>
                        {item.label}
                      </a>
                    </motion.li>
                  ))}
                </motion.ul>
              </nav>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}










