"use client";

/**
 * Interactive Contact Section (`components/ContactSection.tsx`)
 * Combines two contact paths:
 * 1. Left column: Topic & Timeline chip selectors that dynamically pre-fill a
 *    `mailto:` draft alongside a one-click Copy Email action bar.
 * 2. Right column: Direct message form that validates inputs, inserts records
 *    into Supabase (`contacts` table), and plays a flying paper-plane dispatch animation.
 */
import React, { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Send,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Copy,
  Check,
  Mail,
} from "lucide-react";
import { supabase } from "@/lib/supabase";
import { SITE_CONFIG } from "@/data/portfolio";
import { MaskedLine, RevealOnScroll } from "./ScrollReveal";
import { ScrambleText } from "./ScrambleText";
import { ActionBar } from "./ActionBar";
import { useSound } from "./SoundProvider";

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

const TOPICS = [
  { id: "internship", label: "Internship" },
  { id: "collab", label: "Project Collab" },
  { id: "cp", label: "CP / Algorithms" },
  { id: "talk", label: "Tech & Content" },
] as const;

const TIMELINES = [
  { id: "immediate", label: "Immediate" },
  { id: "month", label: "This Month" },
  { id: "next-term", label: "Upcoming Term" },
  { id: "exploring", label: "Just Exploring" },
] as const;

export function ContactSection() {
  const [selectedTopic, setSelectedTopic] = useState<string>(TOPICS[0].label);
  const [selectedTimeline, setSelectedTimeline] = useState<string>(
    TIMELINES[0].label,
  );
  const [copied, setCopied] = useState(false);
  const { playHover, playClick, playSuccess } = useSound();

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
  const [formKey, setFormKey] = useState(0);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const mailtoDraft = useMemo(() => {
    const subject = `[${selectedTopic}] — Inquiry (${selectedTimeline})`;
    const bodyLines = [
      "Hi Dhairya,",
      "",
      `I'm reaching out regarding: ${selectedTopic}`,
      `Target timeline: ${selectedTimeline}`,
      "",
      formState.message.trim()
        ? formState.message.trim()
        : "Here is a quick overview of what I have in mind:",
      "",
      formState.name.trim() ? `Best,\n${formState.name.trim()}` : "Best,",
    ];
    const body = bodyLines.join("\n");
    return {
      subject,
      href: `mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`,
    };
  }, [selectedTopic, selectedTimeline, formState.message, formState.name]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.email);
      playSuccess();
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = SITE_CONFIG.email;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      playSuccess();
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    }
  };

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
      const contextualMessage = `[${selectedTopic} · ${selectedTimeline}]\n\n${formState.message.trim()}`;
      const { error } = await supabase.from("contacts").insert([
        {
          name: formState.name.trim(),
          email: formState.email.trim(),
          message: contextualMessage,
        },
      ]);

      if (error) throw error;

      playSuccess();
      setSubmitted(true);
      setFormState({ name: "", email: "", message: "" });
      setTouched({ name: false, email: false, message: false });
    } catch (err) {
      console.error("Failed to send message:", err);
      setSubmitError(
        "Something went wrong while sending your message. Try the pre-filled email draft or reach out on LinkedIn.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="scroll-mt-20 py-24 pb-28 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Monumental Opening Statement */}
        <div className="mb-10 max-w-3xl space-y-3 lg:mb-8">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#ffd900]">
            05 / Contact
          </p>
          <MaskedLine>
            <h2 className="text-4xl font-semibold leading-[0.98] tracking-[-0.04em] text-[#fffaeb] sm:text-6xl">
              Let&apos;s build something{" "}
              <span className="font-serif italic font-normal tracking-normal text-[#ffd900]">
                together.
              </span>
            </h2>
          </MaskedLine>
          <RevealOnScroll delay={0.08}>
            <p className="max-w-[54ch] pt-1 text-base leading-relaxed text-[#c2beb4]">
              Pick a topic and timeline to pre-fill an email draft, copy my
              address in one click, or send a direct message below.
            </p>
          </RevealOnScroll>
        </div>

        {/* Unboxed Asymmetric Two-Column Architectural Split */}
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-16">
          {/* Left: Flat Selection Chips + Mailto & Copy Action Bars */}
          <div className="space-y-10 lg:col-span-5">
            {/* Topic Selector */}
            <div className="space-y-3.5">
              <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#7e7a72]">
                01 / What are we making
              </p>
              <div
                role="group"
                aria-label="Select conversation topic"
                className="flex flex-wrap gap-2"
              >
                {TOPICS.map((topic, idx) => {
                  const active = selectedTopic === topic.label;
                  return (
                    <motion.button
                      key={topic.id}
                      type="button"
                      whileTap={{ scale: 0.96 }}
                      onMouseEnter={() => playHover(0.96 + idx * 0.05)}
                      onClick={() => {
                        playClick(1.0 + idx * 0.06);
                        setSelectedTopic(topic.label);
                      }}
                      aria-pressed={active}
                      className={`relative inline-flex items-center gap-2 overflow-hidden px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors cursor-pointer ${
                        active
                          ? "font-semibold text-[#070707]"
                          : "bg-[#151411] text-[#8f8b82] hover:bg-[#1e1c16] hover:text-[#fffaeb]"
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="active-topic-chip"
                          transition={{
                            type: "spring",
                            stiffness: 440,
                            damping: 32,
                          }}
                          className="absolute inset-0 bg-[#ffd900]"
                        />
                      )}
                      {active && (
                        <span
                          className="relative z-10 h-1.5 w-1.5 bg-[#070707]"
                          aria-hidden="true"
                        />
                      )}
                      <span className="relative z-10">{topic.label}</span>
                    </motion.button>
                  );
                })}
              </div>
            </div>

            {/* Timeline Selector */}
            <div className="space-y-3.5">
              <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#7e7a72]">
                02 / When
              </p>
              <div
                role="group"
                aria-label="Select target timeline"
                className="flex flex-wrap gap-2"
              >
                {TIMELINES.map((tl, idx) => {
                  const active = selectedTimeline === tl.label;
                  return (
                    <motion.button
                      key={tl.id}
                      type="button"
                      whileTap={{ scale: 0.96 }}
                      onMouseEnter={() => playHover(1.02 + idx * 0.05)}
                      onClick={() => {
                        playClick(1.08 + idx * 0.06);
                        setSelectedTimeline(tl.label);
                      }}
                      aria-pressed={active}
                      className={`relative inline-flex items-center gap-2 overflow-hidden px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors cursor-pointer ${
                        active
                          ? "font-semibold text-[#070707]"
                          : "bg-[#151411] text-[#8f8b82] hover:bg-[#1e1c16] hover:text-[#fffaeb]"
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="active-timeline-chip"
                          transition={{
                            type: "spring",
                            stiffness: 440,
                            damping: 32,
                          }}
                          className="absolute inset-0 bg-[#ffd900]"
                        />
                      )}
                      <span className="relative z-10">{tl.label}</span>
                    </motion.button>
                  );
                })}
              </div>
            </div>

            {/* Live Subject Preview & Two Razor-Sharp Left-Bordered Action Bars */}
            <div className="space-y-4 border-t border-dashed border-[#d5d1c7]/[0.14] pt-7">
              <p className="break-words font-mono text-[11px] text-[#7e7a72]">
                <span className="uppercase tracking-[0.18em] text-[#4c4a44]">
                  Subj:{" "}
                </span>
                <ScrambleText
                  key={mailtoDraft.subject}
                  text={mailtoDraft.subject}
                  duration={320}
                  className="text-[#d5d1c7]"
                />
              </p>

              <div className="flex flex-col gap-3">
                <ActionBar
                  href={mailtoDraft.href}
                  variant="primary"
                  arrow="up-right"
                  icon={<Mail className="h-3.5 w-3.5" aria-hidden="true" />}
                  className="w-full"
                >
                  Write Me
                </ActionBar>

                <ActionBar
                  onClick={handleCopyEmail}
                  arrow="none"
                  icon={
                    copied ? (
                      <Check
                        className="h-3.5 w-3.5 text-emerald-500"
                        aria-hidden="true"
                      />
                    ) : (
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    )
                  }
                  meta={copied ? "COPIED" : "COPY"}
                  className="w-full"
                >
                  {copied ? "Address Copied" : SITE_CONFIG.email}
                </ActionBar>
              </div>
            </div>
          </div>

          {/* Right: Minimalist Unboxed Underline Direct Composer */}
          <div className="relative lg:col-span-7 lg:border-l lg:border-dashed lg:border-[#d5d1c7]/[0.12] lg:pl-14">
            <div className="mb-8 flex items-baseline justify-between font-mono text-[10px] uppercase tracking-[0.22em]">
              <span className="text-[#7e7a72]">Direct Dispatch</span>
              <span className="text-[#4c4a44]">
                {selectedTopic} / {selectedTimeline}
              </span>
            </div>

            <form
              key={formKey}
              onSubmit={handleSubmit}
              noValidate
              autoComplete="off"
              aria-hidden={submitted}
              className={`space-y-8 transition-opacity duration-200 ${
                submitted ? "pointer-events-none invisible opacity-0" : "opacity-100"
              }`}
            >
              <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
                <div className="space-y-2">
                  <label
                    htmlFor="contact-name"
                    className="block font-mono text-[10px] uppercase tracking-[0.2em] text-[#7e7a72]"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="dispatch_sender_alias"
                    type="text"
                    autoComplete="one-time-code"
                    autoCorrect="off"
                    spellCheck={false}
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
                    className="field-input h-11 w-full border-b border-[#d5d1c7]/[0.18] bg-transparent px-0 text-sm text-[#fffaeb] placeholder:text-[#4c4a44] transition-colors focus:border-[#fffaeb] focus:outline-none"
                  />
                  {touched.name && errors.name && (
                    <p
                      id="contact-name-error"
                      className="font-mono text-[11px] text-red-400"
                    >
                      {errors.name}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="contact-email"
                    className="block font-mono text-[10px] uppercase tracking-[0.2em] text-[#7e7a72]"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="dispatch_reply_addr"
                    type="email"
                    autoComplete="one-time-code"
                    autoCorrect="off"
                    spellCheck={false}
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
                    className="field-input h-11 w-full border-b border-[#d5d1c7]/[0.18] bg-transparent px-0 text-sm text-[#fffaeb] placeholder:text-[#4c4a44] transition-colors focus:border-[#fffaeb] focus:outline-none"
                  />
                  {touched.email && errors.email && (
                    <p
                      id="contact-email-error"
                      className="font-mono text-[11px] text-red-400"
                    >
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="contact-message"
                  className="block font-mono text-[10px] uppercase tracking-[0.2em] text-[#7e7a72]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="dispatch_note"
                  rows={4}
                  autoComplete="off"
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
                  placeholder={`Tell me about your ${selectedTopic.toLowerCase()} idea, opportunity, or just say hello...`}
                  className="field-input w-full resize-none border-b border-[#d5d1c7]/[0.18] bg-transparent py-2 text-sm text-[#fffaeb] placeholder:text-[#4c4a44] transition-colors focus:border-[#fffaeb] focus:outline-none"
                />
                {touched.message && errors.message && (
                  <p
                    id="contact-message-error"
                    className="font-mono text-[11px] text-red-400"
                  >
                    {errors.message}
                  </p>
                )}
              </div>

              {submitError && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 border-l-2 border-red-400 bg-red-500/10 px-4 py-3 text-xs text-red-300"
                >
                  <AlertCircle
                    className="mt-0.5 h-4 w-4 shrink-0"
                    aria-hidden="true"
                  />
                  <span>{submitError}</span>
                </div>
              )}

              <div className="flex justify-end pt-2">
                <ActionBar
                  type="submit"
                  disabled={submitting}
                  arrow="right"
                  icon={
                    submitting ? (
                      <Loader2
                        className="h-3.5 w-3.5 animate-spin"
                        aria-hidden="true"
                      />
                    ) : (
                      <Send className="h-3.5 w-3.5" aria-hidden="true" />
                    )
                  }
                  className="w-full disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto sm:min-w-[210px]"
                >
                  {submitting ? "Sending..." : "Send Dispatch"}
                </ActionBar>
              </div>
            </form>

            <AnimatePresence>
              {submitted && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 z-20 flex flex-col items-center justify-center overflow-hidden bg-[#070707]/96 p-6 text-center backdrop-blur-md"
                >
                  {/* Flying Paper Plane + Golden Contrail Flight Stage */}
                  <div
                    aria-hidden="true"
                    className="relative mb-3 h-28 w-full max-w-sm overflow-visible"
                  >
                    {/* Curved dashed golden contrail */}
                    <svg
                      viewBox="0 0 320 110"
                      className="h-full w-full overflow-visible"
                      fill="none"
                    >
                      <motion.path
                        d="M 18 96 C 92 86, 152 60, 298 14"
                        stroke="#ffd900"
                        strokeWidth="1.5"
                        strokeDasharray="4 5"
                        strokeLinecap="round"
                        initial={{ pathLength: 0, opacity: 0 }}
                        animate={{
                          pathLength: [0, 1, 1],
                          opacity: [0, 0.75, 0.25],
                        }}
                        transition={{
                          duration: 1.15,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                      />
                    </svg>

                    {/* Origami Paper Plane flying along the arc */}
                    <motion.div
                      initial={{
                        x: -130,
                        y: 62,
                        rotate: -12,
                        scale: 0.75,
                        opacity: 0,
                      }}
                      animate={{
                        x: [-130, -25, 78, 175],
                        y: [62, 22, -16, -54],
                        rotate: [-12, -20, -24, -30],
                        scale: [0.75, 1.15, 1.05, 0.65],
                        opacity: [0, 1, 1, 0],
                      }}
                      transition={{
                        duration: 1.15,
                        times: [0, 0.32, 0.72, 1],
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
                    >
                      <svg
                        width="44"
                        height="44"
                        viewBox="0 0 48 48"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        {/* Upper wing */}
                        <path
                          d="M4 22L44 8L24 38L18 27L4 22Z"
                          fill="#fffaeb"
                        />
                        {/* Folded inner wing shadow */}
                        <path
                          d="M44 8L18 27L21 36L24 38L44 8Z"
                          fill="#ffd900"
                        />
                        {/* Crease line */}
                        <path
                          d="M18 27L44 8"
                          stroke="#070707"
                          strokeWidth="1.2"
                          strokeOpacity="0.45"
                        />
                      </svg>
                    </motion.div>

                    {/* Settled check badge after plane takes off */}
                    <motion.div
                      initial={{ opacity: 0, scale: 0.6 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{
                        delay: 0.65,
                        duration: 0.4,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="absolute inset-0 flex items-center justify-center"
                    >
                      <div className="flex h-12 w-12 items-center justify-center border border-[#ffd900]/45 bg-[#ffd900]/10">
                        <CheckCircle2
                          className="h-5 w-5 text-[#ffd900]"
                          aria-hidden="true"
                        />
                      </div>
                    </motion.div>
                  </div>

                  <motion.h3
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: 0.45,
                      duration: 0.45,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="font-serif italic text-3xl text-[#fffaeb]"
                  >
                    Message dispatched.
                  </motion.h3>
                  <motion.p
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: 0.58,
                      duration: 0.4,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="mt-2 max-w-xs text-sm text-[#7e7a72]"
                  >
                    Your note is in flight — thanks for writing in, I&apos;ll
                    reply soon.
                  </motion.p>
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.72, duration: 0.35 }}
                  >
                    <ActionBar
                      onClick={() => {
                        setSubmitted(false);
                        setFormKey((k) => k + 1);
                      }}
                      arrow="right"
                      className="mt-7"
                    >
                      Send another
                    </ActionBar>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
