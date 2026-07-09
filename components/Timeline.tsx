import SectionHeading from "./SectionHeading";

const TIMELINE = [
  {
    period: "2020 — 2024",
    title: "B.E., Computer Science and Engineering",
    place: "NMAM Institute of Technology",
  },
  {
    period: "May 2024 — Jul 2024",
    title: "Software Engineer Intern",
    place: "Outcomes",
  },
  {
    period: "Jul 2024 — Mar 2026",
    title: "Software Engineer 1",
    place: "Outcomes",
  },
  {
    period: "Mar 2026 — Present",
    title: "Software Engineer 2",
    place: "Outcomes",
    current: true,
  },
];

export default function Timeline() {
  return (
    <section id="timeline" className="mx-auto max-w-4xl px-6 py-20">
      <SectionHeading command="cat timeline.log" title="Experience & Education" />

      <ol className="space-y-0">
        {TIMELINE.map((item, i) => (
          <li key={item.period} className="relative pl-8">
            {i !== TIMELINE.length - 1 && (
              <span
                className="absolute left-[7px] top-4 h-full w-px bg-panel-border"
                aria-hidden="true"
              />
            )}
            <span
              className={`absolute left-0 top-1.5 h-3.5 w-3.5 rounded-full border-2 ${
                item.current
                  ? "border-amber bg-amber/20"
                  : "border-panel-border bg-bg"
              }`}
              aria-hidden="true"
            />
            <div className="pb-8">
              <p className="font-mono text-xs text-muted-dim">
                {item.period}
                {item.current && (
                  <span className="ml-2 text-amber">— current</span>
                )}
              </p>
              <p className="mt-1 font-medium text-ink">{item.title}</p>
              <p className="text-sm text-muted">{item.place}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
