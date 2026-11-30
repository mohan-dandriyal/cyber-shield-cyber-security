
"use client";

import Image from "next/image";

import {
  motion,
  useReducedMotion,
  useMotionValue,
  useSpring,
  useTransform,
  type Variants,
} from "framer-motion";

import { ArrowUpRight, ShieldCheck } from "lucide-react";

import { HeroData } from "@/types/template.type";
import Container from "../common/Container";
import SectionHeader from "../common/SectionHeader";

const EASE = [0.22, 1, 0.36, 1] as const;

/* Content Animation */
const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.18,
      delayChildren: 0.15,
    },
  },
};

const contentVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 35,
    filter: "blur(8px)",
  },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.9,
      ease: EASE,
    },
  },
};

const headingVariants: Variants = {
  hidden: {
    opacity: 0,
    y: "110%",
  },
  visible: {
    opacity: 1,
    y: "0%",
    transition: {
      duration: 1,
      ease: EASE,
    },
  },
};

/* Digital Circuit Paths */
const circuitPaths = [
  "M0 80 H180 L240 140 H420",
  "M0 180 H120 L190 250 H350",
  "M0 420 H180 L240 360 H420",
  "M1366 80 H1180 L1120 140 H960",
  "M1366 180 H1240 L1170 250 H1020",
  "M1366 420 H1180 L1120 360 H960",
  "M600 510 V440 L660 380 V300",
  "M900 510 V450 L840 390 V320",
];

/* Stable Particle Positions */
const particles = Array.from(
  { length: 22 },
  (_, index) => ({
    id: index,
    left: `${(index * 37 + 17) % 100}%`,
    top: `${(index * 23 + 11) % 100}%`,
    size: index % 3 === 0 ? 3 : 2,
    duration: 4 + (index % 5),
    delay: (index % 7) * 0.5,
  })
);

export default function HeroSection() {
  const {
    title1,
    title2,
    description,
    image1,
    imageAlt,
    subtitle,
    buttons,
  } = HeroData;

  const reduceMotion = useReducedMotion();

  const titleWords = title1.trim().split(/\s+/);
  const highlightedWord = titleWords.pop();

  /* 3D Mouse Movement */
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springX = useSpring(mouseX, {
    stiffness: 90,
    damping: 25,
    mass: 0.8,
  });

  const springY = useSpring(mouseY, {
    stiffness: 90,
    damping: 25,
    mass: 0.8,
  });

  const rotateY = useTransform(
    springX,
    [-0.5, 0.5],
    [-8, 8]
  );

  const rotateX = useTransform(
    springY,
    [-0.5, 0.5],
    [8, -8]
  );

  const imageX = useTransform(
    springX,
    [-0.5, 0.5],
    [-15, 15]
  );

  const imageY = useTransform(
    springY,
    [-0.5, 0.5],
    [-10, 10]
  );

  const resetMouse = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      onPointerMove={(event) => {
        if (reduceMotion || event.pointerType !== "mouse") {
          return;
        }

        const rect =
          event.currentTarget.getBoundingClientRect();

        mouseX.set(
          (event.clientX - rect.left) / rect.width - 0.5
        );

        mouseY.set(
          (event.clientY - rect.top) / rect.height - 0.5
        );
      }}
      onPointerLeave={resetMouse}
      className="relative  isolate overflow-hidden bg-[#050505] text-white"
    >
      {/* =====================================
          ANIMATED CYBERSECURITY BACKGROUND
      ====================================== */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        {/* Digital Grid */}
        <div
          className="absolute inset-0 opacity-[0.045]"
          style={{
            backgroundImage: `
              linear-gradient(#ff2020 1px, transparent 1px),
              linear-gradient(90deg, #ff2020 1px, transparent 1px)
            `,
            backgroundSize: "45px 45px",
            maskImage:
              "radial-gradient(ellipse at right, black, transparent 85%)",
          }}
        />

        {/* Primary Ambient Glow */}
        <motion.div
          animate={
            reduceMotion
              ? undefined
              : {
                  opacity: [0.2, 0.45, 0.2],
                  scale: [1, 1.15, 1],
                }
          }
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-[5%] right-[5%] h-[90%] w-[60%] rounded-full bg-[#a50000] opacity-20 blur-[130px]"
        />

        {/* Bottom Ambient Glow */}
        <motion.div
          animate={
            reduceMotion
              ? undefined
              : {
                  x: [-50, 50, -50],
                  opacity: [0.08, 0.2, 0.08],
                }
          }
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -bottom-40 left-[30%] h-[300px] w-[600px] rounded-full bg-[#e50914] opacity-10 blur-[120px]"
        />

        {/* Animated Circuit Board */}
        <svg
          viewBox="0 0 1366 510"
          preserveAspectRatio="xMidYMid slice"
          className="absolute inset-0 size-full opacity-30"
        >
          {circuitPaths.map((path, index) => (
            <g key={index}>
              <path
                d={path}
                fill="none"
                stroke="#850000"
                strokeWidth="0.8"
                opacity="0.5"
              />

              <motion.path
                d={path}
                fill="none"
                stroke="#ff3030"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeDasharray="15 180"
                initial={{ strokeDashoffset: 0 }}
                animate={
                  reduceMotion
                    ? undefined
                    : {
                        strokeDashoffset: [0, -390],
                      }
                }
                transition={{
                  duration: 5 + (index % 3),
                  repeat: Infinity,
                  delay: index * 0.3,
                  ease: "linear",
                }}
              />
            </g>
          ))}
        </svg>

        {/* Floating Particles */}
        {particles.map((particle) => (
          <motion.span
            key={particle.id}
            initial={{ opacity: 0.15 }}
            animate={
              reduceMotion
                ? undefined
                : {
                    y: [0, -30, 0],
                    opacity: [0.1, 0.8, 0.1],
                    scale: [1, 1.5, 1],
                  }
            }
            transition={{
              duration: particle.duration,
              delay: particle.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            style={{
              left: particle.left,
              top: particle.top,
              width: particle.size,
              height: particle.size,
            }}
            className="absolute rounded-full bg-[#ff3030] shadow-[0_0_10px_#ff0000]"
          />
        ))}

        {/* Background Security Scanner */}
        {!reduceMotion && (
          <motion.div
            initial={{
              top: "-10%",
              opacity: 0,
            }}
            animate={{
              top: ["-10%", "110%"],
              opacity: [0, 0.35, 0.35, 0],
            }}
            transition={{
              duration: 9,
              repeat: Infinity,
              repeatDelay: 3,
              ease: "linear",
            }}
            className="absolute inset-x-0 h-px bg-linear-to-r from-transparent via-[#ff3030] to-transparent shadow-[0_0_30px_4px_#ff000020]"
          />
        )}

        {/* Left Content Readability Overlay */}
        <div className="absolute inset-0 bg-linear-to-r from-[#050505]/90 via-[#050505]/30 to-transparent" />
      </div>

      <Container className="relative grid items-center py-16 lg:min-h-[560px] lg:grid-cols-[0.85fr_1.15fr] lg:py-18">

        {/* =====================================
            LEFT SIDE CONTENT
        ====================================== */}

        <motion.div
          variants={containerVariants}
          initial={reduceMotion ? false : "hidden"}
          animate="visible"
          className="relative z-20 min-w-0"
        >
          {/* Security Tagline */}
          <motion.div
            variants={contentVariants}
            className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-primary/25 bg-primary/5 px-3.5 py-2"
          >
            <span className="relative grid size-2 place-items-center">
              {!reduceMotion && (
                <motion.span
                  animate={{
                    scale: [1, 2.5, 1],
                    opacity: [0.7, 0, 0.7],
                  }}
                  transition={{
                    duration: 2.5,
                    repeat: Infinity,
                    ease: "easeOut",
                  }}
                  className="absolute inset-0 rounded-full bg-primary"
                />
              )}

              <span className="relative size-2 rounded-full bg-primary shadow-[0_0_10px_#ff0000]" />
            </span>

            <span className="text-[10px] font-semibold tracking-[0.16em] text-white/80 uppercase sm:text-xs">
              {subtitle}
            </span>
          </motion.div>

          {/* Animated Heading */}
          <SectionHeader as="h1"
            id="hero-title"
            className="leading-[0.98] tracking-[-0.025em] text-white"
          >
            {/* First Heading Line */}
            <span className="block overflow-hidden pb-1">
              <motion.span
                variants={headingVariants}
                className="block"
              >
                {titleWords.join(" ")}{" "}

                <span className="text-[#ff1515]">
                  {highlightedWord}
                </span>
              </motion.span>
            </span>

            {/* Second Heading Line */}
            <span className="block overflow-hidden pb-2">
              <motion.span
                variants={headingVariants}
                className="relative block"
              >
                <span className="relative z-10 bg-linear-to-b from-[#ff4545] via-[#ed1111] to-[#a50000] bg-clip-text text-transparent">
                  {title2}
                </span>
              </motion.span>
            </span>
          </SectionHeader>

          {/* Animated Heading Divider */}
          <motion.div
            initial={
              reduceMotion ? false : { scaleX: 0 }
            }
            animate={{ scaleX: 1 }}
            transition={{
              duration: reduceMotion ? 0 : 1.2,
              delay: reduceMotion ? 0 : 0.5,
              ease: EASE,
            }}
            className="relative mt-5 h-px w-full max-w-[420px] origin-left overflow-hidden bg-linear-to-r from-primary/70 via-white/20 to-transparent"
          >
            {!reduceMotion && (
              <motion.span
                animate={{
                  x: ["-100%", "450%"],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "linear",
                }}
                className="absolute inset-y-0 left-0 w-1/3 bg-linear-to-r from-transparent via-[#ff4545] to-transparent"
              />
            )}
          </motion.div>

          {/* Description */}
          <motion.p
            variants={contentVariants}
            className="mt-5 max-w-[460px] text-sm leading-[1.85] text-white/75 sm:text-base"
          >
            {description}
          </motion.p>

          {/* Dynamic Buttons */}
          <motion.div
            variants={contentVariants}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            {buttons.map(
              ({ id, label, url, variant }) => (
                <motion.a
                  key={id}
                  href={url}
                  whileHover={
                    reduceMotion
                      ? undefined
                      : { y: -4 }
                  }
                  whileTap={
                    reduceMotion
                      ? undefined
                      : { scale: 0.97 }
                  }
                  transition={{
                    duration: 0.3,
                    ease: EASE,
                  }}
                  className={`group relative inline-flex min-h-[50px] items-center justify-center gap-2.5 overflow-hidden rounded-md border px-5 py-3 text-sm font-semibold text-white transition-[background-color,border-color,box-shadow] duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary sm:px-7 ${
                    variant === "primary"
                      ? "border-[#e50914]/60 bg-linear-to-b from-[#ed1111] to-[#990000] shadow-[0_5px_20px_#ff000020] hover:shadow-[0_0_30px_#ff000050]"
                      : "border-white/20 bg-[#0c0c0e]/80 hover:border-[#ff2020] hover:bg-[#ff000010]"
                  }`}
                >
                  {/* Button Shine */}
                  {variant === "primary" && (
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-0 -left-full w-1/2 skew-x-[-25deg] bg-linear-to-r from-transparent via-white/25 to-transparent motion-safe:transition-all motion-safe:duration-700 motion-safe:group-hover:left-[150%]"
                    />
                  )}

                  <span className="relative z-10">
                    {label}
                  </span>

                  <ArrowUpRight
                    size={16}
                    strokeWidth={1.8}
                    aria-hidden="true"
                    className="relative z-10 motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
                  />
                </motion.a>
              )
            )}
          </motion.div>
        </motion.div>

        {/* =====================================
            RIGHT SIDE 3D IMAGE
        ====================================== */}

        <motion.div
          initial={
            reduceMotion
              ? false
              : {
                  opacity: 0,
                  x: 50,
                  scale: 0.92,
                  filter: "blur(12px)",
                }
          }
          animate={{
            opacity: 1,
            x: 0,
            scale: 1,
            filter: "blur(0px)",
          }}
          transition={{
            duration: reduceMotion ? 0 : 1.4,
            ease: EASE,
          }}
          className="relative aspect-[5/3] w-full min-w-0 lg:absolute lg:inset-y-0 lg:right-0 lg:aspect-auto lg:w-[67%]"
        >
          {/* Radar Technology Background */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-[60%] aspect-square w-[60%] -translate-x-1/2 -translate-y-1/2"
          >
            {/* Outer Dashed Ring */}
            <motion.div
              animate={
                reduceMotion
                  ? undefined
                  : { rotate: 360 }
              }
              transition={{
                duration: 55,
                repeat: Infinity,
                ease: "linear",
              }}
              className="absolute inset-0 rounded-full border border-dashed border-primary/25"
            >
              <span className="absolute top-0 left-1/2 size-2 rounded-full bg-primary shadow-[0_0_15px_#ff0000]" />

              <span className="absolute top-1/2 right-0 size-2 rounded-full bg-primary shadow-[0_0_15px_#ff0000]" />

              <span className="absolute bottom-0 left-1/2 size-2 rounded-full bg-primary shadow-[0_0_15px_#ff0000]" />
            </motion.div>

            {/* Middle Rotating Ring */}
            <motion.div
              animate={
                reduceMotion
                  ? undefined
                  : { rotate: -360 }
              }
              transition={{
                duration: 35,
                repeat: Infinity,
                ease: "linear",
              }}
              className="absolute inset-[6%] rounded-full border border-primary/10 border-t-primary/60 border-b-primary/60"
            />

            {/* Inner Ring */}
            <motion.div
              animate={
                reduceMotion
                  ? undefined
                  : { rotate: 360 }
              }
              transition={{
                duration: 25,
                repeat: Infinity,
                ease: "linear",
              }}
              className="absolute inset-[12%] rounded-full border border-dashed border-primary/20"
            />

            {/* Rotating Radar Sweep */}
            <motion.div
              animate={
                reduceMotion
                  ? undefined
                  : { rotate: 360 }
              }
              transition={{
                duration: 12,
                repeat: Infinity,
                ease: "linear",
              }}
              className="absolute inset-[3%] rounded-full opacity-30"
              style={{
                background:
                  "conic-gradient(from 0deg, transparent 0deg, transparent 300deg, #ff000030 350deg, #ff303080 360deg)",
              }}
            />
          </div>

          {/* Expanding Security Waves */}
          {!reduceMotion &&
            [0, 1, 2].map((index) => (
              <div
                key={index}
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-[60%] aspect-square w-[40%] -translate-x-1/2 -translate-y-1/2"
              >
                <motion.div
                  initial={{
                    scale: 0.65,
                    opacity: 0,
                  }}
                  animate={{
                    scale: [0.65, 1.6],
                    opacity: [0, 0.35, 0],
                  }}
                  transition={{
                    duration: 5,
                    delay: index * 1.65,
                    repeat: Infinity,
                    ease: "easeOut",
                  }}
                  className="absolute inset-0 rounded-full border border-primary/50"
                />
              </div>
            ))}

          {/* Animated Red Image Glow */}
          <motion.div
            aria-hidden="true"
            animate={
              reduceMotion
                ? undefined
                : {
                    opacity: [0.25, 0.6, 0.25],
                    scale: [0.95, 1.1, 0.95],
                  }
            }
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="pointer-events-none absolute top-1/2 left-[60%] h-[65%] w-[55%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-red-600/20 blur-[80px]"
          />

          {/* 3D Mouse Responsive Image */}
          <div
            className="relative h-full w-full"
            style={{
              perspective: "1200px",
            }}
          >
            <motion.div
              style={{
                rotateX: reduceMotion ? 0 : rotateX,
                rotateY: reduceMotion ? 0 : rotateY,
                x: reduceMotion ? 0 : imageX,
                y: reduceMotion ? 0 : imageY,
                transformStyle: "preserve-3d",
              }}
              className="relative h-full w-full"
            >
              {/* Floating Digital Globe */}
              <motion.div
                animate={
                  reduceMotion
                    ? undefined
                    : {
                        y: [0, -12, 0],
                      }
                }
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="relative h-full w-full"
              >
                <Image
                  src={image1}
                  alt={imageAlt}
                  fill
                  preload
                  unoptimized={image1
                    .toLowerCase()
                    .endsWith(".gif")}
                  sizes="(min-width: 1366px) 915px, (min-width: 1024px) 67vw, 100vw"
                  className="object-contain object-center drop-shadow-[0_0_25px_#ff000020] lg:object-right"
                />
              </motion.div>
            </motion.div>
          </div>

          {/* Image Blending */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 hidden bg-linear-to-r from-[#050505] via-transparent to-transparent lg:block"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-linear-to-t from-[#050505] to-transparent"
          />

          

          {/* Decorative Technology Corners */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-[10%] right-[5%] hidden size-10 border-t border-r border-primary/35 lg:block"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-[10%] left-[20%] hidden size-10 border-b border-l border-primary/35 lg:block"
          />
        </motion.div>
      </Container>

    </section>
  );
}
