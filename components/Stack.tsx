import SectionHeading from "./SectionHeading";

const GROUPS = [
  {
    label: "languages & backend",
    items: ["Java", "Spring Boot", "REST APIs"],
  },
  {
    label: "frontend",
    items: ["React", "TypeScript"],
  },
  {
    label: "cloud & infra",
    items: ["AWS", "Kubernetes", "Docker"],
  },
  {
    label: "data & ai",
    items: ["PostgreSQL", "Gemini API", "Event-driven architecture"],
  },
];

export default function Stack() {
  return (
    <section id="stack" className="mx-auto max-w-4xl px-6 py-20">
      <SectionHeading command="cat stack.json" title="Stack" />

      <div className="grid gap-6 sm:grid-cols-2">
        {GROUPS.map((group) => (
          <div
            key={group.label}
            className="rounded-xl border border-panel-border bg-panel p-5"
          >
            <p className="font-mono text-xs text-muted-dim">{group.label}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {group.items.map((item) => (
                <span
                  key={item}
                  className="rounded-md border border-panel-border bg-bg/40 px-2.5 py-1 font-mono text-[13px] text-ink"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
