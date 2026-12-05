"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Send,
  CheckCircle2,
  AlertCircle,
  Loader2,
  ArrowUpRight,
} from "lucide-react";
import { supabase } from "@/lib/supabase";
import { SOCIAL_LINKS } from "@/lib/constants";
import { SocialIcon } from "./SocialIcon";
import { MaskedLine, RevealOnScroll } from "./ScrollReveal";

interface FormState {
  name: string;
  email: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export function ContactSection() {
  const [formState, setFormState] = useState<FormState>({
    name: "",
    email: "",
    message: "",
  });
  const [touched, setTouched] = useState<Record<keyof FormState, boolean>>({
    name: false,
    email: false,
    message: false,
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const validate = (values: FormState): FormErrors => {
    const errors: FormErrors = {};
    if (!values.name.trim()) {
      errors.name = "Please enter your name.";
    }
    if (!values.email.trim()) {
      errors.email = "Please enter your email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      errors.email = "Enter a valid email address (e.g. you@example.com).";
    }
    if (!values.message.trim()) {
      errors.message = "Please enter a short message.";
    }
    return errors;
  };

  const errors = validate(formState);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setTouched({ name: true, email: true, message: true });
    setSubmitError(null);

    if (Object.keys(errors).length > 0) return;

    setSubmitting(true);
    try {
      const { error } = await supabase.from("contacts").insert([
        {
          name: formState.name.trim(),
          email: formState.email.trim(),
          message: formState.message.trim(),
        },
      ]);

      if (error) throw error;

      setSubmitted(true);
      setFormState({ name: "", email: "", message: "" });
      setTouched({ name: false, email: false, message: false });
    } catch (err) {
      console.error("Failed to send message:", err);
      setSubmitError(
        "Something went wrong while sending your message. Please try again or reach out on LinkedIn.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="scroll-mt-20 border-t border-white/[0.07] py-20 pb-24 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
          {/* Left: Monumental Editorial Closing */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-500">
                05 / Contact
              </p>
              <MaskedLine>
                <h2 className="text-4xl font-medium leading-[1.06] tracking-tight text-[#f4f4f0] sm:text-5xl">
                  Let&apos;s build something{" "}
                  <span className="font-serif italic font-normal text-zinc-300">
                    remarkable.
                  </span>
                </h2>
              </MaskedLine>
              <RevealOnScroll delay={0.1}>
                <p className="text-sm leading-relaxed text-zinc-400">
                  Whether it&apos;s an internship, a project collaboration,
                  competitive programming, or a conversation about tech and
                  content — feel free to reach out.
                </p>
              </RevealOnScroll>
            </div>

            <div className="grid grid-cols-2 gap-2.5 pt-2">
              {SOCIAL_LINKS.map((soc) => (
                <a
                  key={soc.id}
                  href={soc.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-2 rounded-xl border border-white/[0.08] bg-[#101216]/80 px-3.5 py-3 text-xs transition-colors hover:border-white/[0.2] hover:bg-white/[0.04]"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <SocialIcon
                      id={soc.id}
                      size={14}
                      className="text-zinc-500 transition-colors group-hover:text-zinc-100 shrink-0"
                    />
                    <span className="truncate font-medium text-zinc-200 group-hover:text-white">
                      {soc.name}
                    </span>
                  </div>
                  <ArrowUpRight
                    className="h-3.5 w-3.5 text-zinc-600 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-zinc-200 shrink-0"
                    aria-hidden="true"
                  />
                </a>
              ))}
            </div>
          </div>

          {/* Right: Clean Studio Composer */}
          <div className="lg:col-span-7">
            <div className="relative overflow-hidden rounded-2xl border border-white/[0.09] bg-[#101216]/90 p-6 sm:p-8">
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-name"
                      className="block font-mono text-xs text-zinc-400"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      required
                      value={formState.name}
                      onChange={(e) =>
                        setFormState({ ...formState, name: e.target.value })
                      }
                      onBlur={() => setTouched((t) => ({ ...t, name: true }))}
                      aria-invalid={touched.name && !!errors.name}
                      aria-describedby={
                        touched.name && errors.name
                          ? "contact-name-error"
                          : undefined
                      }
                      placeholder="Your name"
                      className="field-input h-11 w-full rounded-xl border border-white/[0.09] bg-[#07080a] px-4 text-sm text-zinc-100 placeholder:text-zinc-600 transition-colors focus:border-white/30 focus:outline-none"
                    />
                    {touched.name && errors.name && (
                      <p
                        id="contact-name-error"
                        className="text-xs text-red-400"
                      >
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-email"
                      className="block font-mono text-xs text-zinc-400"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      value={formState.email}
                      onChange={(e) =>
                        setFormState({ ...formState, email: e.target.value })
                      }
                      onBlur={() => setTouched((t) => ({ ...t, email: true }))}
                      aria-invalid={touched.email && !!errors.email}
                      aria-describedby={
                        touched.email && errors.email
                          ? "contact-email-error"
                          : undefined
                      }
                      placeholder="you@example.com"
                      className="field-input h-11 w-full rounded-xl border border-white/[0.09] bg-[#07080a] px-4 text-sm text-zinc-100 placeholder:text-zinc-600 transition-colors focus:border-white/30 focus:outline-none"
                    />
                    {touched.email && errors.email && (
                      <p
                        id="contact-email-error"
                        className="text-xs text-red-400"
                      >
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-message"
                    className="block font-mono text-xs text-zinc-400"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    required
                    value={formState.message}
                    onChange={(e) =>
                      setFormState({ ...formState, message: e.target.value })
                    }
                    onBlur={() => setTouched((t) => ({ ...t, message: true }))}
                    aria-invalid={touched.message && !!errors.message}
                    aria-describedby={
                      touched.message && errors.message
                        ? "contact-message-error"
                        : undefined
                    }
                    placeholder="Tell me about your idea, opportunity, or just say hello..."
                    className="field-input w-full resize-none rounded-xl border border-white/[0.09] bg-[#07080a] p-4 text-sm text-zinc-100 placeholder:text-zinc-600 transition-colors focus:border-white/30 focus:outline-none"
                  />
                  {touched.message && errors.message && (
                    <p
                      id="contact-message-error"
                      className="text-xs text-red-400"
                    >
                      {errors.message}
                    </p>
                  )}
                </div>

                {submitError && (
                  <div
                    role="alert"
                    className="flex items-start gap-2 rounded-xl border border-red-500/20 bg-red-500/10 p-3.5 text-xs text-red-300"
                  >
                    <AlertCircle
                      className="mt-0.5 h-4 w-4 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{submitError}</span>
                  </div>
                )}

                <div className="flex justify-end pt-1">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-[#f4f4f0] px-8 text-sm font-medium text-[#07080a] transition-transform duration-200 hover:scale-[1.01] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer sm:w-auto"
                  >
                    {submitting ? (
                      <>
                        <Loader2
                          className="h-4 w-4 animate-spin"
                          aria-hidden="true"
                        />
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <Send className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Send Message</span>
                      </>
                    )}
                  </button>
                </div>
              </form>

              <AnimatePresence>
                {submitted && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 flex flex-col items-center justify-center bg-[#101216]/96 p-6 text-center backdrop-blur-md"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-full border border-emerald-500/25 bg-emerald-500/10 text-emerald-400">
                      <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="mt-4 font-serif italic text-2xl text-[#f4f4f0]">
                      Message received.
                    </h3>
                    <p className="mt-1.5 max-w-xs text-sm text-zinc-400">
                      Thanks for writing in — I&apos;ll reply soon.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="mt-6 rounded-full border border-white/[0.14] bg-white/[0.04] px-5 py-2 font-mono text-xs text-zinc-200 transition-colors hover:bg-white/[0.08] cursor-pointer"
                    >
                      Send another
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
