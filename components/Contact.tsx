"use client";

import { useState } from "react";
import SectionHeading from "./SectionHeading";

const EMAIL = "sharanshetty9325@gmail.com";
const PHONE = "+91 90350 86950";
const PHONE_HREF = "+919035086950";

export default function Contact() {
  const [toast, setToast] = useState<string | null>(null);

  function copy(value: string, label: string) {
    navigator.clipboard.writeText(value).then(() => {
      setToast(`${label} copied`);
      window.setTimeout(() => setToast(null), 1600);
    });
  }

  return (
    <section id="contact" className="mx-auto max-w-4xl px-6 py-20">
      <SectionHeading command="contact --send" title="Get in touch" />

      <div className="rounded-xl border border-panel-border bg-panel p-6 sm:p-8">
        <p className="text-[15px] leading-relaxed text-muted">
          Open to interesting backend problems, collaboration on
          AI-integrated products, or just talking shop about event-driven
          systems. Reach out — email is fastest.
        </p>

        <div className="mt-6 space-y-3 font-mono text-sm">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-md border border-panel-border bg-bg/40 px-4 py-3">
            <div>
              <span className="text-muted-dim">email</span>{" "}
              <a
                href={`mailto:${EMAIL}`}
                className="text-ink transition-colors hover:text-amber"
              >
                {EMAIL}
              </a>
            </div>
            <button
              onClick={() => copy(EMAIL, "email")}
              className="rounded border border-panel-border px-2.5 py-1 text-xs text-muted transition-colors hover:border-amber-dim hover:text-amber focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber"
            >
              copy
            </button>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 rounded-md border border-panel-border bg-bg/40 px-4 py-3">
            <div>
              <span className="text-muted-dim">phone</span>{" "}
              <a
                href={`tel:${PHONE_HREF}`}
                className="text-ink transition-colors hover:text-amber"
              >
                {PHONE}
              </a>
            </div>
            <button
              onClick={() => copy(PHONE, "phone")}
              className="rounded border border-panel-border px-2.5 py-1 text-xs text-muted transition-colors hover:border-amber-dim hover:text-amber focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber"
            >
              copy
            </button>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-4 font-mono text-sm">
          <a
            href="https://github.com/sharan09shetty"
            target="_blank"
            rel="noopener noreferrer"
            className="text-ink underline decoration-muted-dim decoration-dashed underline-offset-4 transition-colors hover:text-amber hover:decoration-amber"
          >
            github ↗
          </a>
          <a
            href="https://www.linkedin.com/in/sharan-m-shetty-160a92213"
            target="_blank"
            rel="noopener noreferrer"
            className="text-ink underline decoration-muted-dim decoration-dashed underline-offset-4 transition-colors hover:text-amber hover:decoration-amber"
          >
            linkedin ↗
          </a>
          <a
            href="https://www.instagram.com/sharannshettyy"
            target="_blank"
            rel="noopener noreferrer"
            className="text-ink underline decoration-muted-dim decoration-dashed underline-offset-4 transition-colors hover:text-amber hover:decoration-amber"
          >
            instagram ↗
          </a>
        </div>
      </div>

      <div
        role="status"
        aria-live="polite"
        className={`fixed bottom-8 left-1/2 z-30 -translate-x-1/2 rounded-md border border-amber-dim bg-panel px-4 py-2.5 font-mono text-xs text-amber shadow-lg transition-all ${
          toast ? "opacity-100 translate-y-0" : "pointer-events-none opacity-0 translate-y-2"
        }`}
      >
        {toast}
      </div>
    </section>
  );
}
