import SectionHeading from "./SectionHeading";

const HIGHLIGHTS = [
  "Event-driven email ingestion with AWS SNS + SQS",
  "Multi-user Gmail OAuth2 with per-user token isolation",
  "Telegram account linking via single-use, short-lived tokens",
  "Two-step Gemini pipeline: intent extraction → targeted queries → answer",
];

const TAGS = [
  "Java 21",
  "Spring Boot",
  "React",
  "PostgreSQL",
  "AWS SQS/SNS",
  "JWT",
  "Gemini API",
];

export default function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-4xl px-6 py-20">
      <SectionHeading command="ls ./projects" title="Projects" />

      <div className="space-y-6">
        {/* Featured project */}
        <article className="rounded-xl border border-panel-border bg-panel p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="text-xl font-semibold text-ink">LedgerMind</h3>
            <span className="rounded-full border border-amber-dim bg-amber/10 px-2.5 py-1 font-mono text-[11px] text-amber">
              featured
            </span>
          </div>

          <p className="mt-3 text-[15px] leading-relaxed text-muted">
            An AI-powered personal finance automation platform. LedgerMind
            reads bank transaction emails, categorizes spending automatically,
            and lets you ask questions about your finances directly over
            Telegram.
          </p>

          <ul className="mt-5 space-y-2">
            {HIGHLIGHTS.map((item) => (
              <li
                key={item}
                className="flex gap-2.5 font-mono text-[13px] text-muted"
              >
                <span className="text-amber-dim">›</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="mt-6 flex flex-wrap gap-2">
            {TAGS.map((tag) => (
              <span
                key={tag}
                className="rounded-md border border-panel-border px-2.5 py-1 font-mono text-[11px] text-muted"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="mt-6 flex gap-4 font-mono text-sm">
            {/* TODO: replace with real links once ready */}
            <a
              href="#"
              className="text-ink underline decoration-muted-dim decoration-dashed underline-offset-4 transition-colors hover:text-amber hover:decoration-amber"
            >
              github ↗
            </a>
            <a
              href="#"
              className="text-ink underline decoration-muted-dim decoration-dashed underline-offset-4 transition-colors hover:text-amber hover:decoration-amber"
            >
              live demo ↗
            </a>
          </div>
        </article>

        {/* Empty slots — invite future additions */}
        <div className="grid gap-6 sm:grid-cols-2">
          {[1, 2].map((n) => (
            <div
              key={n}
              className="flex min-h-[140px] flex-col items-start justify-center rounded-xl border border-dashed border-panel-border p-6 text-muted-dim"
            >
              <p className="font-mono text-sm">
                <span className="text-amber-dim">$</span> add-project --slot{" "}
                {n}
              </p>
              <p className="mt-2 text-sm">
                Reserved for the next thing you build.
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
