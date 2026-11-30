"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

const paths = [
  "M0 90 H110 L165 145 H310",
  "M0 245 H75 L145 315 H260",
  "M0 565 H140 L205 500 H370",
  "M1200 120 H1090 L1035 175 H890",
  "M1200 365 H1125 L1055 295 H940",
  "M1200 590 H1060 L995 525 H830",
];

const particles = Array.from({ length: 12 }, (_, index) => ({
  left: `${(index * 37 + 13) % 100}%`,
  top: `${(index * 23 + 7) % 100}%`,
}));

export default function CircuitBackground() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref);
  const reduceMotion = useReducedMotion();
  const animate = inView && !reduceMotion;

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
    >
      <div className="absolute inset-0 [background-image:linear-gradient(#ff30300d_1px,transparent_1px),linear-gradient(90deg,#ff30300d_1px,transparent_1px)] [background-size:45px_45px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_85%)]" />
      <motion.div
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_45%_45%,#a5000038,transparent_65%)]"
        animate={animate ? { opacity: [0.55, 1, 0.55] } : { opacity: 0.55 }}
        transition={animate ? { duration: 9, repeat: Infinity } : { duration: 0 }}
      />
      <svg
        viewBox="0 0 1200 650"
        preserveAspectRatio="none"
        className="absolute inset-0 size-full"
        fill="none"
      >
        {paths.map((path, index) => (
          <g key={path}>
            <path d={path} stroke="#e50914" strokeOpacity=".17" vectorEffect="non-scaling-stroke" />
            {animate && (
              <motion.path
                d={path}
                stroke="#ff3030"
                strokeOpacity=".48"
                strokeLinecap="round"
                strokeDasharray="12 120"
                vectorEffect="non-scaling-stroke"
                animate={{ strokeDashoffset: [0, -264] }}
                transition={{ duration: 7 + (index % 3), delay: index * 0.4, repeat: Infinity, ease: "linear" }}
              />
            )}
          </g>
        ))}
      </svg>
      {particles.map((position, index) => (
        <motion.span
          key={position.left}
          className="absolute size-0.5 rounded-full bg-[#ff3030] shadow-[0_0_8px_#e50914]"
          style={position}
          animate={animate ? { y: [0, -20, 0], opacity: [0.15, 0.65, 0.15] } : { y: 0, opacity: 0.15 }}
          transition={animate ? { duration: 5 + (index % 4), delay: (index % 6) * 0.5, repeat: Infinity } : { duration: 0 }}
        />
      ))}
    </div>
  );
}
