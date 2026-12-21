"use client";

import React, { useState } from "react";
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
  const [copied, setCopied] = useState(false);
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

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.email);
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
      errors.email = "Enter a valid email address.";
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
        "Couldn't send your message right now. Please email me directly instead.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="scroll-mt-20 py-20 pb-24 sm:py-24">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: Direct Contact */}
          <div className="space-y-6 lg:col-span-5">
            <div className="space-y-2">
              <p className="text-xs font-medium text-[#ffd900]">Contact</p>
              <h2 className="text-4xl font-semibold tracking-[-0.035em] text-[#fffaeb] sm:text-5xl">
                Let&apos;s{" "}
                <span className="font-serif italic font-normal tracking-normal text-[#ffd900]">
                  talk.
                </span>
              </h2>
              <p className="max-w-[38ch] pt-1 text-base leading-relaxed text-[#b8b4aa]">
                Open to internships, collaborations, and conversations about web
                engineering or algorithms.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="inline-flex items-center gap-2 rounded-full bg-[#ffd900] px-5 py-2.5 text-sm font-medium text-[#0a0a09] transition-colors hover:bg-[#ffea5c]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Email me</span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 rounded-full border border-[#eae6dc]/[0.18] px-4 py-2.5 text-sm text-[#f4f1ea] transition-colors hover:border-[#eae6dc]/40 hover:bg-[#161614] cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 text-[#9e9a91]" aria-hidden="true" />
                    <span>Copy email</span>
                  </>
                )}
              </button>
            </div>

            <p className="text-sm text-[#9e9a91]">{SITE_CONFIG.email}</p>
          </div>

          {/* Right: Simple 3-Field Form */}
          <div className="lg:col-span-7">
            {submitted ? (
              <div className="flex flex-col items-start gap-4 rounded-2xl border border-[#eae6dc]/[0.12] bg-[#111110] p-8">
                <CheckCircle2
                  className="h-6 w-6 text-[#ffd900]"
                  aria-hidden="true"
                />
                <div className="space-y-1">
                  <h3 className="text-xl font-medium text-[#fffaeb]">
                    Message sent
                  </h3>
                  <p className="text-sm text-[#b8b4aa]">
                    Thanks for reaching out — I&apos;ll reply soon.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="rounded-full border border-[#eae6dc]/[0.18] px-4 py-2 text-xs font-medium text-[#f4f1ea] transition-colors hover:border-[#ffd900] hover:text-[#ffd900] cursor-pointer"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-medium text-[#9e9a91]"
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
                      className="field-input h-11 w-full rounded-lg border border-[#eae6dc]/[0.14] bg-[#111110] px-3.5 text-sm text-[#fffaeb] placeholder:text-[#6e6b63] transition-colors focus:border-[#ffd900] focus:outline-none"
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
                      className="block text-xs font-medium text-[#9e9a91]"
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
                      className="field-input h-11 w-full rounded-lg border border-[#eae6dc]/[0.14] bg-[#111110] px-3.5 text-sm text-[#fffaeb] placeholder:text-[#6e6b63] transition-colors focus:border-[#ffd900] focus:outline-none"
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
                    className="block text-xs font-medium text-[#9e9a91]"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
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
                    placeholder="What's on your mind?"
                    className="field-input w-full resize-y rounded-lg border border-[#eae6dc]/[0.14] bg-[#111110] px-3.5 py-3 text-sm text-[#fffaeb] placeholder:text-[#6e6b63] transition-colors focus:border-[#ffd900] focus:outline-none"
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
                    className="flex items-start gap-2.5 rounded-lg border border-red-400/30 bg-red-500/10 px-4 py-3 text-xs text-red-300"
                  >
                    <AlertCircle
                      className="mt-0.5 h-4 w-4 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{submitError}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-2 rounded-full bg-[#ffd900] px-5 py-2.5 text-sm font-medium text-[#0a0a09] transition-colors hover:bg-[#ffea5c] disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <span>Send message</span>
                      <Send className="h-3.5 w-3.5" aria-hidden="true" />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
