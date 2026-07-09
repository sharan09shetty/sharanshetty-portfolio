const BOOT_LINES = [
  { cmd: "whoami" },
  { out: "Sharan Shetty" },
  { cmd: "role --current" },
  { out: "Software Engineer @ Outcomes" },
  { cmd: "experience" },
  { out: "2 years · backend & cloud systems" },
];

export default function Hero() {
  return (
    <section
      id="top"
      className="mx-auto flex max-w-4xl flex-col gap-12 px-6 pb-20 pt-16 sm:pt-24 lg:flex-row lg:items-center lg:gap-8"
    >
      <div className="animate-rise flex-1">
        <p className="font-mono text-sm text-amber-dim">$ whoami</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
          Sharan Shetty
        </h1>
        <p className="mt-4 text-lg text-muted">
          Software Engineer at{" "}
          <span className="text-ink font-medium">Outcomes</span>. I build
          backend systems and cloud infrastructure — and ship the occasional
          AI-powered side project when an idea won&apos;t leave me alone.
        </p>

        <div className="mt-8 flex flex-wrap gap-3 font-mono text-sm">
          <a
            href="#projects"
            className="rounded-md bg-amber px-4 py-2.5 font-medium text-bg transition-transform hover:scale-[1.02] focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber focus-visible:outline-offset-2"
          >
            view projects
          </a>
          <a
            href="#contact"
            className="rounded-md border border-panel-border px-4 py-2.5 text-ink transition-colors hover:border-amber-dim hover:text-amber focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber focus-visible:outline-offset-2"
          >
            get in touch
          </a>
        </div>
      </div>

      <div
        className="animate-rise w-full flex-1 rounded-xl border border-panel-border bg-panel shadow-2xl shadow-black/40 lg:max-w-sm"
        style={{ animationDelay: "0.1s" }}
      >
        <div className="flex items-center gap-1.5 border-b border-panel-border px-4 py-3">
          <span className="h-2.5 w-2.5 rounded-full bg-muted-dim" />
          <span className="h-2.5 w-2.5 rounded-full bg-muted-dim" />
          <span className="h-2.5 w-2.5 rounded-full bg-muted-dim" />
          <span className="ml-2 font-mono text-xs text-muted">status.sh</span>
        </div>
        <div className="space-y-2.5 px-5 py-5 font-mono text-[13px] leading-relaxed">
          {BOOT_LINES.map((line, i) =>
            "cmd" in line ? (
              <p key={i} className="text-muted">
                <span className="text-amber-dim">$</span> {line.cmd}
              </p>
            ) : (
              <p key={i} className="pl-4 text-ink">
                {line.out}
              </p>
            )
          )}
          <p className="pl-4 text-muted">
            currently building{" "}
            <span className="text-amber">LedgerMind</span>
            <span className="cursor-blink text-amber">▍</span>
          </p>
        </div>
      </div>
    </section>
  );
}
