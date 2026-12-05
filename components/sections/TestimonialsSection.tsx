
"use client";

import dynamic from "next/dynamic";
import { motion, useReducedMotion } from "framer-motion";

import { TestimonialData } from "@/types/template.type";
import CircuitBackground from "../common/CircuitBackground";
import Container from "../common/Container";
import SectionHeader from "../common/SectionHeader";

const EASE = [0.22, 1, 0.36, 1] as const;
const TestimonialCarousel = dynamic(() => import("./TestimonialCarousel"), {
  ssr: false,
  loading: () => <div aria-hidden="true" className="min-h-[484px]" />,
});

export default function TestimonialsSection() {
  const { subtitle, title1, title2, description } = TestimonialData;

  const reduceMotion = useReducedMotion();

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-title"
      className="relative isolate overflow-hidden bg-surface py-16 text-ink lg:py-18"
    >
      <CircuitBackground />

      <Container>

        {/* Section Heading */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: reduceMotion ? 0 : 0.8,
            ease: EASE,
          }}
          className="mx-auto mb-5 max-w-[800px] sm:mb-10 text-center"
        >
          <p className="mb-4 text-xs font-semibold tracking-[0.22em] text-primary uppercase">
            {subtitle}
          </p>

          <SectionHeader
            id="testimonials-title"
            className="leading-tight"
          >
            {title1}{" "}
            <span className="text-primary">{title2}</span>
          </SectionHeader>

          <div className="mx-auto mt-4 h-0.5 w-20 bg-linear-to-r from-transparent via-primary to-transparent" />

          <p className="mx-auto mt-3 max-w-[600px] sm:mt-5 text-sm leading-relaxed text-muted sm:text-base">
            {description}
          </p>
        </motion.div>

        {/* Testimonial Slider */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{
            duration: reduceMotion ? 0 : 0.9,
            ease: EASE,
          }}
        >
          <TestimonialCarousel />
        </motion.div>
      </Container>

    </section>
  );
}
