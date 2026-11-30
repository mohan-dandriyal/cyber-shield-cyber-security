
"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";

import {
  motion,
  animate,
  useInView,
  useReducedMotion,
  useMotionValue,
  useSpring,
  useTransform,
  type Variants,
} from "framer-motion";

import {
  FaShieldAlt,
  FaLock,
  FaRegCheckCircle,
} from "react-icons/fa";

import { ShieldCheck } from "lucide-react";

import type { IconType } from "react-icons";

import { AboutData } from "@/types/template.type";
import Container from "../common/Container";
import SectionHeader from "../common/SectionHeader";

const EASE = [0.22, 1, 0.36, 1] as const;

const iconMap: Record<string, IconType> = {
  FaShieldAlt,
  FaLock,
  FaRegCheckCircle,
};

/* Content Animation */
const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1,
    },
  },
};

const contentVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 30,
    filter: "blur(6px)",
  },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.85,
      ease: EASE,
    },
  },
};

/* Digital Circuit Paths */
const circuitPaths = [
  "M0 50 H120 L180 110 H320",
  "M0 160 H80 L150 230 H280",
  "M0 450 H150 L210 390 H350",
  "M1366 50 H1246 L1186 110 H1046",
  "M1366 160 H1286 L1216 230 H1086",
  "M1366 450 H1216 L1156 390 H1016",
];

/* Stable Particle Positions */
const particles = Array.from(
  { length: 16 },
  (_, index) => ({
    id: index,
    left: `${(index * 37 + 13) % 100}%`,
    top: `${(index * 23 + 7) % 100}%`,
    duration: 5 + (index % 4),
    delay: (index % 6) * 0.5,
  })
);

/* =========================================
   ANIMATED STATISTICS COUNTER
========================================== */

function AnimatedCounter({
  value,
}: {
  value: string | number;
}) {
  const ref = useRef<HTMLSpanElement>(null);

  const isInView = useInView(ref, {
    once: true,
    amount: 0.5,
  });

  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const element = ref.current;

    if (!element) return;

    const rawValue = String(value).trim();
    const numericValue = Number(rawValue);

    /* Preserve non-numeric values */
    if (
      reduceMotion ||
      !rawValue ||
      !Number.isFinite(numericValue) ||
      !/^\d+(\.\d+)?$/.test(rawValue)
    ) {
      element.textContent = rawValue;
      return;
    }

    if (!isInView) return;

    const decimals =
      rawValue.split(".")[1]?.length ?? 0;

    const controls = animate(0, numericValue, {
      duration: 2,
      ease: EASE,
      onUpdate: (latest) => {
        element.textContent =
          latest.toFixed(decimals);
      },
      onComplete: () => {
        element.textContent = rawValue;
      },
    });

    return () => controls.stop();
  }, [isInView, value, reduceMotion]);

  return (
    <span ref={ref}>
      {value}
    </span>
  );
}

/* =========================================
   MAIN ABOUT SECTION
========================================== */

export default function AboutSection() {
  const {
    subtitle,
    title1,
    title2,
    description1,
    description2,
    stats,
    imageMain,
    imageSmall,
    imageMainAlt,
    imageSmallAlt,
    imageBadge,
  } = AboutData;

  const reduceMotion = useReducedMotion();

  const sectionRef = useRef<HTMLElement>(null);

  const isSectionVisible = useInView(sectionRef, {
    amount: "some",
  });

  const animateBackground =
    isSectionVisible && !reduceMotion;

  /* 3D Image Parallax */
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springX = useSpring(mouseX, {
    stiffness: 100,
    damping: 25,
    mass: 0.8,
  });

  const springY = useSpring(mouseY, {
    stiffness: 100,
    damping: 25,
    mass: 0.8,
  });

  const rotateX = useTransform(
    springY,
    [-0.5, 0.5],
    [6, -6]
  );

  const rotateY = useTransform(
    springX,
    [-0.5, 0.5],
    [-6, 6]
  );

  const imageX = useTransform(
    springX,
    [-0.5, 0.5],
    [-8, 8]
  );

  const imageY = useTransform(
    springY,
    [-0.5, 0.5],
    [-8, 8]
  );

  return (
    <section
      ref={sectionRef}
      id="about"
      aria-labelledby="about-title"
      className="relative isolate overflow-hidden bg-dark py-16 text-white lg:py-18"
    >
      {/* =====================================
          ANIMATED SECTION BACKGROUND
      ====================================== */}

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
            backgroundSize: "45px 45px",
            maskImage:
              "radial-gradient(ellipse at left, black, transparent 90%)",
          }}
        />

        {/* Left Ambient Glow */}
        <motion.div
          animate={
            animateBackground
              ? {
                  opacity: [0.1, 0.25, 0.1],
                  scale: [1, 1.15, 1],
                }
              : {
                  opacity: 0.1,
                  scale: 1,
                }
          }
          transition={{
            duration: animateBackground ? 9 : 0,
            repeat: animateBackground ? Infinity : 0,
            ease: "easeInOut",
          }}
          className="absolute top-[10%] -left-32 size-[550px] rounded-full bg-primary blur-[150px]"
        />

        {/* Right Ambient Glow */}
        <div className="absolute -right-40 -bottom-40 size-[450px] rounded-full bg-primary/10 blur-[140px]" />

        {/* Animated Digital Circuit Board */}
        <svg
          viewBox="0 0 1366 600"
          preserveAspectRatio="xMidYMid slice"
          className="absolute inset-0 size-full opacity-25"
        >
          {circuitPaths.map((path, index) => (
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
                strokeWidth="1.3"
                strokeLinecap="round"
                strokeDasharray="12 150"
                animate={{
                  strokeDashoffset: animateBackground
                    ? [0, -324]
                    : 0,
                }}
                transition={{
                  duration: animateBackground
                    ? 6 + (index % 3)
                    : 0,
                  repeat: animateBackground
                    ? Infinity
                    : 0,
                  delay: animateBackground
                    ? index * 0.3
                    : 0,
                  ease: "linear",
                }}
              />
            </g>
          ))}
        </svg>

        {/* Floating Background Particles */}
        {particles.map((particle) => (
          <motion.span
            key={particle.id}
            animate={
              animateBackground
                ? {
                    y: [0, -25, 0],
                    opacity: [0.1, 0.65, 0.1],
                  }
                : {
                    y: 0,
                    opacity: 0.15,
                  }
            }
            transition={{
              duration: animateBackground
                ? particle.duration
                : 0,
              delay: animateBackground
                ? particle.delay
                : 0,
              repeat: animateBackground
                ? Infinity
                : 0,
              ease: "easeInOut",
            }}
            style={{
              left: particle.left,
              top: particle.top,
            }}
            className="absolute size-0.5 rounded-full bg-[#ff3030] shadow-[0_0_8px_#ff0000]"
          />
        ))}
      </div>

      <Container className="relative grid items-center gap-12 lg:grid-cols-[1fr_1fr] lg:gap-20">

        {/* =====================================
            LEFT SIDE IMAGE COMPOSITION
        ====================================== */}

        <motion.div
          initial={
            reduceMotion
              ? false
              : {
                  opacity: 0,
                  x: -40,
                  scale: 0.95,
                }
          }
          whileInView={{
            opacity: 1,
            x: 0,
            scale: 1,
          }}
          viewport={{
            once: true,
            amount: 0.15,
          }}
          transition={{
            duration: reduceMotion ? 0 : 1.1,
            ease: EASE,
          }}
          onPointerMove={(event) => {
            if (
              reduceMotion ||
              event.pointerType !== "mouse"
            ) {
              return;
            }

            const rect =
              event.currentTarget.getBoundingClientRect();

            mouseX.set(
              (event.clientX - rect.left) /
                rect.width -
                0.5
            );

            mouseY.set(
              (event.clientY - rect.top) /
                rect.height -
                0.5
            );
          }}
          onPointerLeave={() => {
            mouseX.set(0);
            mouseY.set(0);
          }}
          style={{
            perspective: "1200px",
          }}
          className="relative mx-auto w-full max-w-[620px] pb-12 pr-8 sm:pb-16 sm:pr-12"
        >
          {/* =====================================
              ROTATING TECHNOLOGY RINGS
          ====================================== */}

          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-[42%] aspect-square w-[100%] -translate-x-1/2 -translate-y-1/2"
          >
            {/* Outer Ring */}
            <motion.div
              animate={{
                rotate: animateBackground ? 360 : 0,
              }}
              transition={{
                duration: animateBackground ? 65 : 0,
                repeat: animateBackground
                  ? Infinity
                  : 0,
                ease: "linear",
              }}
              className="absolute inset-0 rounded-full border border-dashed border-primary/20"
            >
              <span className="absolute top-0 left-1/2 size-2 rounded-full bg-primary shadow-[0_0_15px_#ff0000]" />

              <span className="absolute bottom-0 left-1/2 size-2 rounded-full bg-primary shadow-[0_0_15px_#ff0000]" />
            </motion.div>

            {/* Inner Ring */}
            <motion.div
              animate={{
                rotate: animateBackground ? -360 : 0,
              }}
              transition={{
                duration: animateBackground ? 45 : 0,
                repeat: animateBackground
                  ? Infinity
                  : 0,
                ease: "linear",
              }}
              className="absolute inset-5 rounded-full border border-primary/10 border-t-primary/40 border-b-primary/40"
            />
          </div>

          {/* =====================================
              3D IMAGE WRAPPER
          ====================================== */}

          <motion.div
            style={{
              rotateX: reduceMotion ? 0 : rotateX,
              rotateY: reduceMotion ? 0 : rotateY,
              x: reduceMotion ? 0 : imageX,
              y: reduceMotion ? 0 : imageY,
              transformStyle: "preserve-3d",
            }}
            className="relative"
          >
            {/* Decorative Outer Frame */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-2 rounded-xl border border-primary/10"
            />

            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-4 -right-4 -bottom-4 left-4 rounded-xl border border-primary/30"
            />

            {/* =====================================
                MAIN IMAGE
            ====================================== */}

            <div className="group relative aspect-[5/4] overflow-hidden rounded-xl border border-primary/40 bg-[#101012] shadow-[0_15px_50px_#0008,0_0_35px_#ff000015]">

              <Image
                src={imageMain}
                alt={imageMainAlt}
                fill
                sizes="(min-width: 1366px) 570px, (min-width: 1024px) 45vw, 90vw"
                className="object-cover motion-safe:transition-transform motion-safe:duration-1000 motion-safe:group-hover:scale-105"
              />

              {/* Image Dark Overlay */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/70 via-transparent to-black/10"
              />

              {/* Red Image Overlay */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-linear-to-tr from-primary/15 via-transparent to-transparent"
              />

              {/* Security Scan Line */}
              {animateBackground && (
                <motion.div
                  aria-hidden="true"
                  initial={{
                    top: "-5%",
                    opacity: 0,
                  }}
                  animate={{
                    top: ["-5%", "105%"],
                    opacity: [0, 0.8, 0.8, 0],
                  }}
                  transition={{
                    duration: 6,
                    repeat: Infinity,
                    repeatDelay: 2,
                    ease: "linear",
                  }}
                  className="pointer-events-none absolute inset-x-0 h-px bg-linear-to-r from-transparent via-[#ff4545] to-transparent shadow-[0_0_25px_4px_#ff000040]"
                />
              )}

              {/* Four Technology Corners */}
              <span
                aria-hidden="true"
                className="absolute top-3 left-3 size-8 border-t-2 border-l-2 border-[#ff3030]"
              />

              <span
                aria-hidden="true"
                className="absolute top-3 right-3 size-8 border-t-2 border-r-2 border-primary/40"
              />

              <span
                aria-hidden="true"
                className="absolute bottom-3 left-3 size-8 border-b-2 border-l-2 border-primary/40"
              />

              <span
                aria-hidden="true"
                className="absolute right-3 bottom-3 size-8 border-r-2 border-b-2 border-[#ff3030]"
              />

              {/* Security HUD Label */}
              <div className="absolute bottom-5 left-5 flex items-center gap-2.5 rounded-md border border-primary/30 bg-black/65 px-3 py-2.5 backdrop-blur-md">
                <ShieldCheck
                  size={19}
                  strokeWidth={1.6}
                  className="text-primary"
                  aria-hidden="true"
                />

                <span className="text-[10px] font-semibold tracking-widest text-white/90 uppercase sm:text-xs">
                  {imageBadge}
                </span>

                <motion.span
                  aria-hidden="true"
                  animate={{
                    opacity: animateBackground
                      ? [0.3, 1, 0.3]
                      : 1,
                  }}
                  transition={{
                    duration: animateBackground ? 2 : 0,
                    repeat: animateBackground
                      ? Infinity
                      : 0,
                    ease: "easeInOut",
                  }}
                  className="size-1.5 rounded-full bg-primary shadow-[0_0_10px_#ff0000]"
                />
              </div>
            </div>

            {/* =====================================
                FLOATING SECONDARY IMAGE
            ====================================== */}

            <motion.div
              animate={{
                y: animateBackground
                  ? [0, -10, 0]
                  : 0,
              }}
              transition={{
                duration: animateBackground ? 6 : 0,
                repeat: animateBackground
                  ? Infinity
                  : 0,
                ease: "easeInOut",
              }}
              className="absolute -right-8 -bottom-12 z-10 aspect-[5/3] w-[48%] rounded-xl border border-primary/70 bg-[#101012] p-1.5 shadow-[0_15px_40px_#000b,0_0_25px_#ff000025] sm:-right-12 sm:-bottom-16"
            >
              {/* Secondary Image */}
              <div className="group relative h-full w-full overflow-hidden rounded-lg">
                <Image
                  src={imageSmall}
                  alt={imageSmallAlt}
                  fill
                  sizes="(min-width: 1024px) 280px, 45vw"
                  className="object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-110"
                />

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/40 to-transparent"
                />

                {/* Secondary Image Scan */}
                {animateBackground && (
                  <motion.div
                    aria-hidden="true"
                    animate={{
                      left: ["-10%", "110%"],
                      opacity: [0, 0.6, 0.6, 0],
                    }}
                    transition={{
                      duration: 5,
                      repeat: Infinity,
                      repeatDelay: 2,
                      ease: "linear",
                    }}
                    className="pointer-events-none absolute inset-y-0 w-px bg-primary shadow-[0_0_15px_3px_#ff000040]"
                  />
                )}
              </div>

              {/* Animated Top Border */}
              <div
                aria-hidden="true"
                className="absolute inset-x-3 top-0 h-px overflow-hidden"
              >
                {animateBackground && (
                  <motion.span
                    animate={{
                      x: ["-100%", "400%"],
                    }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                    className="block h-full w-1/3 bg-linear-to-r from-transparent via-[#ff4545] to-transparent"
                  />
                )}
              </div>
            </motion.div>
          </motion.div>

          {/* =====================================
              DECORATIVE DIGITAL CONNECTION
          ====================================== */}

          <svg
            aria-hidden="true"
            viewBox="0 0 200 45"
            fill="none"
            className="absolute bottom-2 left-0 w-[45%]"
          >
            <path
              d="M0 35 H65 L85 15 H150 L170 35 H200"
              stroke="#850000"
              strokeWidth="1"
            />

            <motion.path
              d="M0 35 H65 L85 15 H150 L170 35 H200"
              stroke="#ff3030"
              strokeWidth="1.5"
              strokeDasharray="10 90"
              animate={{
                strokeDashoffset: animateBackground
                  ? [0, -200]
                  : 0,
              }}
              transition={{
                duration: animateBackground ? 5 : 0,
                repeat: animateBackground
                  ? Infinity
                  : 0,
                ease: "linear",
              }}
            />

            <circle
              cx="85"
              cy="15"
              r="3"
              fill="#ff3030"
            />

            <circle
              cx="170"
              cy="35"
              r="2"
              fill="#ff3030"
            />
          </svg>
        </motion.div>

        {/* =====================================
            RIGHT SIDE CONTENT
        ====================================== */}

        <motion.div
          variants={containerVariants}
          initial={reduceMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{
            once: true,
            amount: 0.1,
          }}
          className="relative min-w-0"
        >
          {/* Section Subtitle */}
          <motion.div
            variants={contentVariants}
            className="mb-5 flex items-center gap-3"
          >
            <span
              aria-hidden="true"
              className="relative h-0.5 w-10 overflow-hidden bg-primary/40"
            >
              {animateBackground && (
                <motion.span
                  animate={{
                    x: ["-100%", "300%"],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  className="absolute inset-y-0 left-0 w-1/2 bg-[#ff4545]"
                />
              )}
            </span>

            <span className="text-xs font-semibold tracking-[0.18em] text-[#ff4545] uppercase sm:text-sm">
              {subtitle}
            </span>
          </motion.div>

          {/* Animated Section Heading */}
          <SectionHeader
            id="about-title"
            variants={contentVariants}
            className="leading-[1.05] tracking-[-0.025em]"
          >
            <span className="block text-white">
              {title1}
            </span>

            <span className="mt-1 block bg-linear-to-b from-[#ff4545] via-[#ff1515] to-[#b90000] bg-clip-text text-transparent">
              {title2}
            </span>
          </SectionHeader>

          {/* Animated Heading Divider */}
          <motion.div
            variants={contentVariants}
            className="relative my-6 h-px w-full max-w-[420px] bg-linear-to-r from-primary via-primary/30 to-transparent"
          >
            <span
              aria-hidden="true"
              className="absolute top-1/2 left-0 size-1.5 -translate-y-1/2 rotate-45 bg-primary shadow-[0_0_10px_#ff0000]"
            />

            <div
              aria-hidden="true"
              className="absolute inset-0 overflow-hidden"
            >
              {animateBackground && (
                <motion.span
                  animate={{
                    x: ["-100%", "400%"],
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  className="absolute inset-y-0 left-0 w-1/3 bg-linear-to-r from-transparent via-[#ff6565] to-transparent"
                />
              )}
            </div>
          </motion.div>

          {/* Dynamic Description */}
          <motion.div
            variants={contentVariants}
            className="space-y-4 text-sm leading-[1.9] text-white/70 sm:text-base"
          >
            <p>{description1}</p>

            <p>{description2}</p>
          </motion.div>

          {/* =====================================
              ANIMATED STATISTICS CARDS
          ====================================== */}

          <motion.div
            variants={containerVariants}
            className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:mt-10 lg:gap-4"
          >
            {stats.map((stat, index) => {
              const Icon =
                iconMap[stat.icon] || FaShieldAlt;

              return (
                <motion.div
                  key={stat.id}
                  variants={contentVariants}
                  whileHover={
                    reduceMotion
                      ? undefined
                      : {
                          y: -6,
                          scale: 1.02,
                        }
                  }
                  transition={{
                    duration: 0.35,
                    ease: EASE,
                  }}
                  className="group relative isolate flex min-w-0 flex-col items-center overflow-hidden rounded-xl border border-primary/20 bg-linear-to-br from-[#1c1014] via-[#101012] to-[#080809] px-3 py-6 text-center shadow-[0_8px_25px_#0003] transition-[border-color,box-shadow] duration-500 hover:border-primary/80 hover:shadow-[0_0_25px_#ff000020]"
                >
                  {/* Card Background Glow */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-16 left-1/2 -z-10 size-36 -translate-x-1/2 rounded-full bg-primary/20 opacity-30 blur-[50px] transition-opacity duration-500 group-hover:opacity-100"
                  />

                  {/* Digital Circuit Decoration */}
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 100 70"
                    fill="none"
                    className="pointer-events-none absolute top-0 right-0 -z-10 w-20 opacity-25"
                  >
                    <path
                      d="M100 10 H65 L45 30 H15 M100 35 H80 L60 55"
                      stroke="#ff3030"
                      strokeWidth="0.8"
                    />

                    <motion.path
                      d="M100 10 H65 L45 30 H15 M100 35 H80 L60 55"
                      stroke="#ff4545"
                      strokeWidth="1.2"
                      strokeDasharray="8 72"
                      animate={{
                        strokeDashoffset:
                          animateBackground
                            ? [0, -160]
                            : 0,
                      }}
                      transition={{
                        duration: animateBackground
                          ? 5 + index
                          : 0,
                        repeat: animateBackground
                          ? Infinity
                          : 0,
                        ease: "linear",
                      }}
                    />
                  </svg>

                  {/* Animated Top Border */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-px overflow-hidden bg-primary/20"
                  >
                    {animateBackground && (
                      <motion.span
                        animate={{
                          x: ["-100%", "400%"],
                        }}
                        transition={{
                          duration: 5,
                          delay: index * 0.5,
                          repeat: Infinity,
                          ease: "linear",
                        }}
                        className="block h-full w-1/3 bg-linear-to-r from-transparent via-[#ff4545] to-transparent"
                      />
                    )}
                  </div>

                  {/* =================================
                      STATISTICS ICON
                  ================================== */}

                  <div className="relative mb-4 grid size-14 place-items-center">

                    {/* Rotating Icon Ring */}
                    <motion.div
                      aria-hidden="true"
                      animate={{
                        rotate: animateBackground
                          ? 360
                          : 0,
                      }}
                      transition={{
                        duration: animateBackground
                          ? 15
                          : 0,
                        repeat: animateBackground
                          ? Infinity
                          : 0,
                        ease: "linear",
                      }}
                      className="absolute inset-0 rounded-xl border border-dashed border-primary/35"
                    />

                    {/* Inner Icon Box */}
                    <div className="relative grid size-11 place-items-center rounded-lg border border-primary/25 bg-primary/10 transition-all duration-500 group-hover:border-primary/60 group-hover:bg-primary/20 group-hover:shadow-[0_0_15px_#ff000030]">
                      <Icon
                        aria-hidden="true"
                        className="size-5 text-[#ff4545] motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-110"
                      />
                    </div>
                  </div>

                  {/* Animated Stat Number */}
                  <div className="font-heading text-[clamp(1.8rem,3vw,2.5rem)] leading-none font-bold whitespace-nowrap text-white tabular-nums">
                    <AnimatedCounter
                      value={stat.number}
                    />

                    <span className="text-[#ff3030]">
                      {stat.suffix}
                    </span>
                  </div>

                  {/* Small Red Divider */}
                  <span
                    aria-hidden="true"
                    className="mt-3 h-px w-8 bg-linear-to-r from-transparent via-primary to-transparent transition-[width] duration-500 group-hover:w-14"
                  />

                  {/* Stat Label */}
                  <p className="mt-3 text-xs leading-relaxed text-white/65">
                    {stat.text}
                  </p>

                  {/* Bottom Corner */}
                  <span
                    aria-hidden="true"
                    className="absolute right-0 bottom-0 size-4 rounded-br-xl border-r-2 border-b-2 border-primary/40 transition-all duration-500 group-hover:size-6 group-hover:border-primary"
                  />
                </motion.div>
              );
            })}
          </motion.div>
        </motion.div>
      </Container>

    </section>
  );
}
