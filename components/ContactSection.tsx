"use client";

import React, { useState } from "react";
import { supabase } from "@/lib/supabase";
import { SITE_CONFIG } from "@/data/portfolio";

export function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle",
  );
  const [errorText, setErrorText] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorText("");

    if (!name.trim() || !email.trim() || !message.trim()) {
      setStatus("error");
      setErrorText("Please fill in all fields.");
      return;
    }

    setStatus("sending");
    try {
      const { error } = await supabase.from("contacts").insert([
        {
          name: name.trim(),
          email: email.trim(),
          message: message.trim(),
        },
      ]);

      if (error) throw error;

      setStatus("sent");
      setName("");
      setEmail("");
      setMessage("");
    } catch (err) {
      console.error("Contact form error:", err);
      setStatus("error");
      setErrorText("Could not send message. Please email me directly.");
    }
  };

  return (
    <section id="contact" className="py-16">
      <div className="mb-8">
        <p className="text-xs uppercase tracking-wider text-yellow-400">
          Contact
        </p>
        <h2 className="mt-1 text-3xl font-bold text-white">Get in Touch</h2>
        <p className="mt-2 text-sm text-zinc-400">
          Email me directly at{" "}
          <a
            href={`mailto:${SITE_CONFIG.email}`}
            className="text-yellow-400 underline"
          >
            {SITE_CONFIG.email}
          </a>{" "}
          or send a message below.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="max-w-2xl space-y-6">
        <div className="flex flex-col gap-6 sm:flex-row">
          <div className="flex-1">
            <label htmlFor="contact-name" className="block text-sm text-zinc-300">
              Name
            </label>
            <input
              id="contact-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              className="mt-1 w-full border-b border-zinc-700 bg-transparent py-2 text-sm text-white outline-none focus:border-yellow-400"
            />
          </div>

          <div className="flex-1">
            <label
              htmlFor="contact-email"
              className="block text-sm text-zinc-300"
            >
              Email
            </label>
            <input
              id="contact-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="mt-1 w-full border-b border-zinc-700 bg-transparent py-2 text-sm text-white outline-none focus:border-yellow-400"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="contact-message"
            className="block text-sm text-zinc-300"
          >
            Message
          </label>
          <textarea
            id="contact-message"
            rows={3}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Write your message..."
            className="mt-1 w-full resize-none border-b border-zinc-700 bg-transparent py-2 text-sm text-white outline-none focus:border-yellow-400"
          />
        </div>

        {status === "error" && (
          <p className="text-sm text-red-400">{errorText}</p>
        )}

        {status === "sent" && (
          <p className="text-sm text-emerald-400">
            Message sent successfully!
          </p>
        )}

        <button
          type="submit"
          disabled={status === "sending"}
          className="rounded bg-yellow-400 px-5 py-2 text-sm font-medium text-black hover:bg-yellow-300 disabled:opacity-60"
        >
          {status === "sending" ? "Sending..." : "Send Message"}
        </button>
      </form>
    </section>
  );
}
