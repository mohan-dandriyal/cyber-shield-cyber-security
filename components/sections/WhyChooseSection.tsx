
"use client";

import Image from "next/image";
import {
  motion,
  useReducedMotion,
  type Variants,
} from "framer-motion";

import {
  FaUserShield,
  FaLightbulb,
  FaEye,
  FaBolt,
  FaDesktop,
  FaShieldAlt,
} from "react-icons/fa";

import type { IconType } from "react-icons";

import { WhatWeDoData } from "@/types/template.type";
import Container from "../common/Container";
import SectionHeader from "../common/SectionHeader";

const EASE = [0.22, 1, 0.36, 1] as const;

const iconMap: Record<string, IconType> = {
  FaUserShield,
  FaLightbulb,
  FaEye,
  FaBolt,
  FaDesktop,
  FaShieldAlt,
};

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.18,
      delayChildren: 0.15,
    },
  },
};

const featureVariants: Variants = {
  hidden: (direction: number) => ({
    opacity: 0,
    x: direction * 35,
  }),
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.85,
      ease: EASE,
    },
  },
};

const connectionPaths = [
  "M0 80 H90 Q110 80 110 100 V185 H200",
  "M0 250 H200",
  "M0 420 H90 Q110 420 110 400 V315 H200",

  "M800 80 H710 Q690 80 690 100 V185 H600",
  "M800 250 H600",
  "M800 420 H710 Q690 420 690 400 V315 H600",
];

export default function WhatWeDoSection() {
  const {
    subtitle,
    title1,
    title2,
    title3,
    description,
    image,
    imageAlt,
    features,
  } = WhatWeDoData;

  const reduceMotion = useReducedMotion();

  const middle = Math.ceil(features.length / 2);

  const leftFeatures = features.slice(0, middle);
  const rightFeatures = features.slice(middle);

  const renderFeature = (
    feature: (typeof features)[number],
    side: "left" | "right"
  ) => {
    const Icon = iconMap[feature.icon] || FaShieldAlt;

    const isLeft = side === "left";

    return (
      <motion.article
        key={feature.id}
        custom={isLeft ? -1 : 1}
        variants={featureVariants}
        className="group relative flex w-full flex-col items-center"
      >
        {/* Feature Pill */}
        <div
          className={`relative flex min-h-[72px] w-full items-center rounded-full border border-[#b90000] bg-linear-to-r from-[#99000b] via-[#650006] to-[#250003] p-1.5 shadow-[0_0_20px_#ff000010] transition-[border-color,box-shadow] duration-500 hover:border-[#ff3030] hover:shadow-[0_0_25px_#ff000035] ${
            isLeft
              ? "flex-row"
              : "flex-row-reverse"
          }`}
        >
          {/* Feature Title */}
          <h3 className="flex-1 px-3 text-center font-heading text-base leading-tight font-bold tracking-wide text-white uppercase lg:text-lg">
            {feature.title}
          </h3>

          {/* Circular Icon */}
          <motion.div
            whileHover={
              reduceMotion
                ? undefined
                : { scale: 1.08, rotate: 5 }
            }
            transition={{
              duration: 0.35,
              ease: EASE,
            }}
            className="relative grid size-[60px] shrink-0 place-items-center rounded-full border-2 border-[#ff3030]/70 bg-linear-to-br from-[#26090b] to-[#080809] shadow-[0_0_15px_#ff000025]"
          >
            <span
              aria-hidden="true"
              className="absolute inset-1.5 rounded-full border border-dashed border-primary/30"
            />

            <Icon
              aria-hidden="true"
              className="relative z-10 size-6 text-[#ff4040] transition-transform duration-500 group-hover:scale-110"
            />
          </motion.div>

          {/* Connection Node */}
          <span
            aria-hidden="true"
            className={`absolute top-1/2 hidden size-2 -translate-y-1/2 rounded-full bg-[#ff3030] shadow-[0_0_12px_#ff0000] lg:block ${
              isLeft ? "-right-4" : "-left-4"
            }`}
          />
        </div>

        {/* Description */}
        <p className="mx-auto mt-4 max-w-[290px] px-3 text-center text-sm leading-relaxed text-white/65">
          {feature.description}
        </p>
      </motion.article>
    );
  };

  return (
    <section
      id="why-choose-us"
      aria-labelledby="why-choose-title"
      className="relative isolate overflow-hidden bg-dark py-16 text-white lg:py-18"
    >
      {/* Background Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,#99000020,transparent_60%)]"
      />

      {/* Digital Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.035]"
        style={{
          backgroundImage: `
            linear-gradient(#ffffff 1px, transparent 1px),
            linear-gradient(90deg, #ffffff 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
          maskImage:
            "radial-gradient(ellipse at center, black, transparent 80%)",
        }}
      />

      <Container className="relative">

        {/* Section Heading */}
        <motion.div
          initial={
            reduceMotion
              ? false
              : { opacity: 0, y: 25 }
          }
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
            amount: 0.3,
          }}
          transition={{
            duration: reduceMotion ? 0 : 0.8,
            ease: EASE,
          }}
          className="mx-auto mb-12 max-w-[800px] text-center lg:mb-16"
        >
          <p className="mb-4 text-xs font-semibold tracking-[0.18em] text-[#ff3030] uppercase sm:text-sm">
            {subtitle}
          </p>

          <div className="flex items-center justify-center gap-4 sm:gap-6">
            <span
              aria-hidden="true"
              className="h-px max-w-[150px] flex-1 bg-linear-to-r from-transparent to-primary"
            />

            <SectionHeader
              id="why-choose-title"
              className="leading-none"
            >
              {title1} {title2}{" "}
              <span className="text-[#ff2020]">
                {title3}
              </span>
            </SectionHeader>

            <span
              aria-hidden="true"
              className="h-px max-w-[150px] flex-1 bg-linear-to-l from-transparent to-primary"
            />
          </div>

          <p className="mx-auto mt-5 max-w-[580px] text-sm leading-relaxed text-white/70 sm:text-base">
            {description}
          </p>
        </motion.div>

        {/* Main Connected Layout */}
        <div className="relative grid items-center gap-10 lg:min-h-[500px] lg:grid-cols-[1fr_1.15fr_1fr] lg:gap-12">

          {/* Animated Connection Lines */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-[28%] z-0 hidden w-[44%] lg:block"
          >
            <svg
              viewBox="0 0 800 500"
              preserveAspectRatio="none"
              className="h-full w-full overflow-visible"
              fill="none"
            >
              {connectionPaths.map((path, index) => (
                <g key={index}>
                  {/* Static Connection */}
                  <path
                    d={path}
                    stroke="#ff2020"
                    strokeWidth="1.5"
                    strokeDasharray="6 6"
                    opacity=".35"
                  />

                  {/* Moving Energy */}
                  <motion.path
                    d={path}
                    stroke="#ff3030"
                    strokeWidth="2"
                    strokeDasharray="12 100"
                    strokeLinecap="round"
                    animate={
                      reduceMotion
                        ? undefined
                        : {
                            strokeDashoffset: [0, -112],
                          }
                    }
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      ease: "linear",
                      delay: index * 0.25,
                    }}
                    className="drop-shadow-[0_0_5px_#ff0000]"
                  />
                </g>
              ))}
            </svg>
          </div>

          {/* Left Features */}
          <motion.div
            variants={containerVariants}
            initial={reduceMotion ? false : "hidden"}
            whileInView="visible"
            viewport={{
              once: true,
              amount: 0.15,
            }}
            className="relative z-10 order-2 grid gap-8 sm:grid-cols-2 lg:order-1 lg:grid-cols-1 lg:gap-12"
          >
            {leftFeatures.map((feature) =>
              renderFeature(feature, "left")
            )}
          </motion.div>

          {/* Central Cybersecurity Hub */}
          <motion.div
            initial={
              reduceMotion
                ? false
                : { opacity: 0, scale: 0.85 }
            }
            whileInView={{
              opacity: 1,
              scale: 1,
            }}
            viewport={{
              once: true,
              amount: 0.2,
            }}
            transition={{
              duration: reduceMotion ? 0 : 1.2,
              ease: EASE,
            }}
            className="relative z-10 order-1 mx-auto aspect-square w-full max-w-[340px] lg:order-2 lg:max-w-[400px]"
          >
            {/* Central Glow */}
            <motion.div
              aria-hidden="true"
              animate={
                reduceMotion
                  ? undefined
                  : {
                      opacity: [0.3, 0.65, 0.3],
                      scale: [0.95, 1.08, 0.95],
                    }
              }
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute inset-[15%] rounded-full bg-red-600/30 blur-[65px]"
            />

            {/* Outer Rotating Ring */}
            <motion.div
              aria-hidden="true"
              animate={
                reduceMotion
                  ? undefined
                  : { rotate: 360 }
              }
              transition={{
                duration: 35,
                repeat: Infinity,
                ease: "linear",
              }}
              className="absolute inset-0 rounded-full border border-dashed border-primary/50"
            >
              <span className="absolute top-0 left-1/2 size-2 -translate-x-1/2 rounded-full bg-[#ff3030] shadow-[0_0_15px_#ff0000]" />

              <span className="absolute bottom-0 left-1/2 size-2 -translate-x-1/2 rounded-full bg-[#ff3030] shadow-[0_0_15px_#ff0000]" />
            </motion.div>

            {/* Second Rotating Ring */}
            <motion.div
              aria-hidden="true"
              animate={
                reduceMotion
                  ? undefined
                  : { rotate: -360 }
              }
              transition={{
                duration: 22,
                repeat: Infinity,
                ease: "linear",
              }}
              className="absolute inset-[5%] rounded-full border-2 border-transparent border-t-[#ff3030] border-b-[#ff3030]/40"
            />

            {/* Main Circular Frame */}
            <div className="absolute inset-[11%] overflow-hidden rounded-full border-2 border-[#b90000] bg-linear-to-br from-[#250507] via-[#100709] to-black shadow-[0_0_35px_#ff000020,inset_0_0_35px_#ff000015]">

              {/* Central Shield Image */}
              <motion.div
                animate={
                  reduceMotion
                    ? undefined
                    : { y: [0, -7, 0] }
                }
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="relative h-full w-full"
              >
                <Image
                  src={image}
                  alt={imageAlt}
                  fill
                  sizes="(min-width: 1024px) 320px, 260px"
                  className="object-contain p-5"
                />
              </motion.div>
            </div>

            {/* Connection Points */}
            <span
              aria-hidden="true"
              className="absolute top-1/2 left-0 size-2.5 -translate-y-1/2 rounded-full bg-[#ff3030] shadow-[0_0_15px_#ff0000]"
            />

            <span
              aria-hidden="true"
              className="absolute top-1/2 right-0 size-2.5 -translate-y-1/2 rounded-full bg-[#ff3030] shadow-[0_0_15px_#ff0000]"
            />
          </motion.div>

          {/* Right Features */}
          <motion.div
            variants={containerVariants}
            initial={reduceMotion ? false : "hidden"}
            whileInView="visible"
            viewport={{
              once: true,
              amount: 0.15,
            }}
            className="relative z-10 order-3 grid gap-8 sm:grid-cols-2 lg:grid-cols-1 lg:gap-12"
          >
            {rightFeatures.map((feature) =>
              renderFeature(feature, "right")
            )}
          </motion.div>
        </div>
      </Container>

    </section>
  );
}
