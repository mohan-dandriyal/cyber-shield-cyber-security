
"use client";

import {
  motion,
  useReducedMotion,
  useMotionValue,
  useSpring,
  useTransform,
  useMotionTemplate,
  type Variants,
} from "framer-motion";

import {
  FaShieldAlt,
  FaLock,
  FaCrosshairs,
  FaCloud,
  FaNetworkWired,
  FaDatabase,
} from "react-icons/fa";

import {
  ArrowUpRight,
  ShieldCheck,
} from "lucide-react";

import type { IconType } from "react-icons";

import { ServicesData } from "@/types/template.type";
import Container from "../common/Container";
import SectionHeader from "../common/SectionHeader";

const EASE = [0.22, 1, 0.36, 1] as const;

/* Dynamic Service Icons */
const iconMap: Record<string, IconType> = {
  FaShieldAlt,
  FaLock,
  FaCrosshairs,
  FaCloud,
  FaNetworkWired,
  FaDatabase,
};

/* Container Animation */
const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.13,
      delayChildren: 0.1,
    },
  },
};

/* Card Entrance Animation */
const cardVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 40,
    scale: 0.96,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.85,
      ease: EASE,
    },
  },
};

/* Heading Animation */
const headingVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 25,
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

/* Background Circuit Paths */
const circuitPaths = [
  "M0 80 H120 L180 140 H300",
  "M0 180 H80 L150 250 H280",
  "M0 600 H160 L220 540 H350",
  "M1366 80 H1246 L1186 140 H1066",
  "M1366 180 H1286 L1216 250 H1086",
  "M1366 600 H1206 L1146 540 H1016",
];

/* Stable Background Particles */
const particles = Array.from(
  { length: 18 },
  (_, index) => ({
    id: index,
    left: `${(index * 37 + 13) % 100}%`,
    top: `${(index * 23 + 7) % 100}%`,
    size: index % 3 === 0 ? 3 : 2,
    duration: 5 + (index % 4),
    delay: (index % 6) * 0.6,
  })
);

/* Dynamic Service Type */
type Service = (typeof ServicesData.services)[number];

/* =========================================
   SERVICE CARD
========================================== */

function ServiceCard({
  service,
  index,
}: {
  service: Service;
  index: number;
}) {
  const reduceMotion = useReducedMotion();

  const Icon =
    iconMap[service.icon] || FaShieldAlt;

  /* Mouse Spotlight */
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const spotlight = useMotionTemplate`
    radial-gradient(
      280px circle at ${mouseX}px ${mouseY}px,
      rgba(229, 9, 20, 0.14),
      transparent 80%
    )
  `;

  /* 3D Card Movement */
  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);

  const springX = useSpring(tiltX, {
    stiffness: 180,
    damping: 25,
    mass: 0.6,
  });

  const springY = useSpring(tiltY, {
    stiffness: 180,
    damping: 25,
    mass: 0.6,
  });

  const rotateX = useTransform(
    springY,
    [-0.5, 0.5],
    [5, -5]
  );

  const rotateY = useTransform(
    springX,
    [-0.5, 0.5],
    [-5, 5]
  );

  return (
    <motion.div
      variants={cardVariants}
      className="h-full min-w-0"
      style={{ perspective: "1200px" }}
    >
      <motion.article
        onPointerMove={(event) => {
          if (
            reduceMotion ||
            event.pointerType !== "mouse"
          ) {
            return;
          }

          const rect =
            event.currentTarget.getBoundingClientRect();

          const x = event.clientX - rect.left;
          const y = event.clientY - rect.top;

          mouseX.set(x);
          mouseY.set(y);

          tiltX.set(x / rect.width - 0.5);
          tiltY.set(y / rect.height - 0.5);
        }}
        onPointerLeave={() => {
          tiltX.set(0);
          tiltY.set(0);
        }}
        style={{
          rotateX: reduceMotion ? 0 : rotateX,
          rotateY: reduceMotion ? 0 : rotateY,
        }}
        whileHover={
          reduceMotion ? undefined : { y: -6 }
        }
        transition={{
          duration: 0.35,
          ease: EASE,
        }}
        className="group relative isolate flex h-full min-w-0 flex-col overflow-hidden rounded-xl border border-primary/20 bg-linear-to-br from-[#171719] via-[#101012] to-[#080809] p-6 shadow-[0_8px_30px_#00000030] transition-[border-color,box-shadow] duration-500 hover:border-primary/80 hover:shadow-[0_10px_35px_#ff000018] focus-within:border-primary/80 lg:p-8"
      >
        {/* =====================================
            MOUSE RESPONSIVE SPOTLIGHT
        ====================================== */}

        {!reduceMotion && (
          <motion.div
            aria-hidden="true"
            style={{ background: spotlight }}
            className="pointer-events-none absolute inset-0 -z-10 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          />
        )}

        {/* Static Corner Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 -z-10 size-56 rounded-full bg-primary/10 blur-[80px]"
        />

        {/* =====================================
            CARD DIGITAL CIRCUIT PATTERN
        ====================================== */}

        <svg
          aria-hidden="true"
          viewBox="0 0 200 150"
          fill="none"
          className="pointer-events-none absolute top-0 right-0 -z-10 w-44 opacity-25 transition-opacity duration-500 group-hover:opacity-70"
        >
          {[
            "M200 15 H130 L100 45 H55",
            "M200 45 H155 L125 75 H90",
            "M200 85 H175 L140 120 H110",
          ].map((path, pathIndex) => (
            <g key={pathIndex}>
              <path
                d={path}
                stroke="#850000"
                strokeWidth="0.8"
              />

              <motion.path
                d={path}
                stroke="#ff3030"
                strokeWidth="1.2"
                strokeLinecap="round"
                strokeDasharray="10 80"
                animate={
                  reduceMotion
                    ? undefined
                    : {
                        strokeDashoffset: [0, -180],
                      }
                }
                transition={{
                  duration: 5 + pathIndex,
                  repeat: Infinity,
                  delay: pathIndex * 0.5,
                  ease: "linear",
                }}
              />
            </g>
          ))}

          <motion.circle
            cx="55"
            cy="45"
            r="2.5"
            fill="#ff3030"
            animate={
              reduceMotion
                ? undefined
                : { opacity: [0.2, 1, 0.2] }
            }
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />

          <circle
            cx="90"
            cy="75"
            r="2"
            fill="#ff3030"
          />

          <circle
            cx="110"
            cy="120"
            r="2"
            fill="#ff3030"
          />
        </svg>


        {/* =====================================
            ANIMATED SHIELD ICON
        ====================================== */}

        <div className="relative mb-6 w-fit">
          <motion.div
            animate={
              reduceMotion
                ? undefined
                : { y: [0, -5, 0] }
            }
            transition={{
              duration: 4.5,
              delay: index * 0.35,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="relative grid size-[78px] place-items-center lg:size-[88px]"
          >
            {/* Icon Background Glow */}
            <div
              aria-hidden="true"
              className="absolute inset-2 rounded-full bg-primary/15 blur-xl transition-all duration-500 group-hover:bg-primary/30"
            />

            {/* Shield SVG */}
            <svg
              viewBox="0 0 64 72"
              fill="none"
              aria-hidden="true"
              className="absolute inset-0 size-full drop-shadow-[0_0_10px_#ff000035]"
            >
              {/* Outer Shield */}
              <path
                d="M32 3L59 14V34C59 49 48 61 32 69C16 61 5 49 5 34V14L32 3Z"
                fill="#210709"
                stroke="#ff2020"
                strokeWidth="1.4"
              />

              {/* Inner Shield */}
              <path
                d="M32 9L53 18V34C53 46 44 56 32 63C20 56 11 46 11 34V18L32 9Z"
                fill="#10090b"
                stroke="#ff2020"
                strokeOpacity="0.3"
                strokeWidth="1"
              />

              {/* Animated Shield Outline */}
              <motion.path
                d="M32 3L59 14V34C59 49 48 61 32 69C16 61 5 49 5 34V14L32 3Z"
                stroke="#ff6565"
                strokeWidth="2"
                strokeLinecap="round"
                strokeDasharray="18 182"
                animate={
                  reduceMotion
                    ? undefined
                    : {
                        strokeDashoffset: [0, -200],
                      }
                }
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  delay: index * 0.4,
                  ease: "linear",
                }}
              />
            </svg>

            {/* Dynamic Service Icon */}
            <Icon
              aria-hidden="true"
              className="relative z-10 size-7 text-[#ff4545] drop-shadow-[0_0_8px_#ff000060] motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-115 lg:size-8"
            />
          </motion.div>

          {/* Icon Bottom Shadow */}
          <motion.div
            aria-hidden="true"
            animate={
              reduceMotion
                ? undefined
                : {
                    scaleX: [1, 0.7, 1],
                    opacity: [0.5, 0.2, 0.5],
                  }
            }
            transition={{
              duration: 4.5,
              delay: index * 0.35,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute -bottom-2 left-[15%] h-1.5 w-[70%] rounded-full bg-primary/40 blur-md"
          />
        </div>

        {/* =====================================
            SERVICE CONTENT
        ====================================== */}

        <h3 className="font-heading text-lg leading-tight font-bold tracking-wide text-white uppercase transition-colors duration-300 group-hover:text-[#ff4545] sm:text-xl">
          {service.title}
        </h3>

        {/* Animated Title Line */}
        <div
          aria-hidden="true"
          className="relative mt-3 mb-4 h-px w-12 overflow-hidden bg-primary/30 transition-[width] duration-500 group-hover:w-24"
        >
          <span className="absolute inset-0 bg-linear-to-r from-[#ff3030] to-transparent" />
        </div>

        {/* Dynamic Description */}
        <p className="mb-7 flex-1 text-sm leading-[1.85] text-white/65 sm:text-base">
          {service.description}
        </p>

        {/* =====================================
            LEARN MORE LINK
        ====================================== */}

        <div className="relative border-t border-white/10 pt-5">
          {/* Animated Divider */}
          <span
            aria-hidden="true"
            className="absolute inset-x-0 -top-px h-px origin-left scale-x-0 bg-linear-to-r from-primary via-primary/40 to-transparent motion-safe:transition-transform motion-safe:duration-700 group-hover:scale-x-100"
          />

          <motion.a
            href={service.url}
            aria-label={ServicesData.learnMoreAriaLabel.replace("{service}", service.title)}
            whileTap={
              reduceMotion
                ? undefined
                : { scale: 0.98 }
            }
            className="group/link flex w-full items-center justify-between gap-4 rounded-sm text-sm font-semibold tracking-wider text-[#ff4545] uppercase focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
          >
            <span className="transition-colors duration-300 group-hover/link:text-white">
              {ServicesData.learnMoreLabel}
            </span>

            {/* Animated Arrow Button */}
            <span className="relative grid size-10 shrink-0 place-items-center overflow-hidden rounded-md border border-primary/30 bg-primary/5 text-primary transition-all duration-300 group-hover/link:border-primary group-hover/link:bg-primary group-hover/link:text-white group-hover/link:shadow-[0_0_20px_#ff000040]">

              {/* Shine Effect */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 -left-full w-1/2 skew-x-[-25deg] bg-white/25 motion-safe:transition-all motion-safe:duration-700 motion-safe:group-hover/link:left-[150%]"
              />

              <ArrowUpRight
                size={19}
                strokeWidth={1.8}
                aria-hidden="true"
                className="relative motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover/link:translate-x-0.5 motion-safe:group-hover/link:-translate-y-0.5"
              />
            </span>
          </motion.a>
        </div>

        {/* =====================================
            ANIMATED CARD BORDERS
        ====================================== */}

        {/* Top Laser Border */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px overflow-hidden bg-primary/15"
        >
          {!reduceMotion && (
            <motion.div
              animate={{
                x: ["-100%", "400%"],
              }}
              transition={{
                duration: 5,
                delay: index * 0.6,
                repeat: Infinity,
                repeatDelay: 1,
                ease: "linear",
              }}
              className="h-full w-1/3 bg-linear-to-r from-transparent via-[#ff4545] to-transparent"
            />
          )}
        </div>

        {/* Top Left Corner */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-0 size-5 rounded-tl-xl border-t-2 border-l-2 border-primary/50 transition-all duration-500 group-hover:size-8 group-hover:border-primary"
        />

        {/* Bottom Right Corner */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-0 bottom-0 size-5 rounded-br-xl border-r-2 border-b-2 border-primary/50 transition-all duration-500 group-hover:size-8 group-hover:border-primary"
        />
      </motion.article>
    </motion.div>
  );
}

/* =========================================
   MAIN SERVICES SECTION
========================================== */

export default function ServicesSection() {
  const {
    subtitle,
    title1,
    title2,
    description,
    services,
  } = ServicesData;

  const reduceMotion = useReducedMotion();

  return (
    <section
      id="services"
      aria-labelledby="services-title"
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
              "radial-gradient(ellipse at center, black, transparent 85%)",
          }}
        />

        {/* Top Ambient Glow */}
        <motion.div
          animate={
            reduceMotion
              ? undefined
              : {
                  opacity: [0.08, 0.2, 0.08],
                  scale: [1, 1.2, 1],
                }
          }
          transition={{
            duration: 9,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -top-52 left-1/2 h-[450px] w-[850px] -translate-x-1/2 rounded-full bg-primary opacity-10 blur-[150px]"
        />

        {/* Bottom Left Glow */}
        <motion.div
          animate={
            reduceMotion
              ? undefined
              : {
                  x: [0, 80, 0],
                  opacity: [0.05, 0.15, 0.05],
                }
          }
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -bottom-40 -left-40 size-[500px] rounded-full bg-primary opacity-10 blur-[140px]"
        />

        {/* Bottom Right Glow */}
        <div className="absolute -right-40 -bottom-40 size-[450px] rounded-full bg-primary/10 blur-[140px]" />

        {/* Animated Circuit Background */}
        <svg
          viewBox="0 0 1366 850"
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
                strokeDasharray="15 150"
                strokeLinecap="round"
                animate={
                  reduceMotion
                    ? undefined
                    : {
                        strokeDashoffset: [0, -330],
                      }
                }
                transition={{
                  duration: 6 + (index % 3),
                  repeat: Infinity,
                  delay: index * 0.4,
                  ease: "linear",
                }}
              />
            </g>
          ))}
        </svg>

        {/* Floating Digital Particles */}
        {particles.map((particle) => (
          <motion.span
            key={particle.id}
            initial={{ opacity: 0.15 }}
            animate={
              reduceMotion
                ? undefined
                : {
                    y: [0, -25, 0],
                    opacity: [0.1, 0.65, 0.1],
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
            className="absolute rounded-full bg-[#ff3030] shadow-[0_0_8px_#ff0000]"
          />
        ))}

        {/* Rotating Background Technology Ring */}
        <div className="absolute -top-[350px] left-1/2 size-[750px] -translate-x-1/2">
          <motion.div
            animate={
              reduceMotion
                ? undefined
                : { rotate: 360 }
            }
            transition={{
              duration: 70,
              repeat: Infinity,
              ease: "linear",
            }}
            className="absolute inset-0 rounded-full border border-dashed border-primary/10"
          >
            <span className="absolute bottom-0 left-1/2 size-2 rounded-full bg-primary/60 shadow-[0_0_12px_#ff0000]" />
          </motion.div>

          <motion.div
            animate={
              reduceMotion
                ? undefined
                : { rotate: -360 }
            }
            transition={{
              duration: 50,
              repeat: Infinity,
              ease: "linear",
            }}
            className="absolute inset-10 rounded-full border border-primary/5 border-t-primary/20 border-b-primary/20"
          />
        </div>
      </div>

      <Container className="relative">

        {/* =====================================
            SECTION HEADING
        ====================================== */}

        <motion.div
          variants={containerVariants}
          initial={reduceMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{
            once: true,
            amount: 0.25,
          }}
          className="mx-auto mb-12 max-w-[850px] text-center lg:mb-16"
        >
          {/* Section Tagline */}
          <motion.div
            variants={headingVariants}
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-2"
          >
            <ShieldCheck
              size={15}
              strokeWidth={1.8}
              className="text-primary"
              aria-hidden="true"
            />

            <span className="text-[10px] font-semibold tracking-[0.2em] text-[#ff4545] uppercase sm:text-xs">
              {subtitle}
            </span>
          </motion.div>

          {/* Section Title */}
          <motion.div
            variants={headingVariants}
            className="flex items-center justify-center gap-4 sm:gap-6"
          >
            {/* Left Animated Heading Line */}
            <motion.span
              aria-hidden="true"
              initial={
                reduceMotion ? false : { scaleX: 0 }
              }
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{
                duration: reduceMotion ? 0 : 1.2,
                ease: EASE,
              }}
              className="hidden h-px max-w-[140px] flex-1 origin-right bg-linear-to-r from-transparent to-primary sm:block"
            />

            <SectionHeader
              id="services-title"
              className="min-w-0 leading-tight tracking-tight"
            >
              {title1}{" "}

              <span className="bg-linear-to-b from-[#ff4545] to-[#c00000] bg-clip-text text-transparent">
                {title2}
              </span>
            </SectionHeader>

            {/* Right Animated Heading Line */}
            <motion.span
              aria-hidden="true"
              initial={
                reduceMotion ? false : { scaleX: 0 }
              }
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{
                duration: reduceMotion ? 0 : 1.2,
                ease: EASE,
              }}
              className="hidden h-px max-w-[140px] flex-1 origin-left bg-linear-to-l from-transparent to-primary sm:block"
            />
          </motion.div>

          {/* Section Description */}
          <motion.p
            variants={headingVariants}
            className="mx-auto mt-4 max-w-[650px] text-sm leading-relaxed text-white/65 sm:text-base"
          >
            {description}
          </motion.p>
        </motion.div>

        {/* =====================================
            DYNAMIC SERVICES GRID
        ====================================== */}

        <motion.div
          variants={containerVariants}
          initial={reduceMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{
            once: true,
            amount: 0.1,
          }}
          className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7"
        >
          {services.map((service, index) => (
            <ServiceCard
              key={service.id}
              service={service}
              index={index}
            />
          ))}
        </motion.div>

        {/* =====================================
            BOTTOM CYBERSECURITY DIVIDER
        ====================================== */}

        {/* <div
          aria-hidden="true"
          className="mt-12 flex items-center justify-center gap-5 lg:mt-16"
        >
          <div className="relative h-px max-w-[220px] flex-1 overflow-hidden bg-linear-to-r from-transparent to-primary/40">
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
                className="absolute inset-y-0 left-0 w-1/3 bg-linear-to-r from-transparent via-primary to-transparent"
              />
            )}
          </div>

          <motion.div
            animate={
              reduceMotion
                ? undefined
                : {
                    opacity: [0.5, 1, 0.5],
                  }
            }
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="relative grid size-10 place-items-center rounded-lg border border-primary/30 bg-primary/5"
          >
            <ShieldCheck
              size={22}
              strokeWidth={1.5}
              className="text-primary"
            />
          </motion.div>

          <div className="relative h-px max-w-[220px] flex-1 overflow-hidden bg-linear-to-l from-transparent to-primary/40">
            {!reduceMotion && (
              <motion.span
                animate={{
                  x: ["400%", "-100%"],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "linear",
                }}
                className="absolute inset-y-0 left-0 w-1/3 bg-linear-to-r from-transparent via-primary to-transparent"
              />
            )}
          </div>
        </div> */}
      </Container>
    </section>
  );
}
