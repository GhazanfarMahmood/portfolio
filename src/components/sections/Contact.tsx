"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { profile } from "@/data/portfolio";
import { Reveal } from "@/components/ui/Reveal";
import { ArrowUpRight, Check, Facebook, Instagram, Linkedin, Mail, Pinterest, WhatsApp } from "@/components/ui/icons";
import { whatsappLink } from "@/lib/whatsapp";

const channels = [
  { label: "Email", value: profile.email, href: `mailto:${profile.email}`, Icon: Mail },
  { label: "WhatsApp", value: "Chat with me directly", href: whatsappLink, Icon: WhatsApp },
  { label: "LinkedIn", value: "Connect professionally", href: profile.socials.linkedin, Icon: Linkedin },
  { label: "Instagram", value: "Behind the builds", href: profile.socials.instagram, Icon: Instagram },
  { label: "Facebook", value: "Say hello", href: profile.socials.facebook, Icon: Facebook },
  { label: "Pinterest", value: "Design inspiration", href: profile.socials.pinterest, Icon: Pinterest },
];

type Status = "idle" | "sending" | "sent" | "error";

export function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});

  /** Sends the message to Web3Forms, which emails it to your Gmail (reply goes straight to the visitor). */
  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const message = String(data.get("message") || "").trim();

    const next: Record<string, string> = {};
    if (!name) next.name = "Please add your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = "Please add a valid email.";
    if (message.length < 10) next.message = "A little more detail helps (10+ characters).";
    setErrors(next);
    if (Object.keys(next).length) return;

    setStatus("sending");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: process.env.NEXT_PUBLIC_WEB3FORMS_KEY,
          subject: `New portfolio message from ${name}`,
          from_name: "Portfolio Contact Form",
          name,
          email,
          replyto: email,
          message,
          botcheck: "",
        }),
      });
      const result = await res.json();
      if (!result.success) throw new Error(result.message);
      setStatus("sent");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  const field =
    "w-full rounded-2xl border border-line bg-bg/60 px-5 py-4 text-[15px] text-ink placeholder:text-muted/60 transition-colors focus:border-accent/70 focus:bg-bg focus:outline-none";

  return (
    <section id="contact" className="relative overflow-hidden px-6 py-16 md:py-24">
      {/* Glow */}
      <div className="pointer-events-none absolute bottom-[-30%] left-1/2 h-[600px] w-[900px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse,rgba(198,243,106,0.14),transparent_65%)]" />

      <div className="relative mx-auto max-w-6xl">
        <Reveal>
          <p className="mb-5 flex items-center gap-3 font-mono text-xs tracking-[0.25em] text-accent uppercase">
            <span className="text-muted">05</span>
            <span className="h-px w-10 bg-accent/50" />
            Contact
          </p>
          <h2 className="max-w-4xl font-display text-[clamp(2.75rem,8vw,6.5rem)] leading-[0.95] font-bold tracking-[-0.035em]">
            Let&apos;s build something <span className="text-gradient">meaningful.</span>
          </h2>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
            Have a product idea, a team that needs a front-end lead, or a project in mind? I&apos;d love to hear about
            it — I usually reply within a day.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-10 md:grid-cols-12">
          <Reveal className="md:col-span-5">
            <ul className="divide-y divide-line border-y border-line">
              {channels.map(({ label, value, href, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    {...(href.startsWith("http") ? { target: "_blank", rel: "noreferrer noopener" } : {})}
                    className="group flex items-center gap-5 py-5 transition-colors"
                  >
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-line text-accent transition-all duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-bg">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="flex-1">
                      <span className="block font-mono text-[11px] tracking-[0.25em] text-muted uppercase">{label}</span>
                      <span className="mt-1 block text-ink transition-colors text-wrap break-all group-hover:text-accent">{value}</span>
                    </span>
                    <ArrowUpRight className="h-5 w-5 text-muted transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-accent" />
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.1} className="md:col-span-7">
            <form
              onSubmit={onSubmit}
              noValidate
              className="rounded-[2rem] border border-line bg-surface/50 p-6 backdrop-blur sm:p-8"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-2 block text-sm text-muted">Name</span>
                  <input name="name" autoComplete="name" placeholder="Jane Doe" className={field} aria-invalid={!!errors.name} />
                  {errors.name && <span className="mt-1.5 block text-xs text-accent">{errors.name}</span>}
                </label>
                <label className="block">
                  <span className="mb-2 block text-sm text-muted">Email</span>
                  <input
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="jane@company.com"
                    className={field}
                    aria-invalid={!!errors.email}
                  />
                  {errors.email && <span className="mt-1.5 block text-xs text-accent">{errors.email}</span>}
                </label>
              </div>
              <label className="mt-4 block">
                <span className="mb-2 block text-sm text-muted">Project details</span>
                <textarea
                  name="message"
                  rows={5}
                  placeholder="Tell me about your project, timeline and goals…"
                  className={`${field} resize-none`}
                  aria-invalid={!!errors.message}
                />
                {errors.message && <span className="mt-1.5 block text-xs text-accent">{errors.message}</span>}
              </label>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <AnimatePresence mode="wait">
                  {status === "sent" ? (
                    <motion.p
                      key="sent"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="flex items-center gap-2 text-sm text-accent"
                      role="status"
                    >
                      <Check className="h-4 w-4" /> Thanks! Your message is on its way, and I&apos;ll reply soon.
                    </motion.p>
                  ) : status === "error" ? (
                    <motion.p
                      key="error"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="text-sm text-red-300"
                      role="alert"
                    >
                      Something went wrong. Please email me at {profile.email} or message me on WhatsApp.
                    </motion.p>
                  ) : (
                    <motion.p key="idle" className="text-sm text-muted" exit={{ opacity: 0 }}>
                      {profile.location}
                    </motion.p>
                  )}
                </AnimatePresence>
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="group inline-flex items-center gap-2 rounded-full bg-accent px-7 py-3.5 text-sm font-semibold text-bg transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_0_40px_-6px_rgba(198,243,106,0.65)] disabled:cursor-wait disabled:opacity-70"
                >
                  {status === "sending" ? "Sending…" : "Send message"}
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
