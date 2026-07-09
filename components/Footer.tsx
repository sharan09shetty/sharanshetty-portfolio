export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mx-auto max-w-4xl border-t border-panel-border px-6 py-8">
      <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-muted-dim">
        <p>sharanshetty.in — built with Next.js &amp; Tailwind</p>
        <p>&copy; {year} Sharan Shetty</p>
      </div>
    </footer>
  );
}
