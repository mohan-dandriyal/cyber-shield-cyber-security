
"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

import {
  motion,
  AnimatePresence,
  useReducedMotion,
  type Variants,
} from "framer-motion";

import {
  ArrowUpRight,
  ChevronRight,
  X,
  ShieldCheck,
} from "lucide-react";

import { GlobalUIData, HeaderData } from "@/types/template.type";
import BrandLogo from "./BrandLogo";

const EASE = [0.22, 1, 0.36, 1] as const;

/* Desktop Navigation Animation */
const navVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.2,
    },
  },
};

const navItemVariants: Variants = {
  hidden: {
    opacity: 0,
    y: -12,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: EASE,
    },
  },
};

/* Mobile Navigation Animation */
const mobileNavVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.07,
      delayChildren: 0.15,
    },
  },
};

const mobileItemVariants: Variants = {
  hidden: {
    opacity: 0,
    x: 30,
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.45,
      ease: EASE,
    },
  },
};

/* Digital Circuit Paths */
const headerCircuits = [
  "M0 10 H80 L100 30 H180",
  "M0 65 H120 L145 40 H220",
  "M1366 10 H1280 L1260 30 H1180",
  "M1366 65 H1240 L1215 40 H1140",
];

const mobileCircuits = [
  "M0 20 H70 L100 50 H180",
  "M0 80 H40 L80 120 H140",
  "M400 20 H330 L300 50 H240",
  "M400 100 H350 L310 140 H260",
  "M0 600 H80 L130 550 H200",
  "M400 700 H320 L280 650 H200",
];

const contactClass =
  "group relative inline-flex min-h-11 shrink-0 items-center justify-center gap-2 overflow-hidden rounded-lg border border-primary/50 bg-linear-to-br from-[#ed1111] to-[#990000] px-5 py-1 text-sm font-semibold text-white shadow-[0_4px_20px_#ff000025] transition-[border-color,box-shadow,filter] duration-300 hover:border-[#ff4545] hover:shadow-[0_0_25px_#ff000045] hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary";

export default function Header() {
  const {
    logo,
    logoAlt,
    navLinks,
    contactButton,
    navigationLabels,
  } = HeaderData;

  const sectionLinks = navLinks.filter(
    (link) => link.url !== contactButton.url
  );

  const drawerRef = useRef<HTMLDialogElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const unlockScrollRef = useRef<(() => void) | null>(null);
  const pendingNavigation = useRef<string | null>(null);

  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState(GlobalUIData.homeUrl);

  const reduceMotion = useReducedMotion();

  /* =========================================
     ACTIVE SECTION SCROLL DETECTION
  ========================================== */

  useEffect(() => {
    const links = Array.from(
      new Set([
        ...navLinks.map((link) => link.url),
        contactButton.url,
      ])
    ).filter((url) => url.startsWith("#"));

    let frameId: number | null = null;

    const handleScroll = () => {
      if (frameId !== null) return;

      frameId = window.requestAnimationFrame(() => {
        frameId = null;

        const scrollY = window.scrollY;

        setScrolled(scrollY > 20);

        const offset =
          window.innerWidth < 768 ? 90 : 130;

        const sections = links
          .map((url) => {
            const element = document.getElementById(
              url.slice(1)
            );

            if (!element) return null;

            return {
              url,
              top:
                element.getBoundingClientRect().top +
                scrollY,
            };
          })
          .filter(
            (
              section
            ): section is {
              url: string;
              top: number;
            } => section !== null
          )
          .sort((a, b) => a.top - b.top);

        const current = [...sections]
          .reverse()
          .find(
            (section) =>
              section.top <= scrollY + offset
          );

        const maxScroll =
          document.documentElement.scrollHeight -
          window.innerHeight;

        const isBottom =
          maxScroll > 0 &&
          scrollY >= maxScroll - 5;

        if (isBottom && sections.length > 0) {
          setActive(
            sections[sections.length - 1].url
          );
        } else {
          setActive(current?.url ?? GlobalUIData.homeUrl);
        }
      });
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    window.addEventListener("resize", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);

      if (frameId !== null) {
        window.cancelAnimationFrame(frameId);
      }
    };
  }, [navLinks, contactButton.url]);

  /* =========================================
     CLOSE MENU ON DESKTOP RESIZE
  ========================================== */

  useEffect(() => {
    const media = window.matchMedia(
      "(min-width: 1280px)"
    );

    const handleResize = () => {
      if (media.matches) {
        setMenuOpen(false);
      }
    };

    media.addEventListener("change", handleResize);

    return () => {
      media.removeEventListener("change", handleResize);
    };
  }, []);

  /* =========================================
     MOBILE DIALOG AND SCROLL LOCK
  ========================================== */

  useEffect(() => {
    const drawer = drawerRef.current;

    if (!menuOpen || !drawer) return;

    if (!drawer.open) {
      drawer.showModal();
    }

    if (!unlockScrollRef.current) {
      const html = document.documentElement;
      const body = document.body;

      const previousHtmlOverflow = html.style.overflow;
      const previousBodyOverflow = body.style.overflow;

      html.style.overflow = "hidden";
      body.style.overflow = "hidden";

      unlockScrollRef.current = () => {
        html.style.overflow = previousHtmlOverflow;
        body.style.overflow = previousBodyOverflow;
        unlockScrollRef.current = null;
      };
    }

    closeButtonRef.current?.focus({
      preventScroll: true,
    });
  }, [menuOpen]);

  /* Cleanup On Component Unmount */
  useEffect(() => {
    return () => {
      unlockScrollRef.current?.();
    };
  }, []);

  /* =========================================
     NAVIGATION HANDLERS
  ========================================== */

  const handleNavigation = (url: string) => {
    setActive(url);
    setMenuOpen(false);
  };

  const handleMobileNavigation = (
    event: React.MouseEvent<HTMLAnchorElement>,
    url: string
  ) => {
    if (
      event.ctrlKey ||
      event.metaKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }

    if (url.startsWith("#")) {
      event.preventDefault();

      pendingNavigation.current = url;
    }

    handleNavigation(url);
  };

  const handleDrawerExit = () => {
    if (menuOpen) return;

    drawerRef.current?.close();
    unlockScrollRef.current?.();

    const url = pendingNavigation.current;

    pendingNavigation.current = null;

    if (url) {
      const section = document.getElementById(
        url.slice(1)
      );

      if (section) {
        window.history.pushState(null, "", url);

        section.scrollIntoView({
          behavior: reduceMotion ? "instant" : "smooth",
          block: "start",
        });
      } else {
        window.location.hash = url;
      }
    } else {
      menuButtonRef.current?.focus({
        preventScroll: true,
      });
    }
  };

  return (
    <motion.header
      initial={
        reduceMotion
          ? false
          : { y: -80, opacity: 0 }
      }
      animate={{
        y: 0,
        opacity: 1,
      }}
      transition={{
        duration: reduceMotion ? 0 : 0.8,
        ease: EASE,
      }}
      className={`sticky top-0 z-50 isolate border-b text-white backdrop-blur-xl transition-[background-color,border-color,box-shadow] duration-500 ${
        scrolled
          ? "border-primary/30 bg-[#070709]/95 shadow-[0_8px_35px_#0009]"
          : "border-white/10 bg-[#0b0b0d]/95"
      }`}
    >
      {/* =====================================
          ANIMATED HEADER BACKGROUND
      ====================================== */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        {/* Digital Grid */}
        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage: `
              linear-gradient(#ff3030 1px, transparent 1px),
              linear-gradient(90deg, #ff3030 1px, transparent 1px)
            `,
            backgroundSize: "30px 30px",
            maskImage:
              "linear-gradient(to right, black, transparent 70%)",
          }}
        />

        {/* Ambient Red Glow */}
        <motion.div
          animate={
            reduceMotion
              ? undefined
              : {
                  opacity: [0.08, 0.2, 0.08],
                  x: [0, 60, 0],
                }
          }
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -top-28 -left-20 h-[220px] w-[400px] rounded-full bg-primary opacity-10 blur-[90px]"
        />

        {/* Digital Circuit Background */}
        <svg
          viewBox="0 0 1366 80"
          preserveAspectRatio="xMidYMid slice"
          className="absolute inset-0 size-full opacity-20"
        >
          {headerCircuits.map((path, index) => (
            <g key={index}>
              <path
                d={path}
                fill="none"
                stroke="#850000"
                strokeWidth="0.8"
              />

              <motion.path
                d={path}
                fill="none"
                stroke="#ff3030"
                strokeWidth="1.2"
                strokeDasharray="10 90"
                animate={
                  reduceMotion
                    ? undefined
                    : {
                        strokeDashoffset: [0, -200],
                      }
                }
                transition={{
                  duration: 5 + index,
                  repeat: Infinity,
                  ease: "linear",
                }}
              />
            </g>
          ))}
        </svg>
      </div>

      {/* =====================================
          MAIN HEADER CONTAINER
      ====================================== */}

      <div className="relative mx-auto flex h-[72px] max-w-[1366px] items-center justify-between gap-3 px-4 sm:h-20 sm:px-6 md:h-[88px] md:px-8 xl:h-[100px] xl:px-10 2xl:h-[108px]">

        {/* Logo */}
        <motion.a
          href={GlobalUIData.homeUrl}
          aria-label={logoAlt}
          onClick={() => handleNavigation(GlobalUIData.homeUrl)}
          initial={
            reduceMotion
              ? false
              : { opacity: 0, x: -20 }
          }
          animate={{
            opacity: 1,
            x: 0,
          }}
          transition={{
            duration: reduceMotion ? 0 : 0.8,
            delay: reduceMotion ? 0 : 0.15,
            ease: EASE,
          }}
          className="group relative min-w-0 shrink-0 rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
        >
          <BrandLogo src={logo} alt={logoAlt} eager />
        </motion.a>

        {/* =====================================
            DESKTOP NAVIGATION
        ====================================== */}

        <nav
          aria-label={navigationLabels.main}
          className="hidden min-w-0 items-center gap-5 whitespace-nowrap xl:flex 2xl:gap-8"
        >
          <motion.div
            variants={navVariants}
            initial={reduceMotion ? false : "hidden"}
            animate="visible"
            className="flex items-center gap-4 2xl:gap-7"
          >
            {sectionLinks.map((link) => {
              const isActive = active === link.url;

              return (
                <motion.a
                  key={link.id}
                  href={link.url}
                  variants={navItemVariants}
                  aria-current={
                    isActive ? "location" : undefined
                  }
                  onClick={() =>
                    handleNavigation(link.url)
                  }
                  className={`group relative py-3 text-sm font-medium transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary ${
                    isActive
                      ? "text-[#ff3030]"
                      : "text-white/75 hover:text-white"
                  }`}
                >
                  <span className="relative z-10">
                    {link.label}
                  </span>

                  {/* Hover Underline */}
                  {!isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-primary/60 motion-safe:transition-transform motion-safe:duration-300 group-hover:scale-x-100"
                    />
                  )}

                  {/* Active Navigation Indicator */}
                  {isActive && (
                    <motion.span
                      aria-hidden="true"
                      layoutId={
                        reduceMotion
                          ? undefined
                          : "desktop-active-nav"
                      }
                      transition={
                        reduceMotion
                          ? { duration: 0 }
                          : {
                              type: "spring",
                              stiffness: 380,
                              damping: 32,
                            }
                      }
                      className="absolute inset-x-0 bottom-0 h-0.5 rounded-full bg-[#ff3030] shadow-[0_0_12px_#ff000080]"
                    >
                      <span className="absolute inset-x-1 -top-2 h-4 bg-primary/15 blur-md" />

                      <span className="absolute -left-0.5 top-1/2 size-1 -translate-y-1/2 rounded-full bg-[#ff5050]" />

                      <span className="absolute -right-0.5 top-1/2 size-1 -translate-y-1/2 rounded-full bg-[#ff5050]" />
                    </motion.span>
                  )}
                </motion.a>
              );
            })}
          </motion.div>

          {/* Navigation Separator */}
          <span
            aria-hidden="true"
            className="h-7 w-px bg-linear-to-b from-transparent via-white/20 to-transparent"
          />

          {/* Desktop Contact Button */}
          <motion.a
            href={contactButton.url}
            aria-current={
              active === contactButton.url
                ? "location"
                : undefined
            }
            onClick={() =>
              handleNavigation(contactButton.url)
            }
            initial={
              reduceMotion
                ? false
                : { opacity: 0, x: 15 }
            }
            animate={{
              opacity: 1,
              x: 0,
            }}
            transition={{
              duration: reduceMotion ? 0 : 0.7,
              delay: reduceMotion ? 0 : 0.35,
              ease: EASE,
            }}
            whileHover={
              reduceMotion ? undefined : { y: -2 }
            }
            whileTap={
              reduceMotion
                ? undefined
                : { scale: 0.97 }
            }
            className={`${contactClass} ${
              active === contactButton.url
                ? "ring-1 ring-primary ring-offset-4 ring-offset-[#09090b]"
                : ""
            }`}
          >
            {/* Button Shine */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 -left-full w-1/2 skew-x-[-25deg] bg-linear-to-r from-transparent via-white/25 to-transparent motion-safe:transition-all motion-safe:duration-700 motion-safe:group-hover:left-[150%]"
            />

            <span className="relative z-10">
              {contactButton.text}
            </span>

            <ArrowUpRight
              size={17}
              strokeWidth={1.8}
              aria-hidden="true"
              className="relative z-10 motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
            />
          </motion.a>
        </nav>

        {/* =====================================
            MOBILE HAMBURGER BUTTON
        ====================================== */}

        <motion.button
          ref={menuButtonRef}
          id="mobile-menu-button"
          type="button"
          aria-label={
            menuOpen
              ? navigationLabels.close
              : navigationLabels.open
          }
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          aria-haspopup="dialog"
          onClick={() => setMenuOpen(true)}
          whileTap={
            reduceMotion
              ? undefined
              : { scale: 0.92 }
          }
          className="group relative grid size-11 shrink-0 cursor-pointer place-items-center overflow-hidden rounded-xl border border-primary/35 bg-linear-to-br from-[#251014] to-[#101012] text-white shadow-[0_0_15px_#ff000015] transition-colors hover:border-primary/70 focus-visible:outline-2 focus-visible:outline-primary xl:hidden"
        >
          {/* Technology Corners */}
          <span
            aria-hidden="true"
            className="absolute top-0 right-0 size-3 rounded-tr-xl border-t border-r border-primary/80"
          />

          <span
            aria-hidden="true"
            className="absolute bottom-0 left-0 size-3 rounded-bl-xl border-b border-l border-primary/50"
          />

          {/* Animated Hamburger Lines */}
          <div
            aria-hidden="true"
            className="relative flex h-6 w-6 flex-col items-end justify-center gap-[5px]"
          >
            <motion.span
              animate={{
                rotate: menuOpen ? 45 : 0,
                y: menuOpen ? 7 : 0,
                width: 24,
              }}
              transition={{
                duration: reduceMotion ? 0 : 0.25,
              }}
              className="h-0.5 rounded-full bg-white"
            />

            <motion.span
              animate={{
                opacity: menuOpen ? 0 : 1,
                width: menuOpen ? 0 : 17,
              }}
              transition={{
                duration: reduceMotion ? 0 : 0.25,
              }}
              className="h-0.5 rounded-full bg-[#ff3030]"
            />

            <motion.span
              animate={{
                rotate: menuOpen ? -45 : 0,
                y: menuOpen ? -7 : 0,
                width: menuOpen ? 24 : 12,
              }}
              transition={{
                duration: reduceMotion ? 0 : 0.25,
              }}
              className="h-0.5 rounded-full bg-white"
            />
          </div>
        </motion.button>
      </div>

      {/* =====================================
          RIGHT SIDE MOBILE SLIDER
      ====================================== */}

      <dialog
        ref={drawerRef}
        id="mobile-navigation"
        aria-label={navigationLabels.mobile}
        onCancel={(event) => {
          event.preventDefault();
          setMenuOpen(false);
        }}
        className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-hidden border-0 bg-transparent p-0 text-white backdrop:bg-transparent"
      >
        <AnimatePresence onExitComplete={handleDrawerExit}>

          {/* Dark Background Overlay */}
          {menuOpen && (
            <motion.div
              key="mobile-overlay"
              aria-hidden="true"
              initial={
                reduceMotion ? false : { opacity: 0 }
              }
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{
                duration: reduceMotion ? 0 : 0.35,
              }}
              onClick={() => setMenuOpen(false)}
              className="absolute inset-0 bg-black/75 backdrop-blur-sm"
            />
          )}

          {/* =================================
              RIGHT SIDE SLIDING DRAWER
          ================================== */}

          {menuOpen && (
            <motion.div
              key="mobile-drawer"
              initial={
                reduceMotion
                  ? false
                  : { x: "100%" }
              }
              animate={{
                x: 0,
              }}
              exit={{
                x: "100%",
              }}
              transition={{
                duration: reduceMotion ? 0 : 0.45,
                ease: EASE,
              }}
              className="absolute inset-y-0 right-0 isolate flex h-full w-[88%] max-w-[390px] flex-col overflow-hidden rounded-l-2xl border-l border-primary/40 bg-[#0c0c0e] shadow-[-20px_0_80px_#000b]"
            >
              {/* =================================
                  ANIMATED DRAWER BACKGROUND
              ================================== */}

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
              >
                {/* Digital Grid */}
                <div
                  className="absolute inset-0 opacity-[0.04]"
                  style={{
                    backgroundImage: `
                      linear-gradient(#ff3030 1px, transparent 1px),
                      linear-gradient(90deg, #ff3030 1px, transparent 1px)
                    `,
                    backgroundSize: "30px 30px",
                  }}
                />

                {/* Top Ambient Glow */}
                <motion.div
                  animate={
                    reduceMotion
                      ? undefined
                      : {
                          opacity: [0.1, 0.25, 0.1],
                          scale: [1, 1.2, 1],
                        }
                  }
                  transition={{
                    duration: 8,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="absolute -top-32 -right-24 size-80 rounded-full bg-primary opacity-10 blur-[100px]"
                />

                {/* Bottom Ambient Glow */}
                <div className="absolute -bottom-32 -left-24 size-72 rounded-full bg-primary/10 blur-[100px]" />

                {/* Animated Digital Circuits */}
                <svg
                  viewBox="0 0 400 800"
                  preserveAspectRatio="xMidYMid slice"
                  fill="none"
                  className="absolute inset-0 size-full opacity-20"
                >
                  {mobileCircuits.map((path, index) => (
                    <g key={index}>
                      <path
                        d={path}
                        stroke="#850000"
                        strokeWidth="0.8"
                      />

                      <motion.path
                        d={path}
                        stroke="#ff3030"
                        strokeWidth="1.3"
                        strokeDasharray="10 90"
                        animate={
                          reduceMotion
                            ? undefined
                            : {
                                strokeDashoffset: [
                                  0,
                                  -200,
                                ],
                              }
                        }
                        transition={{
                          duration: 5 + index,
                          repeat: Infinity,
                          ease: "linear",
                        }}
                      />
                    </g>
                  ))}
                </svg>

                {/* Rotating Technology Ring */}
                <motion.div
                  animate={
                    reduceMotion
                      ? undefined
                      : { rotate: 360 }
                  }
                  transition={{
                    duration: 50,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  className="absolute -right-40 -bottom-40 size-[400px] rounded-full border border-dashed border-primary/20"
                >
                  <span className="absolute top-0 left-1/2 size-2 rounded-full bg-primary shadow-[0_0_10px_#ff0000]" />

                  <span className="absolute bottom-0 left-1/2 size-2 rounded-full bg-primary shadow-[0_0_10px_#ff0000]" />
                </motion.div>

                {/* Vertical Neon Border */}
                <div className="absolute inset-y-0 left-0 w-px bg-linear-to-b from-transparent via-primary/50 to-transparent">
                  {!reduceMotion && (
                    <motion.span
                      animate={{
                        y: ["-100%", "500%"],
                      }}
                      transition={{
                        duration: 6,
                        repeat: Infinity,
                        ease: "linear",
                      }}
                      className="block h-1/4 w-full bg-linear-to-b from-transparent via-[#ff4545] to-transparent shadow-[0_0_10px_#ff0000]"
                    />
                  )}
                </div>
              </div>

              {/* =================================
                  MOBILE DRAWER HEADER
              ================================== */}

              <div className="relative flex shrink-0 items-center justify-between gap-3 border-b border-white/10 px-4 pb-5 pt-[max(1.25rem,env(safe-area-inset-top))] sm:px-6">

                {/* Drawer Logo */}
                <a
                  href={GlobalUIData.homeUrl}
                  aria-label={logoAlt}
                  onClick={(event) =>
                    handleMobileNavigation(event, GlobalUIData.homeUrl)
                  }
                  className="min-w-0 rounded-md focus-visible:outline-2 focus-visible:outline-primary"
                >
                  <Image
                    src={logo}
                    alt={logoAlt}
                    width={280}
                    height={75}
                    className="h-auto w-40 max-w-full object-contain min-[375px]:w-48"
                  />
                </a>

                {/* Close Button */}
                <motion.button
                  ref={closeButtonRef}
                  type="button"
                  aria-label={navigationLabels.close}
                  onClick={() => setMenuOpen(false)}
                  whileTap={
                    reduceMotion
                      ? undefined
                      : { scale: 0.9 }
                  }
                  className="group relative grid size-11 shrink-0 cursor-pointer place-items-center rounded-xl border border-primary/35 bg-primary/10 text-[#ff4545] transition-colors hover:border-primary hover:bg-primary/20 focus-visible:outline-2 focus-visible:outline-primary"
                >
                  <X
                    size={23}
                    strokeWidth={1.8}
                    aria-hidden="true"
                    className="motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:rotate-90"
                  />
                </motion.button>

                {/* Animated Header Border */}
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-px overflow-hidden bg-primary/10"
                >
                  {!reduceMotion && (
                    <motion.span
                      animate={{
                        x: ["-100%", "400%"],
                      }}
                      transition={{
                        duration: 4,
                        repeat: Infinity,
                        ease: "linear",
                      }}
                      className="block h-full w-1/3 bg-linear-to-r from-transparent via-[#ff3030] to-transparent"
                    />
                  )}
                </div>
              </div>

              {/* =================================
                  SCROLLABLE MOBILE NAVIGATION
              ================================== */}

              <nav
                aria-label={navigationLabels.mobile}
                className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 py-5 sm:px-6"
              >
                {/* Navigation Heading */}
                <motion.div
                  initial={
                    reduceMotion
                      ? false
                      : { opacity: 0, x: 15 }
                  }
                  animate={{
                    opacity: 1,
                    x: 0,
                  }}
                  transition={{
                    duration: reduceMotion ? 0 : 0.5,
                    delay: reduceMotion ? 0 : 0.15,
                  }}
                  className="mb-5 flex items-center justify-between"
                >
                  <div className="flex items-center gap-2.5">
                    <span
                      aria-hidden="true"
                      className="size-1.5 rotate-45 bg-primary shadow-[0_0_10px_#ff0000]"
                    />

                    <span className="text-[11px] font-semibold tracking-[0.22em] text-[#ff4545] uppercase">
                      {navigationLabels.mobile}
                    </span>
                  </div>

                  <span
                    aria-hidden="true"
                    className="h-px w-12 bg-linear-to-r from-transparent to-primary/50"
                  />
                </motion.div>

                {/* Dynamic Navigation Links */}
                <motion.div
                  variants={mobileNavVariants}
                  initial={
                    reduceMotion ? false : "hidden"
                  }
                  animate="visible"
                  className="grid gap-2.5"
                >
                  {sectionLinks.map((link) => {
                    const isActive =
                      active === link.url;

                    return (
                      <motion.a
                        key={link.id}
                        href={link.url}
                        variants={mobileItemVariants}
                        aria-current={
                          isActive
                            ? "location"
                            : undefined
                        }
                        onClick={(event) =>
                          handleMobileNavigation(
                            event,
                            link.url
                          )
                        }
                        whileTap={
                          reduceMotion
                            ? undefined
                            : { scale: 0.97 }
                        }
                        className={`group relative isolate flex min-h-[55px] items-center gap-3 overflow-hidden rounded-xl border px-3 py-3 transition-[background-color,border-color,color] duration-300 focus-visible:outline-2 focus-visible:outline-primary sm:px-4 ${
                          isActive
                            ? "border-primary/50 bg-primary/10 text-white shadow-[0_0_15px_#ff000010]"
                            : "border-white/[0.07] bg-white/[0.025] text-white/75 hover:border-primary/30 hover:bg-primary/5 hover:text-white"
                        }`}
                      >
                        {/* Active Background */}
                        {isActive && (
                          <motion.span
                            aria-hidden="true"
                            layoutId={
                              reduceMotion
                                ? undefined
                                : "mobile-active-nav"
                            }
                            transition={{
                              duration:
                                reduceMotion ? 0 : 0.3,
                            }}
                            className="absolute inset-0 -z-10 rounded-xl bg-linear-to-r from-primary/20 to-transparent"
                          />
                        )}

                        {/* Active Vertical Indicator */}
                        <span
                          aria-hidden="true"
                          className={`h-5 w-0.5 shrink-0 rounded-full ${
                            isActive
                              ? "bg-[#ff3030] shadow-[0_0_10px_#ff0000]"
                              : "bg-white/10"
                          }`}
                        />

                        {/* Navigation Label */}
                        <span className="min-w-0 flex-1 text-sm leading-snug font-medium sm:text-base">
                          {link.label}
                        </span>

                        {/* Navigation Arrow */}
                        <span
                          aria-hidden="true"
                          className={`grid size-8 shrink-0 place-items-center rounded-lg border transition-colors duration-300 ${
                            isActive
                              ? "border-primary/30 bg-primary/10 text-[#ff4545]"
                              : "border-white/5 bg-white/[0.025] text-white/35 group-hover:border-primary/20 group-hover:text-primary"
                          }`}
                        >
                          {isActive ? (
                            <ArrowUpRight
                              size={16}
                              strokeWidth={1.8}
                            />
                          ) : (
                            <ChevronRight
                              size={16}
                              strokeWidth={1.8}
                            />
                          )}
                        </span>

                        {/* Active Bottom Border */}
                        {isActive && (
                          <span
                            aria-hidden="true"
                            className="absolute inset-x-4 bottom-0 h-px bg-linear-to-r from-transparent via-primary/60 to-transparent"
                          />
                        )}
                      </motion.a>
                    );
                  })}
                </motion.div>
              </nav>

              {/* =================================
                  MOBILE BOTTOM CONTACT AREA
              ================================== */}

              <motion.div
                initial={
                  reduceMotion
                    ? false
                    : { opacity: 0, y: 20 }
                }
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  duration: reduceMotion ? 0 : 0.5,
                  delay: reduceMotion ? 0 : 0.3,
                  ease: EASE,
                }}
                className="relative shrink-0 border-t border-white/10 bg-[#101012]/95 px-4 pt-4 pb-[max(1rem,env(safe-area-inset-bottom))] sm:px-6"
              >
                {/* Full Width Contact Button */}
                <motion.a
                  href={contactButton.url}
                  aria-current={
                    active === contactButton.url
                      ? "location"
                      : undefined
                  }
                  onClick={(event) =>
                    handleMobileNavigation(
                      event,
                      contactButton.url
                    )
                  }
                  whileTap={
                    reduceMotion
                      ? undefined
                      : { scale: 0.97 }
                  }
                  className={`${contactClass} min-h-[52px] w-full rounded-xl`}
                >
                  {/* Continuous Button Shine */}
                  {!reduceMotion && (
                    <motion.span
                      aria-hidden="true"
                      animate={{
                        x: ["-150%", "350%"],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        repeatDelay: 4,
                        ease: "easeInOut",
                      }}
                      className="pointer-events-none absolute inset-y-0 left-0 w-1/2 skew-x-[-25deg] bg-linear-to-r from-transparent via-white/20 to-transparent"
                    />
                  )}

                  <span className="relative z-10">
                    {contactButton.text}
                  </span>

                  <ArrowUpRight
                    size={18}
                    strokeWidth={1.8}
                    aria-hidden="true"
                    className="relative z-10"
                  />
                </motion.a>

                {/* Bottom Brand Identity */}
                <div className="mt-4 flex items-center justify-center gap-2">
                  <ShieldCheck
                    size={15}
                    strokeWidth={1.7}
                    aria-hidden="true"
                    className="shrink-0 text-primary"
                  />

                  <span className="text-center text-[10px] font-medium tracking-[0.12em] text-white/45 uppercase">
                    {logoAlt}
                  </span>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </dialog>

      {/* =====================================
          ANIMATED HEADER BOTTOM BORDER
      ====================================== */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px overflow-hidden bg-linear-to-r from-transparent via-primary/40 to-transparent"
      >
        {!reduceMotion && (
          <motion.div
            animate={{
              x: ["-100%", "400%"],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "linear",
            }}
            className="h-full w-1/3 bg-linear-to-r from-transparent via-[#ff4545] to-transparent"
          />
        )}
      </div>
    </motion.header>
  );
}
