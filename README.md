# Sharan Shetty — Portfolio

Built with Next.js (App Router) + Tailwind CSS v4. Deployed for free on Vercel.

## Run it locally

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Project structure

- `app/page.tsx` — assembles the sections in order
- `app/layout.tsx` — fonts, metadata, global page shell
- `app/globals.css` — color tokens and design system (edit `--bg`, `--amber`, etc. here)
- `components/` — one file per section (Hero, About, Projects, Stack, Contact, Nav, Footer)

## Adding your resume

Once your resume is ready:

1. Save it as `resume.pdf`
2. Drop it into the `public/` folder
3. Deploy — the "resume.pdf" button in the nav bar automatically detects the file and turns into a working download link. No code changes needed.

## Editing content

Everything is plain text/JSX, no CMS:

- **About** → `components/About.tsx` (bio paragraphs + info panel)
- **Projects** → `components/Projects.tsx` — LedgerMind is filled in; the two dashed "add-project" slots are placeholders for your next projects. Replace the `href="#"` links with real GitHub/demo URLs once you have them.
- **Stack** → `components/Stack.tsx` (grouped skill tags)
- **Contact** → `components/Contact.tsx` — update the `href="#"` GitHub/LinkedIn links once you have profile URLs.

## Deploying to Vercel (free)

1. Push this project to a GitHub repo.
2. Go to vercel.com → Add New → Project → import the repo.
3. Framework preset: Next.js (auto-detected). Click Deploy.
4. In the project's Settings → Domains, add `sharanshetty.in` and follow the DNS records Vercel shows you (add them in GoDaddy's DNS panel for the domain).

## Notes

- Dark, terminal-inspired design (ink background, amber accent) — matches the "coming soon" page you already have live.
- Fully responsive, keyboard-focus states included, and respects `prefers-reduced-motion`.
