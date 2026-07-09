"use client";

import { useEffect, useState } from "react";

export default function ResumeButton() {
  const [available, setAvailable] = useState(false);
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    let cancelled = false;
    fetch("/resume.pdf", { method: "HEAD" })
      .then((res) => {
        if (!cancelled) setAvailable(res.ok);
      })
      .catch(() => {
        if (!cancelled) setAvailable(false);
      })
      .finally(() => {
        if (!cancelled) setChecked(true);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  if (!checked) return null;

  if (!available) {
    return (
      <span
        className="hidden sm:inline-flex items-center gap-1.5 rounded-md border border-panel-border px-3 py-1.5 font-mono text-xs text-muted-dim cursor-not-allowed select-none"
        title="Drop resume.pdf into /public to enable this"
      >
        resume.pdf <span className="text-muted-dim">— pending</span>
      </span>
    );
  }

  return (
    <a
      href="/resume.pdf"
      download
      className="inline-flex items-center gap-1.5 rounded-md border border-amber-dim bg-amber/10 px-3 py-1.5 font-mono text-xs text-amber transition-colors hover:bg-amber/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber focus-visible:outline-offset-2"
    >
      ↓ resume.pdf
    </a>
  );
}
