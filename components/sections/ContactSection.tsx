
"use client";

import { useState, type FormEvent } from "react";
import { motion, useReducedMotion } from "framer-motion";

import {
  Phone,
  Mail,
  MapPin,
  ArrowRight,
  ShieldCheck,
  UserRound,
  MessageSquare,
  LoaderCircle,
} from "lucide-react";

import { ContactData } from "@/types/template.type";
import CircuitBackground from "../common/CircuitBackground";
import Container from "../common/Container";
import SectionHeader from "../common/SectionHeader";

const EASE = [0.22, 1, 0.36, 1] as const;

const initialForm = {
  fullName: "",
  email: "",
  contact: "",
  message: "",
};

const inputClass =
  "w-full rounded-lg border border-white/10 bg-[#080809] py-4 pl-12 pr-4 text-sm text-white outline-none placeholder:text-white/35 transition-all duration-300 focus:border-primary focus:shadow-[0_0_15px_#ff000015]";

const labelClass =
  "mb-2 block text-sm font-medium text-white/80";

const fieldIcons = { Mail, MessageSquare, Phone, UserRound };

export default function ContactSection() {
  const {
    subtitle,
    title1,
    title2,
    description,
    contactInfo,
    form,
  } = ContactData;

  const reduceMotion = useReducedMotion();

  const [formData, setFormData] = useState(initialForm);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [status, setStatus] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  const updateField = (
    name: keyof typeof initialForm,
    value: string
  ) => {
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setStatus(null);
  };

  const handleSubmit = async (
    event: FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    if (isSubmitting) return;

    setStatus(null);

    const payload = {
      fullName: formData.fullName.trim(),
      email: formData.email.trim(),
      contact: formData.contact.trim(),
      message: formData.message.trim(),
    };

    if (Object.values(payload).some((value) => !value)) {
      setStatus({
        type: "error",
        message: form.requiredFieldsMessage,
      });
      return;
    }

    if (!/^\+?[\d\s()-]{7,20}$/.test(payload.contact) ||
        payload.contact.replace(/\D/g, "").length < 7 ||
        payload.contact.replace(/\D/g, "").length > 15) {
      setStatus({
        type: "error",
        message: form.invalidContactMessage,
      });
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error(form.errorMessage);
      }

      setStatus({
        type: "success",
        message: form.successMessage,
      });

      setFormData(initialForm);
    } catch {
      setStatus({
        type: "error",
        message: form.errorMessage,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactItems = [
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
    {
      id: "address",
      icon: MapPin,
      title: contactInfo.addressTitle,
      value: contactInfo.address,
      href: null,
    },
  ];

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="relative isolate overflow-hidden bg-dark py-16 text-white lg:py-18"
    >
      <CircuitBackground />

      <Container className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">

        {/* Left Side Contact Information */}
        <motion.div
          initial={
            reduceMotion ? false : { opacity: 0, x: -35 }
          }
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{
            duration: reduceMotion ? 0 : 0.9,
            ease: EASE,
          }}
          className="min-w-0"
        >
          {/* Subtitle */}
          <div className="mb-5 flex items-center gap-3">
            <span className="h-0.5 w-9 shrink-0 bg-primary" />

            <p className="text-xs font-semibold tracking-[0.16em] text-primary uppercase">
              {subtitle}
            </p>
          </div>

          {/* Heading */}
          <SectionHeader
            id="contact-title"
            className="leading-[1.05]"
          >
            <span className="block">{title1}</span>

            <span className="mt-1 block bg-linear-to-b from-[#ff4040] to-[#b90000] bg-clip-text text-transparent">
              {title2}
            </span>
          </SectionHeader>

          <div className="my-6 h-px max-w-[400px] bg-linear-to-r from-primary to-transparent" />

          <p className="max-w-[500px] text-base leading-relaxed text-white/65">
            {description}
          </p>

          {/* Dynamic Contact Information */}
          <div className="mt-8 space-y-5">
            {contactItems.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.id}
                  className="group flex items-center gap-4"
                >
                  <div className="grid size-13 shrink-0 place-items-center rounded-lg border border-primary/35 bg-primary/10 transition-all duration-300 group-hover:border-primary group-hover:shadow-[0_0_20px_#ff000025]">
                    <Icon
                      size={22}
                      strokeWidth={1.6}
                      className="text-primary"
                      aria-hidden="true"
                    />
                  </div>

                  <div className="min-w-0">
                    <h3 className="font-heading text-lg font-bold">
                      {item.title}
                    </h3>

                    {item.href ? (
                      <a
                        href={item.href}
                        className="mt-1 block break-all text-sm text-white/60 transition-colors hover:text-primary"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p className="mt-1 text-sm whitespace-pre-line text-white/60">
                        {item.value}
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* Right Side Contact Form */}
        <motion.div
          initial={
            reduceMotion ? false : { opacity: 0, x: 35 }
          }
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{
            duration: reduceMotion ? 0 : 0.9,
            ease: EASE,
          }}
          className="relative isolate overflow-hidden rounded-xl border border-primary/40 bg-linear-to-br from-[#171719] via-[#101012] to-[#080809] p-6 shadow-[0_0_35px_#ff000010] sm:p-8 lg:p-10"
        >
          {/* Top Glowing Border */}
          <span
            aria-hidden="true"
            className="absolute inset-x-[10%] top-0 h-px bg-linear-to-r from-transparent via-[#ff3030] to-transparent shadow-[0_0_12px_#ff0000]"
          />

          {/* Form Background Glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 -z-10 size-64 rounded-full bg-primary/10 blur-[80px]"
          />

          {/* Form Heading */}
          <div className="mb-8">
            <div className="flex items-center justify-between gap-4">
              <h3 className="font-heading text-xl font-bold uppercase sm:text-2xl">
                {form.title}
              </h3>

              <ShieldCheck
                size={34}
                strokeWidth={1.5}
                className="shrink-0 text-primary"
                aria-hidden="true"
              />
            </div>

            <p className="mt-3 text-sm leading-relaxed text-white/60">
              {form.description}
            </p>

            <div className="mt-5 h-px bg-linear-to-r from-primary/60 to-transparent" />
          </div>

          {/* Complete Contact Form */}
          <form
            onSubmit={handleSubmit}
            className="space-y-5"
            aria-busy={isSubmitting}
          >
            <fieldset
              disabled={isSubmitting}
              className="grid min-w-0 gap-5 sm:grid-cols-2"
            >
              {form.fields.map((field) => {
                if (!Object.hasOwn(initialForm, field.name)) return null;

                const name = field.name as keyof typeof initialForm;
                const Icon = fieldIcons[field.icon as keyof typeof fieldIcons];
                const multiline = field.type === "textarea";
                const inputProps = {
                  id: `contact-${name}`,
                  name,
                  placeholder: field.placeholder,
                  value: formData[name],
                  required: field.required,
                  maxLength: multiline ? 3000 : name === "contact" ? 20 : 254,
                };

                return (
                  <div
                    key={field.id}
                    className={multiline || name === "email" ? "sm:col-span-2" : "min-w-0"}
                  >
                    <label htmlFor={inputProps.id} className={labelClass}>
                      {field.label}
                      {field.required && (
                        <span aria-hidden="true" className="ml-1 text-primary">
                          {form.requiredIndicator}
                        </span>
                      )}
                    </label>

                    <div className="group relative">
                      {Icon && (
                        <Icon
                          size={18}
                          strokeWidth={1.6}
                          aria-hidden="true"
                          className={`pointer-events-none absolute left-4 text-white/40 transition-colors group-focus-within:text-primary ${
                            multiline ? "top-4" : "top-1/2 -translate-y-1/2"
                          }`}
                        />
                      )}
                      {multiline ? (
                        <textarea
                          {...inputProps}
                          rows={field.rows}
                          onChange={(event) => updateField(name, event.target.value)}
                          className={`${inputClass} min-h-[120px] resize-y`}
                        />
                      ) : (
                        <input
                          {...inputProps}
                          type={field.type}
                          autoComplete={field.autoComplete}
                          onChange={(event) => updateField(name, event.target.value)}
                          className={inputClass}
                        />
                      )}
                    </div>
                  </div>
                );
              })}
            </fieldset>

            {/* Submit Button */}
            <motion.button
              type="submit"
              disabled={isSubmitting}
              whileHover={
                reduceMotion || isSubmitting
                  ? undefined
                  : { y: -2 }
              }
              whileTap={
                reduceMotion || isSubmitting
                  ? undefined
                  : { scale: 0.98 }
              }
              className="group relative flex min-h-13 w-full cursor-pointer items-center justify-center gap-3 overflow-hidden rounded-lg border border-primary/50 bg-linear-to-r from-[#e50914] to-[#990000] px-6 py-4 text-sm font-semibold text-white shadow-[0_5px_20px_#ff000020] transition-shadow duration-300 hover:shadow-[0_5px_30px_#ff000040] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-60"
            >
              {/* Button Shine */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 -left-full w-1/2 skew-x-[-25deg] bg-linear-to-r from-transparent via-white/20 to-transparent motion-safe:transition-all motion-safe:duration-700 motion-safe:group-hover:left-[150%]"
              />

              {isSubmitting ? (
                <>
                  <LoaderCircle
                    size={18}
                    className="motion-safe:animate-spin"
                  />
                  {form.loadingText}
                </>
              ) : (
                <>
                  {form.buttonText}

                  <ArrowRight
                    size={18}
                    className="motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:translate-x-1"
                  />
                </>
              )}
            </motion.button>

            {/* Success / Error Message */}
            {status && (
              <p
                role="status"
                className={`rounded-md border p-3 text-center text-sm ${
                  status.type === "success"
                    ? "border-green-500/30 bg-green-500/10 text-green-400"
                    : "border-red-500/30 bg-red-500/10 text-red-400"
                }`}
              >
                {status.message}
              </p>
            )}

            <p className="text-center text-xs text-white/45">
              {form.privacyText}
            </p>
          </form>
        </motion.div>
      </Container>
    </section>
  );
}
