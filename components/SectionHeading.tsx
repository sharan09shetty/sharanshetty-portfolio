export default function SectionHeading({
  command,
  title,
}: {
  command: string;
  title: string;
}) {
  return (
    <div className="mb-10 flex items-baseline gap-3">
      <span className="font-mono text-sm text-amber-dim select-none">$</span>
      <div>
        <p className="font-mono text-sm text-muted">{command}</p>
        <h2 className="mt-1 text-2xl sm:text-3xl font-semibold tracking-tight text-ink">
          {title}
        </h2>
      </div>
    </div>
  );
}
