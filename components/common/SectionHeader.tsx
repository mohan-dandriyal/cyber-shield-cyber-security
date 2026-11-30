"use client";

import type { ReactNode } from "react";
import { motion, type Variants } from "framer-motion";

type SectionHeaderProps = {
  id: string;
  as?: "h1" | "h2";
  className?: string;
  variants?: Variants;
  children: ReactNode;
};

export default function SectionHeader({
  id,
  as = "h2",
  className = "",
  variants,
  children,
}: SectionHeaderProps) {
  const Heading = variants ? motion[as] : as;

  return (
    <Heading
      id={id}
      className={`font-heading font-bold uppercase ${as === "h1" ? "text-[clamp(2rem,4.5vw,2.875rem)]" : "text-[clamp(1.625rem,3vw,2.125rem)]"} ${className}`}
      {...(variants ? { variants } : {})}
    >
      {children}
    </Heading>
  );
}
