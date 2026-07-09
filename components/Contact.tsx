"use client";

import { useState } from "react";
import { Mail, Phone, Github, Linkedin, Instagram, Copy, Check } from "lucide-react";
import SectionHeading from "./SectionHeading";

const EMAIL = "sharanshetty9325@gmail.com";
const PHONE_DISPLAY = "+91 90350 86950";
const PHONE_E164 = "+919035086950";
const GMAIL_COMPOSE = `https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL}`;

type Channel = {
  key: string;
  icon: typeof Mail;
  label: string;
  value: string;
  href: string;
  hint: string;
  copyValue?: string;
};

const CHANNELS: Channel[] = [
  {
    key: "email",
    icon: Mail,
    label: "Email",
    value: EMAIL,
    href: GMAIL_COMPOSE,
    hint: "opens Gmail",
    copyValue: EMAIL,
  },
  {
    key: "phone",
    icon: Phone,
    label: "Phone",
    value: PHONE_DISPLAY,
    href: `tel:${PHONE_E164}`,
    hint: "opens dialer",
    copyValue: PHONE_DISPLAY,
  },
  {
    key: "github",
    icon: Github,
    label: "GitHub",
    value: "sharan09shetty",
    href: "https://github.com/sharan09shetty",
    hint: "opens profile",
  },
  {
    key: "linkedin",
    icon: Linkedin,
    label: "LinkedIn",
    value: "sharan-m-shetty",
    href: "https://www.linkedin.com/in/sharan-m-shetty-160a92213",
    hint: "opens profile",
  },
  {
    key: "instagram",
    icon: Instagram,
    label: "Instagram",
    value: "@sharannshettyy",
    href: "https://www.instagram.com/sharannshettyy",
    hint: "opens profile",
  },
];

export default function Contact() {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  function handleCopy(key: string, value: string) {
    navigator.clipboard.writeText(value).then(() => {
      setCopiedKey(key);
      window.setTimeout(() => {
        setCopiedKey((current) => (current === key ? null : current));
      }, 1500);
    });
  }

  return (
    <section id="contact" className="mx-auto max-w-4xl px-6 py-20">
      <SectionHeading command="contact --send" title="Get in touch" />

      <p className="max-w-xl text-[15px] leading-relaxed text-muted">
        Open to interesting backend problems, collaboration on AI-integrated
        products, or just talking shop about event-driven systems. Pick a
        channel below — email and phone are a click to copy.
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {CHANNELS.map((ch) => {
          const Icon = ch.icon;
          const isExternal = ch.href.startsWith("http");
          const isCopied = copiedKey === ch.key;

          return (
            <div
              key={ch.key}
              className="group relative flex items-center gap-4 rounded-xl border border-panel-border bg-panel p-4 transition-all hover:-translate-y-0.5 hover:border-amber-dim hover:shadow-lg hover:shadow-amber/5"
            >
              <a
                href={ch.href}
                target={isExternal ? "_blank" : undefined}
                rel={isExternal ? "noopener noreferrer" : undefined}
                aria-label={`${ch.label}: ${ch.value} — ${ch.hint}`}
                className="absolute inset-0 rounded-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber focus-visible:outline-offset-2"
              />

              <span className="pointer-events-none flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-panel-border bg-bg/60 text-amber transition-colors group-hover:border-amber-dim group-hover:bg-amber/10">
                <Icon size={19} strokeWidth={1.75} />
              </span>

              <span className="pointer-events-none min-w-0 flex-1">
                <span className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs text-muted-dim">
                    {ch.label}
                  </span>
                  <span className="hidden font-mono text-[11px] text-muted-dim opacity-0 transition-opacity group-hover:opacity-100 sm:inline">
                    {ch.hint} ↗
                  </span>
                </span>
                <span className="block truncate text-[14px] text-ink">
                  {ch.value}
                </span>
              </span>

              {ch.copyValue && (
                <button
                  onClick={() => handleCopy(ch.key, ch.copyValue!)}
                  className="relative z-10 shrink-0 rounded-md border border-panel-border p-2 text-muted transition-colors hover:border-amber-dim hover:text-amber focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber"
                  aria-label={`Copy ${ch.label}`}
                  title={`Copy ${ch.label}`}
                >
                  {isCopied ? (
                    <Check size={15} className="text-amber" />
                  ) : (
                    <Copy size={15} />
                  )}
                </button>
              )}
            </div>
          );
        })}
      </div>

      <div
        role="status"
        aria-live="polite"
        className={`fixed bottom-8 left-1/2 z-30 -translate-x-1/2 rounded-md border border-amber-dim bg-panel px-4 py-2.5 font-mono text-xs text-amber shadow-lg transition-all ${
          copiedKey
            ? "opacity-100 translate-y-0"
            : "pointer-events-none opacity-0 translate-y-2"
        }`}
      >
        {copiedKey ? `${CHANNELS.find((c) => c.key === copiedKey)?.label} copied` : ""}
      </div>
    </section>
  );
}
