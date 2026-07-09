import ResumeButton from "./ResumeButton";

const LINKS = [
  { href: "#about", label: "whoami" },
  { href: "#timeline", label: "timeline" },
  { href: "#projects", label: "projects" },
  { href: "#stack", label: "stack" },
  { href: "#contact", label: "contact" },
];

export default function Nav() {
  return (
    <header className="sticky top-0 z-20 border-b border-panel-border bg-bg/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-4xl items-center justify-between gap-4 px-6 py-3.5">
        <a
          href="#top"
          className="flex items-center gap-2 font-mono text-sm text-muted transition-colors hover:text-ink"
        >
          <span className="flex gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-muted-dim" />
            <span className="h-2.5 w-2.5 rounded-full bg-muted-dim" />
            <span className="h-2.5 w-2.5 rounded-full bg-muted-dim" />
          </span>
          <span className="hidden sm:inline">sharan@sharanshetty.in</span>
        </a>

        <nav className="flex items-center gap-1 font-mono text-xs sm:text-sm">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded px-2.5 py-1.5 text-muted transition-colors hover:text-amber hover:bg-amber/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber focus-visible:outline-offset-2"
            >
              <span className="text-amber-dim">$</span> {link.label}
            </a>
          ))}
        </nav>

        <ResumeButton />
      </div>
    </header>
  );
}
