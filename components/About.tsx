import SectionHeading from "./SectionHeading";

const INFO = [
  { label: "role", value: "Software Engineer" },
  { label: "company", value: "Outcomes" },
  { label: "based in", value: "Bengaluru" },
  { label: "roots", value: "Kaup, Udupi" },
  { label: "interests", value: "Travel · Cooking · Vibe coding" },
];

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-4xl px-6 py-20">
      <SectionHeading command="cat about.md" title="About" />

      <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
        <div className="space-y-4 text-[15px] leading-relaxed text-muted">
          <p>
            I&apos;m a software engineer building backend systems — the kind
            of work that lives in queues, schedulers, and API contracts
            rather than pixels. At Outcomes, that means designing services
            that stay correct under load and are easy for the next engineer
            to reason about.
          </p>
          <p>
            Outside of work, I build{" "}
            <span className="text-ink font-medium">LedgerMind</span>, a
            personal finance app that reads your bank emails, categorizes
            spending automatically, and answers questions about your money
            over Telegram. It&apos;s become my testing ground for
            event-driven architecture, multi-user OAuth, and wiring AI models
            into real product flows rather than demos.
          </p>
          <p>
            I&apos;m originally from{" "}
            <span className="text-ink font-medium">Kaup</span>, a quiet
            temple town on the Udupi coast, and now live in Bengaluru. When
            I&apos;m not building things, I&apos;m usually planning the next
            trip, experimenting in the kitchen, or vibe-coding some random
            side project just to see where it goes.
          </p>
        </div>

        <div className="h-fit rounded-xl border border-panel-border bg-panel p-5">
          <p className="mb-4 font-mono text-xs text-muted">
            <span className="text-amber-dim">$</span> info --json
          </p>
          <dl className="space-y-3 font-mono text-[13px]">
            {INFO.map((item) => (
              <div key={item.label} className="flex justify-between gap-4">
                <dt className="text-muted-dim">{item.label}</dt>
                <dd className="text-right text-ink">{item.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
