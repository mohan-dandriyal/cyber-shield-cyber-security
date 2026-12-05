
"use client";


import {
    motion,
    useReducedMotion,
    type Variants,
} from "framer-motion";

import {
    ArrowUp,
    ArrowUpRight,
    ChevronRight,
    Phone,
    Mail,
    MapPin,
    ShieldCheck,
} from "lucide-react";

import {
    FaFacebookF,
    FaInstagram,
    FaLinkedinIn,
    FaYoutube,
} from "react-icons/fa";

import type { IconType } from "react-icons";

import { FooterData, GlobalUIData } from "@/types/template.type";
import BrandLogo from "./BrandLogo";
import Container from "../common/Container";

const EASE = [0.22, 1, 0.36, 1] as const;

/* Social Media Icons */
const socialIcons: Record<string, IconType> = {
    FaFacebookF,
    FaInstagram,
    FaLinkedinIn,
    FaYoutube,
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

const itemVariants: Variants = {
    hidden: {
        opacity: 0,
        y: 30,
    },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.8,
            ease: EASE,
        },
    },
};

/* Background Circuit Paths */
const circuitPaths = [
    "M0 40 H150 L210 100 H360 L420 160 H550",
    "M0 100 H100 L170 170 H280 L340 230 H480",
    "M0 260 H120 L180 200 H300 L360 140",
    "M0 360 H180 L240 300 H400 L460 240",
    "M1366 40 H1216 L1156 100 H1006 L946 160 H816",
    "M1366 100 H1266 L1196 170 H1086 L1026 230 H886",
    "M1366 260 H1246 L1186 200 H1066 L1006 140",
    "M1366 360 H1186 L1126 300 H966 L906 240",
];

const circuitNodes = [
    [210, 100],
    [170, 170],
    [180, 200],
    [240, 300],
    [1156, 100],
    [1196, 170],
    [1186, 200],
    [1126, 300],
];

/* Deterministic Particle Positions */
const particles = Array.from(
    { length: 24 },
    (_, index) => ({
        id: index,
        left: `${(index * 37 + 13) % 100}%`,
        top: `${(index * 23 + 7) % 100}%`,
        size: index % 3 === 0 ? 3 : 2,
        duration: 4 + (index % 5),
        delay: (index % 8) * 0.5,
    })
);

const headingClass =
    "font-heading text-xl font-bold uppercase text-ink";

const headingLineClass =
    "mt-3 mb-6 h-0.5 w-12 bg-linear-to-r from-primary to-transparent";

export default function aFooter() {
    const {
        logoImage,
        logoAlt,
        brandTitle,
        tagline,
        labels,
        copyrightText,
        copyrightLink,
        description,
        socialLinks,
        quickLinks,
        contactInfo,
    } = FooterData;

    const reduceMotion = useReducedMotion();

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: reduceMotion ? "instant" : "smooth",
        });
    };

    const contactItems = [
        {
            id: "address",
            icon: MapPin,
            title: contactInfo.addressTitle,
            value: contactInfo.address,
            href: null,
        },
        {
            id: "phone",
            icon: Phone,
            title: contactInfo.phoneTitle,
            value: contactInfo.phone,
            href: `tel:${contactInfo.phone.replace(/\s/g, "")}`,
        },
        {
            id: "email",
            icon: Mail,
            title: contactInfo.emailTitle,
            value: contactInfo.email,
            href: `mailto:${contactInfo.email}`,
        },
    ];

    return (
        <footer className="relative isolate overflow-hidden border-t border-primary/30 bg-surface text-ink">

            {/* =========================================
          ANIMATED CYBERSECURITY BACKGROUND
      ========================================== */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
            >
                {/* Base Background */}
                <div className="absolute inset-0 bg-surface" />

                {/* Digital Grid Background */}
                <div
                    className="absolute inset-0 opacity-[0.055]"
                    style={{
                        backgroundImage: `
              linear-gradient(#ff3030 1px, transparent 1px),
              linear-gradient(90deg, #ff3030 1px, transparent 1px)
            `,
                        backgroundSize: "45px 45px",
                        maskImage:
                            "linear-gradient(to top, black, transparent)",
                    }}
                />

                {/* Left Animated Red Glow */}
                <motion.div
                    animate={
                        reduceMotion
                            ? undefined
                            : {
                                x: [0, 80, 0],
                                y: [0, -40, 0],
                                scale: [1, 1.25, 1],
                                opacity: [0.15, 0.35, 0.15],
                            }
                    }
                    transition={{
                        duration: 12,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                    className="absolute -bottom-40 -left-40 size-[500px] rounded-full bg-[#b90000] opacity-15 blur-[150px]"
                />

                {/* Right Animated Red Glow */}
                <motion.div
                    animate={
                        reduceMotion
                            ? undefined
                            : {
                                x: [0, -80, 0],
                                y: [0, 40, 0],
                                scale: [1, 1.2, 1],
                                opacity: [0.1, 0.25, 0.1],
                            }
                    }
                    transition={{
                        duration: 15,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                    className="absolute -top-40 -right-40 size-[500px] rounded-full bg-[#e50914] opacity-10 blur-[160px]"
                />

                {/* Center Ambient Glow */}
                <motion.div
                    animate={
                        reduceMotion
                            ? undefined
                            : {
                                opacity: [0.08, 0.18, 0.08],
                                scale: [1, 1.15, 1],
                            }
                    }
                    transition={{
                        duration: 8,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                    className="absolute -bottom-52 left-1/2 h-[400px] w-[700px] -translate-x-1/2 rounded-full bg-primary opacity-10 blur-[140px]"
                />

                {/* Animated Digital Circuit Board */}
                <svg
                    viewBox="0 0 1366 400"
                    preserveAspectRatio="xMidYMid slice"
                    className="absolute inset-0 size-full opacity-40"
                >
                    {circuitPaths.map((path, index) => (
                        <g key={index}>
                            {/* Static Circuit Path */}
                            <path
                                d={path}
                                fill="none"
                                stroke="#850000"
                                strokeWidth="0.8"
                                opacity="0.6"
                            />

                            {/* Moving Neon Signal */}
                            <motion.path
                                d={path}
                                fill="none"
                                stroke="#ff3030"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                                strokeDasharray="12 160"
                                initial={{ strokeDashoffset: 0 }}
                                animate={
                                    reduceMotion
                                        ? undefined
                                        : {
                                            strokeDashoffset: [0, -344],
                                        }
                                }
                                transition={{
                                    duration: 5 + (index % 3),
                                    repeat: Infinity,
                                    ease: "linear",
                                    delay: index * 0.3,
                                }}
                            />
                        </g>
                    ))}

                    {/* Glowing Circuit Nodes */}
                    {circuitNodes.map(([cx, cy], index) => (
                        <g key={index}>
                            <circle
                                cx={cx}
                                cy={cy}
                                r="5"
                                fill="none"
                                stroke="#b90000"
                                strokeWidth="0.8"
                            />

                            <motion.circle
                                cx={cx}
                                cy={cy}
                                r="2.5"
                                fill="#ff3030"
                                animate={
                                    reduceMotion
                                        ? undefined
                                        : {
                                            opacity: [0.2, 1, 0.2],
                                        }
                                }
                                transition={{
                                    duration: 3,
                                    repeat: Infinity,
                                    delay: index * 0.4,
                                    ease: "easeInOut",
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
                                    opacity: [0.1, 0.7, 0.1],
                                    scale: [1, 1.4, 1],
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

                {/* Rotating Technology Rings */}
                <div className="absolute -bottom-[350px] left-1/2 size-[650px] -translate-x-1/2">

                    {/* Outer Ring */}
                    <motion.div
                        animate={
                            reduceMotion
                                ? undefined
                                : { rotate: 360 }
                        }
                        transition={{
                            duration: 65,
                            repeat: Infinity,
                            ease: "linear",
                        }}
                        className="absolute inset-0 rounded-full border border-dashed border-primary/20"
                    >
                        <span className="absolute top-0 left-1/2 size-2 rounded-full bg-primary shadow-[0_0_15px_#ff0000]" />

                        <span className="absolute top-1/2 right-0 size-2 rounded-full bg-primary shadow-[0_0_15px_#ff0000]" />

                        <span className="absolute bottom-0 left-1/2 size-2 rounded-full bg-primary shadow-[0_0_15px_#ff0000]" />
                    </motion.div>

                    {/* Middle Ring */}
                    <motion.div
                        animate={
                            reduceMotion
                                ? undefined
                                : { rotate: -360 }
                        }
                        transition={{
                            duration: 45,
                            repeat: Infinity,
                            ease: "linear",
                        }}
                        className="absolute inset-8 rounded-full border border-primary/10 border-t-primary/50 border-b-primary/50"
                    />

                    {/* Inner Ring */}
                    <motion.div
                        animate={
                            reduceMotion
                                ? undefined
                                : { rotate: 360 }
                        }
                        transition={{
                            duration: 30,
                            repeat: Infinity,
                            ease: "linear",
                        }}
                        className="absolute inset-16 rounded-full border border-dashed border-primary/15"
                    />
                </div>

                {/* Vertical Security Scanner */}
                {!reduceMotion && (
                    <motion.div
                        initial={{
                            top: "-15%",
                            opacity: 0,
                        }}
                        animate={{
                            top: ["-15%", "115%"],
                            opacity: [0, 0.45, 0.45, 0],
                        }}
                        transition={{
                            duration: 9,
                            repeat: Infinity,
                            repeatDelay: 2,
                            ease: "linear",
                        }}
                        className="absolute inset-x-0 h-px bg-linear-to-r from-transparent via-[#ff3030] to-transparent shadow-[0_0_30px_5px_#ff000020]"
                    />
                )}

                {/* Overlay For Content Readability */}
                <div className="absolute inset-0 bg-linear-to-b from-surface/70 via-surface/40 to-transparent" />

                {/* Top Animated Neon Border */}
                <div className="absolute inset-x-0 top-0 h-px overflow-hidden bg-primary/25">
                    {!reduceMotion && (
                        <motion.div
                            animate={{
                                x: ["-100%", "400%"],
                            }}
                            transition={{
                                duration: 6,
                                repeat: Infinity,
                                ease: "linear",
                            }}
                            className="h-full w-1/3 bg-linear-to-r from-transparent via-[#ff3030] to-transparent"
                        />
                    )}
                </div>
            </div>

            {/* =========================================
          MAIN FOOTER CONTENT
      ========================================== */}
            <Container className="relative">
                <motion.div
                    variants={containerVariants}
                    initial={reduceMotion ? false : "hidden"}
                    whileInView="visible"
                    viewport={{
                        once: true,
                        amount: 0.1,
                    }}
                    className="grid gap-10 pt-14 pt-10 sm:grid-cols-2 lg:grid-cols-[1.3fr_0.8fr_0.9fr_1.1fr] lg:gap-10 lg:pt-20 pb-12"
                >

                    {/* =====================================
              COLUMN 1: BRAND
          ====================================== */}
                    <motion.div
                        variants={itemVariants}
                        className="min-w-0"
                    >
                        <a
                            href={GlobalUIData.homeUrl}
                            aria-label={labels.home.replace("{brand}", () => brandTitle)}
                            className="group relative inline-block"
                        >
                            <BrandLogo src={logoImage} alt={logoAlt} />
                        </a>

                        <p className="max-w-[320px] text-sm leading-[1.9] text-muted">
                            {description}
                        </p>

                        {/* Brand Security Badge */}
                        <div className="mt-6 inline-flex items-center gap-2 rounded-md border border-primary/20 bg-primary/5 px-3 py-2">
                            <motion.span
                                animate={
                                    reduceMotion
                                        ? undefined
                                        : {
                                            opacity: [0.4, 1, 0.4],
                                        }
                                }
                                transition={{
                                    duration: 2.5,
                                    repeat: Infinity,
                                    ease: "easeInOut",
                                }}
                                className="size-2 rounded-full bg-primary shadow-[0_0_10px_#ff0000]"
                            />

                            <span className="text-xs font-medium tracking-wide text-muted">
                                {tagline}
                            </span>
                        </div>
                    </motion.div>

                    {/* =====================================
              COLUMN 2: QUICK LINKS
          ====================================== */}
                    <motion.div variants={itemVariants}>
                        <h3 className={headingClass}>
                            {labels.quickLinks}
                        </h3>

                        <div
                            aria-hidden="true"
                            className={headingLineClass}
                        />

                        <nav aria-label={labels.navigation}>
                            <ul className="space-y-3.5">
                                {quickLinks.map((link) => (
                                    <li key={link.id}>
                                        <motion.a
                                            href={link.url}
                                            whileHover={
                                                reduceMotion
                                                    ? undefined
                                                    : { x: 5 }
                                            }
                                            transition={{
                                                duration: 0.25,
                                            }}
                                            className="group flex items-center gap-2 text-sm leading-relaxed text-muted transition-colors duration-300 hover:text-primary"
                                        >
                                            <ChevronRight
                                                size={15}
                                                strokeWidth={2}
                                                aria-hidden="true"
                                                className="shrink-0 text-primary"
                                            />

                                            <span>{link.label}</span>
                                        </motion.a>
                                    </li>
                                ))}
                            </ul>
                        </nav>
                    </motion.div>

                    {/* =====================================
              COLUMN 3: SOCIAL MEDIA
          ====================================== */}
                    <motion.div variants={itemVariants}>
                        <h3 className={headingClass}>
                            {labels.socialMedia}
                        </h3>

                        <div
                            aria-hidden="true"
                            className={headingLineClass}
                        />

                        <ul className="space-y-3">
                            {socialLinks.map((social) => {
                                const Icon = socialIcons[social.icon];

                                if (!Icon) return null;

                                return (
                                    <li key={social.id}>
                                        <motion.a
                                            href={social.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            whileHover={
                                                reduceMotion
                                                    ? undefined
                                                    : { x: 5 }
                                            }
                                            whileTap={
                                                reduceMotion
                                                    ? undefined
                                                    : { scale: 0.97 }
                                            }
                                            className="group flex w-fit items-center gap-3 text-sm text-muted transition-colors duration-300 hover:text-ink"
                                        >
                                            {/* Social Icon */}
                                            <span className="relative grid size-10 shrink-0 place-items-center overflow-hidden rounded-md border border-primary/30 bg-primary/10 text-primary transition-all duration-300 group-hover:border-primary group-hover:bg-primary group-hover:text-white group-hover:shadow-[0_0_18px_#ff000040]">

                                                {/* Icon Shine Animation */}
                                                <span
                                                    aria-hidden="true"
                                                    className="pointer-events-none absolute inset-y-0 -left-full w-1/2 skew-x-[-25deg] bg-white/20 motion-safe:transition-all motion-safe:duration-500 motion-safe:group-hover:left-[150%]"
                                                />

                                                <Icon size={15} />
                                            </span>

                                            {/* Social Platform Name */}
                                            <span>
                                                {social.label}
                                            </span>

                                            <ArrowUpRight
                                                size={13}
                                                aria-hidden="true"
                                                className="text-primary opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
                                            />
                                        </motion.a>
                                    </li>
                                );
                            })}
                        </ul>
                    </motion.div>

                    {/* =====================================
              COLUMN 4: CONTACT US
          ====================================== */}
                    <motion.div
                        variants={itemVariants}
                        className="min-w-0"
                    >
                        <h3 className={headingClass}>
                            {labels.contact}
                        </h3>

                        <div
                            aria-hidden="true"
                            className={headingLineClass}
                        />

                        <address className="space-y-5 not-italic">
                            {contactItems.map((item) => {
                                const Icon = item.icon;

                                return (
                                    <div
                                        key={item.id}
                                        className="group flex items-start gap-3"
                                    >
                                        {/* Contact Icon */}
                                        <div className="grid size-11 shrink-0 place-items-center rounded-md border border-primary/25 bg-primary/10 transition-all duration-300 group-hover:border-primary group-hover:bg-primary/20 group-hover:shadow-[0_0_18px_#ff000025]">
                                            <Icon
                                                size={19}
                                                strokeWidth={1.6}
                                                className="text-primary"
                                                aria-hidden="true"
                                            />
                                        </div>

                                        {/* Contact Information */}
                                        <div className="min-w-0">
                                            <h4 className="mb-1 text-sm font-semibold text-ink">
                                                {item.title}
                                            </h4>

                                            {item.href ? (
                                                <a
                                                    href={item.href}
                                                    className="block break-all text-sm leading-relaxed text-muted transition-colors duration-300 hover:text-primary"
                                                >
                                                    {item.value}
                                                </a>
                                            ) : (
                                                <p className="text-sm leading-relaxed whitespace-pre-line text-muted">
                                                    {item.value}
                                                </p>
                                            )}
                                        </div>
                                    </div>
                                );
                            })}
                        </address>
                    </motion.div>
                </motion.div>

                {/* =========================================
            ANIMATED CYBERSECURITY DIVIDER
        ========================================== */}
                <div
                    aria-hidden="true"
                    className="relative flex items-center justify-center gap-4 pb-8 sm:gap-6"
                >
                    {/* Left Circuit Lines */}
                    <svg
                        viewBox="0 0 500 45"
                        preserveAspectRatio="none"
                        className="h-10 min-w-0 flex-1"
                    >
                        {[0, 1, 2, 3].map((item) => {
                            const path = `M0 ${5 + item * 10}
                H${140 + item * 35}
                L${165 + item * 35} 22
                H500`;

                            return (
                                <g key={item}>
                                    <path
                                        d={path}
                                        fill="none"
                                        stroke="#850000"
                                        strokeWidth="0.8"
                                        opacity="0.4"
                                    />

                                    <motion.path
                                        d={path}
                                        fill="none"
                                        stroke="#ff3030"
                                        strokeWidth="1"
                                        strokeDasharray="15 100"
                                        animate={
                                            reduceMotion
                                                ? undefined
                                                : {
                                                    strokeDashoffset: [0, -230],
                                                }
                                        }
                                        transition={{
                                            duration: 4,
                                            delay: item * 0.4,
                                            repeat: Infinity,
                                            ease: "linear",
                                        }}
                                    />
                                </g>
                            );
                        })}
                    </svg>

                    {/* Center Animated Shield */}
                    <motion.div
                        animate={
                            reduceMotion
                                ? undefined
                                : {
                                    y: [0, -5, 0],
                                    boxShadow: [
                                        "0 0 10px #ff000015",
                                        "0 0 30px #ff000045",
                                        "0 0 10px #ff000015",
                                    ],
                                }
                        }
                        transition={{
                            duration: 4,
                            repeat: Infinity,
                            ease: "easeInOut",
                        }}
                        className="relative grid size-14 shrink-0 place-items-center rounded-xl border border-primary/40 bg-tint"
                    >
                        <motion.span
                            animate={
                                reduceMotion
                                    ? undefined
                                    : { rotate: 360 }
                            }
                            transition={{
                                duration: 20,
                                repeat: Infinity,
                                ease: "linear",
                            }}
                            className="absolute -inset-1.5 rounded-xl border border-dashed border-primary/25"
                        />

                        <ShieldCheck
                            size={28}
                            strokeWidth={1.5}
                            className="text-primary"
                        />
                    </motion.div>

                    {/* Right Circuit Lines */}
                    <svg
                        viewBox="0 0 500 45"
                        preserveAspectRatio="none"
                        className="h-10 min-w-0 flex-1 rotate-180"
                    >
                        {[0, 1, 2, 3].map((item) => {
                            const path = `M0 ${5 + item * 10}
                H${140 + item * 35}
                L${165 + item * 35} 22
                H500`;

                            return (
                                <g key={item}>
                                    <path
                                        d={path}
                                        fill="none"
                                        stroke="#850000"
                                        strokeWidth="0.8"
                                        opacity="0.4"
                                    />

                                    <motion.path
                                        d={path}
                                        fill="none"
                                        stroke="#ff3030"
                                        strokeWidth="1"
                                        strokeDasharray="15 100"
                                        animate={
                                            reduceMotion
                                                ? undefined
                                                : {
                                                    strokeDashoffset: [0, -230],
                                                }
                                        }
                                        transition={{
                                            duration: 4,
                                            delay: item * 0.4,
                                            repeat: Infinity,
                                            ease: "linear",
                                        }}
                                    />
                                </g>
                            );
                        })}
                    </svg>
                </div>
            </Container>

            {/* =========================================
          BOTTOM COPYRIGHT SECTION
      ========================================== */}
            <div className="relative border-t border-primary/20 bg-panel">
                <Container className="flex flex-col items-center justify-between gap-4 py-5 sm:flex-row">

                    {/* Copyright Text */}
                    <p className="text-center text-xs leading-relaxed text-muted sm:text-left sm:text-sm">
                        {copyrightText}{" "}
                        <a className="underline underline-offset-2 hover:text-primary" href={copyrightLink.href}>
                            {copyrightLink.label}
                        </a>
                    </p>

                    {/* Back To Top Button */}
                    <motion.button
                        type="button"
                        aria-label={labels.backToTop}
                        onClick={scrollToTop}
                        whileHover={
                            reduceMotion
                                ? undefined
                                : { y: -4 }
                        }
                        whileTap={
                            reduceMotion
                                ? undefined
                                : { scale: 0.94 }
                        }
                        className="group relative grid size-11 shrink-0 cursor-pointer place-items-center overflow-hidden rounded-md border border-primary/60 bg-linear-to-br from-[#e50914] to-[#850000] text-white shadow-[0_0_15px_#ff000020] transition-shadow duration-300 hover:shadow-[0_0_25px_#ff000050] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
                    >
                        {/* Button Shine */}
                        <span
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-y-0 -left-full w-1/2 skew-x-[-25deg] bg-white/20 motion-safe:transition-all motion-safe:duration-700 motion-safe:group-hover:left-[150%]"
                        />

                        <ArrowUp
                            size={20}
                            className="motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:-translate-y-1"
                        />
                    </motion.button>
                </Container>
            </div>
        </footer>
    );
}
