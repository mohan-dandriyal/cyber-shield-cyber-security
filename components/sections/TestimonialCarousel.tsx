
"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, Quote, Star } from "lucide-react";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, A11y } from "swiper/modules";
import type { Swiper as SwiperInstance } from "swiper";

import "swiper/css";

import { TestimonialData } from "@/types/template.type";

const MAX_RATING = 5;
const navigationButtonClass =
  "grid size-11 place-items-center rounded-full border border-primary/50 bg-surface text-ink transition-colors hover:bg-primary hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary";

export default function TestimonialCarousel() {
  const { testimonials, previousLabel, nextLabel, ratingLabel, quoteFormat } =
    TestimonialData;
  const swiperRef = useRef<SwiperInstance | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const reduceMotion = useReducedMotion();

  return (
    <>
      <Swiper
        id="testimonial-carousel"
        modules={[Autoplay, A11y]}
        onSwiper={(swiper) => { swiperRef.current = swiper; }}
        onRealIndexChange={(swiper) => {
          setActiveIndex(swiper.realIndex);
        }}
        slidesPerView={1}
        centeredSlides
        loop={testimonials.length >= 4}
        rewind={testimonials.length < 4}
        speed={reduceMotion ? 0 : 1000}
        spaceBetween={20}
        grabCursor
        autoplay={
          reduceMotion
            ? false
            : {
                delay: 5000,
                disableOnInteraction: false,
                pauseOnMouseEnter: true,
              }
        }
        breakpoints={{
          768: {
            slidesPerView: 1.5,
            spaceBetween: 20,
          },
          1024: {
            slidesPerView: 2.5,
            spaceBetween: 28,
          },
          1280: {
            slidesPerView: 2.8,
            spaceBetween: 32,
          },
        }}
        className="premium-testimonial-slider !overflow-hidden !pt-4 !pb-10 sm:!pt-10"
      >
        {testimonials.map((client) => (
          <SwiperSlide
            key={client.id}
            className="!h-auto px-1 md:px-0"
          >
            {({ isActive }) => (
              <article
                className={`group relative isolate flex min-h-[340px] w-full flex-col overflow-hidden rounded-xl border p-6 motion-safe:transition-all motion-safe:duration-700 motion-safe:ease-in-out lg:p-8 ${
                  isActive
                    ? "scale-100 border-primary bg-tint opacity-100 shadow-[0_0_40px_#ff000018]"
                    : "scale-[0.92] border-line bg-surface opacity-80 hover:opacity-100"
                }`}
              >
                {/* Active Card Glow */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,#a5000033,transparent_65%)] transition-opacity duration-700 ${
                    isActive ? "opacity-100" : "opacity-0"
                  }`}
                />

                {/* Top Highlight */}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-[15%] top-0 h-0.5 bg-linear-to-r from-transparent via-[#ff3030] to-transparent transition-opacity duration-700 ${
                    isActive ? "opacity-100" : "opacity-0"
                  }`}
                />

                {/* Quote Icon */}
                <div className="mb-5">
                  <Quote
                    size={48}
                    strokeWidth={1.2}
                    className="fill-primary/15 text-primary"
                    aria-hidden="true"
                  />

                </div>

                {/* Rating */}
                <div
                  className="mb-5 flex gap-1.5"
                  aria-label={ratingLabel.replace("{rating}", String(client.rating)).replace("{max}", String(MAX_RATING))}
                >
                  {Array.from({ length: MAX_RATING }, (_, i) => (
                    <Star
                      key={i}
                      size={16}
                      aria-hidden="true"
                      className={
                        i < client.rating
                          ? "fill-[#ff3030] text-primary"
                          : "text-line"
                      }
                    />
                  ))}
                </div>

                {/* Review */}
                <blockquote className="mb-7 flex-1 text-base leading-[1.85] text-muted">
                  {quoteFormat.replace("{quote}", () => client.quote)}
                </blockquote>

                {/* Divider */}
                <div
                  aria-hidden="true"
                  className="mb-6 h-px bg-linear-to-r from-primary/50 via-white/10 to-transparent"
                />

                {/* Client Profile */}
                <div className="flex items-center gap-4">
                  <div className="relative size-14 shrink-0 overflow-hidden rounded-full border-2 border-primary/70">
                    <Image
                      src={client.avatar}
                      alt=""
                      fill
                      sizes="56px"
                      className="object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-110"
                    />
                  </div>

                  <div className="min-w-0">
                    <h3 className="font-heading text-xl font-bold text-ink">
                      {client.name}
                    </h3>

                    <p className="mt-1 text-xs font-medium text-primary sm:text-sm">
                      {client.location}
                    </p>
                  </div>
                </div>
              </article>
            )}
          </SwiperSlide>
        ))}
      </Swiper>

      <div className="mt-5 flex items-center justify-center gap-4">
        <button
          type="button"
          aria-label={previousLabel}
          aria-controls="testimonial-carousel"
          className={navigationButtonClass}
          onClick={() => swiperRef.current?.slidePrev()}
        >
          <ArrowLeft size={19} aria-hidden="true" />
        </button>
        <div aria-hidden="true" className="flex items-center gap-2">
          {testimonials.map((client, index) => (
            <span
              key={client.id}
              className={`block h-1.5 rounded-full motion-safe:transition-all motion-safe:duration-500 ${
                activeIndex === index
                  ? "w-7 bg-primary shadow-[0_0_10px_#ff000060]"
                  : "w-1.5 bg-line"
              }`}
            />
          ))}
        </div>
        <button
          type="button"
          aria-label={nextLabel}
          aria-controls="testimonial-carousel"
          className={navigationButtonClass}
          onClick={() => swiperRef.current?.slideNext()}
        >
          <ArrowRight size={19} aria-hidden="true" />
        </button>
      </div>
    </>
  );
}
