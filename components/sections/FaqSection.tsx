

"use client";

import Image from "next/image";
import { useState } from "react";

import {
  motion,
  AnimatePresence,
  useReducedMotion,
  type Variants,
} from "framer-motion";

import {
  Plus,
  Minus,
  Headset,
  ArrowUpRight,
} from "lucide-react";

import { FaqData } from "@/types/template.type";
import CircuitBackground from "../common/CircuitBackground";
import Container from "../common/Container";
import SectionHeader from "../common/SectionHeader";

const EASE = [0.22, 1, 0.36, 1] as const;

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
    },
  },
};

const itemVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 25,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.75,
      ease: EASE,
    },
  },
};

export default function FaqSection() {
  const {
    subtitle,
    title1,
    title2,
    description,
    image,
    imageAlt,
    contactPrompt,
    faqs,
  } = FaqData;

  const [activeId, setActiveId] = useState<string | null>(
    faqs[0]?.id ?? null
  );

  const reduceMotion = useReducedMotion();

  const toggleFaq = (id: string) => {
    setActiveId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      aria-labelledby="faq-title"
      className="relative isolate overflow-hidden bg-dark py-16 text-white lg:py-18"
    >
      <CircuitBackground />

      <Container className="relative">

        {/* Section Heading */}
        <motion.div
          initial={
            reduceMotion
              ? false
              : { opacity: 0, y: 30 }
          }
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{
            duration: reduceMotion ? 0 : 0.85,
            ease: EASE,
          }}
          className="mx-auto mb-10 max-w-[850px] text-center lg:mb-14"
        >
          {/* Subtitle */}
          <p className="mb-4 text-xs font-semibold tracking-[0.2em] text-primary uppercase sm:text-sm">
            {subtitle}
          </p>

          {/* Title */}
          <div className="flex items-center justify-center gap-4 sm:gap-6">
            <span
              aria-hidden="true"
              className="hidden h-px max-w-[90px] flex-1 bg-linear-to-r from-transparent to-primary sm:block"
            />

            <SectionHeader
              id="faq-title"
              className="leading-tight"
            >
              {title1}{" "}
              <span className="bg-linear-to-b from-[#ff4040] to-[#b90000] bg-clip-text text-transparent">
                {title2}
              </span>
            </SectionHeader>

            <span
              aria-hidden="true"
              className="hidden h-px max-w-[90px] flex-1 bg-linear-to-l from-transparent to-primary sm:block"
            />
          </div>

          {/* Heading Underline */}
          <div
            aria-hidden="true"
            className="mx-auto mt-4 h-0.5 w-16 bg-primary shadow-[0_0_12px_#ff000050]"
          />

          <p className="mx-auto mt-5 max-w-[650px] text-sm leading-relaxed text-white/65 sm:text-base">
            {description}
          </p>
        </motion.div>

        {/* Main FAQ Layout */}
        <div className="grid items-center gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">

          {/* Left Side Image */}
          <motion.div
            initial={
              reduceMotion
                ? false
                : { opacity: 0, x: -40 }
            }
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
              duration: reduceMotion ? 0 : 1,
              ease: EASE,
            }}
            className="relative min-w-0"
          >
            {/* Image Container */}
            <div className="relative isolate mx-auto aspect-square max-w-[520px]">

              {/* Background Red Glow */}
              <div
                aria-hidden="true"
                className="absolute inset-[15%] -z-10 rounded-full bg-primary/15 blur-[90px]"
              />

              {/* Outer Animated Ring */}
              <motion.div
                aria-hidden="true"
                animate={
                  reduceMotion
                    ? undefined
                    : { rotate: 360 }
                }
                transition={{
                  duration: 40,
                  repeat: Infinity,
                  ease: "linear",
                }}
                className="absolute inset-[8%] rounded-full border border-dashed border-primary/25"
              />

              {/* Inner Animated Ring */}
              <motion.div
                aria-hidden="true"
                animate={
                  reduceMotion
                    ? undefined
                    : { rotate: -360 }
                }
                transition={{
                  duration: 30,
                  repeat: Infinity,
                  ease: "linear",
                }}
                className="absolute inset-[14%] rounded-full border border-primary/15 border-t-primary/70 border-b-primary/70"
              />

              {/* Floating Cybersecurity Image */}
              <motion.div
                animate={
                  reduceMotion
                    ? undefined
                    : { y: [0, -12, 0] }
                }
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute inset-[5%]"
              >
                <Image
                  src={image}
                  alt={imageAlt}
                  fill
                  sizes="(min-width: 1024px) 40vw, 90vw"
                  className="object-contain drop-shadow-[0_0_30px_#ff000025]"
                />
              </motion.div>

              {/* Decorative Corners */}
              <span
                aria-hidden="true"
                className="absolute top-[5%] left-[5%] size-10 border-t border-l border-primary/50"
              />

              <span
                aria-hidden="true"
                className="absolute right-[5%] bottom-[5%] size-10 border-r border-b border-primary/50"
              />
            </div>

            {/* Contact Support Card */}
            <a
              href={contactPrompt.url}
              className="group relative mt-4 flex items-center gap-4 overflow-hidden rounded-lg border border-primary/30 bg-linear-to-r from-[#22090c] to-[#101012] p-4 transition-[border-color,box-shadow] duration-300 hover:border-primary hover:shadow-[0_0_25px_#ff000020] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary sm:p-5"
            >
              <div className="grid size-13 shrink-0 place-items-center rounded-lg border border-primary/40 bg-primary/10">
                <Headset
                  size={26}
                  strokeWidth={1.5}
                  className="text-primary"
                  aria-hidden="true"
                />
              </div>

              <div className="min-w-0 flex-1">
                <h3 className="font-heading text-xl font-bold">
                  {contactPrompt.title}
                </h3>

                <p className="mt-1 text-xs leading-relaxed text-white/60 sm:text-sm">
                  {contactPrompt.description}
                </p>
              </div>

              <ArrowUpRight
                size={22}
                aria-hidden="true"
                className="shrink-0 text-primary motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:translate-x-1 motion-safe:group-hover:-translate-y-1"
              />
            </a>
          </motion.div>

          {/* Right Side FAQ Accordion */}
          <motion.div
            variants={containerVariants}
            initial={reduceMotion ? false : "hidden"}
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            className="min-w-0 space-y-3.5"
          >
            {faqs.map((faq) => {
              const isActive = activeId === faq.id;

              return (
                <motion.article
                  key={faq.id}
                  variants={itemVariants}
                  className={`group relative isolate overflow-hidden rounded-lg border transition-[border-color,background-color,box-shadow] duration-500 ${
                    isActive
                      ? "border-primary/80 bg-[#19090c] shadow-[0_0_20px_#ff000012]"
                      : "border-white/10 bg-[#111113] hover:border-primary/40"
                  }`}
                >
                  {/* Active Left Border */}
                  <motion.span
                    aria-hidden="true"
                    initial={false}
                    animate={{
                      opacity: isActive ? 1 : 0,
                      scaleY: isActive ? 1 : 0,
                    }}
                    transition={{
                      duration: reduceMotion ? 0 : 0.35,
                      ease: EASE,
                    }}
                    className="absolute inset-y-0 left-0 w-0.5 origin-center bg-primary shadow-[0_0_10px_#ff0000]"
                  />

                  {/* Active Background Glow */}
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,#99000020,transparent_70%)] transition-opacity duration-500 ${
                      isActive ? "opacity-100" : "opacity-0"
                    }`}
                  />

                  {/* Question */}
                  <h3>
                    <button
                      id={`faq-button-${faq.id}`}
                      type="button"
                      aria-expanded={isActive}
                      aria-controls={`faq-answer-${faq.id}`}
                      onClick={() => toggleFaq(faq.id)}
                      className="flex w-full cursor-pointer items-center gap-4 px-4 py-5 text-left outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary sm:px-6"
                    >

                      {/* Question Text */}
                      <span
                        className={`flex-1 text-sm leading-relaxed font-semibold transition-colors duration-300 sm:text-base ${
                          isActive
                            ? "text-white"
                            : "text-white/80 group-hover:text-white"
                        }`}
                      >
                        {faq.question}
                      </span>

                      {/* Expand / Collapse Icon */}
                      <span
                        aria-hidden="true"
                        className={`relative grid size-9 shrink-0 place-items-center rounded-md border transition-all duration-300 ${
                          isActive
                            ? "border-primary bg-primary text-white shadow-[0_0_12px_#ff000030]"
                            : "border-white/10 bg-white/5 text-white/70 group-hover:border-primary/50"
                        }`}
                      >
                        <motion.span
                          initial={false}
                          animate={{
                            rotate: isActive ? 180 : 0,
                          }}
                          transition={{
                            duration: reduceMotion ? 0 : 0.35,
                          }}
                          className="grid place-items-center"
                        >
                          {isActive ? (
                            <Minus size={18} />
                          ) : (
                            <Plus size={18} />
                          )}
                        </motion.span>
                      </span>
                    </button>
                  </h3>

                  {/* Animated Answer */}
                  <div
                    id={`faq-answer-${faq.id}`}
                    role="region"
                    aria-labelledby={`faq-button-${faq.id}`}
                    aria-hidden={!isActive}
                  >
                    <AnimatePresence initial={false}>
                      {isActive && (
                        <motion.div
                          key={faq.id}
                          initial={{
                            height: 0,
                            opacity: 0,
                          }}
                          animate={{
                            height: "auto",
                            opacity: 1,
                          }}
                          exit={{
                            height: 0,
                            opacity: 0,
                          }}
                          transition={{
                            duration: reduceMotion ? 0 : 0.4,
                            ease: EASE,
                          }}
                          className="overflow-hidden"
                        >
                          <div className="px-4 pb-6 sm:px-6">

                            {/* Divider */}
                            <div
                              aria-hidden="true"
                              className="mb-4 h-px bg-linear-to-r from-primary/50 via-white/10 to-transparent"
                            />

                            {/* Answer Text */}
                            <p className="text-sm leading-[1.85] text-white/65">
                              {faq.answer}
                            </p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.article>
              );
            })}
          </motion.div>
        </div>
      </Container>

    </section>
  );
}
