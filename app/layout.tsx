import type { Metadata } from "next";
import { JetBrains_Mono, IBM_Plex_Sans } from "next/font/google";
import "./globals.css";

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const plexSans = IBM_Plex_Sans({
  variable: "--font-plex-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://sharanshetty.in"),
  title: "Sharan Shetty — Software Engineer",
  description:
    "Sharan Shetty is a software engineer at Outcomes, building backend systems, cloud infrastructure, and AI-powered side projects like LedgerMind.",
  openGraph: {
    title: "Sharan Shetty — Software Engineer",
    description:
      "Software engineer at Outcomes. Building backend systems, cloud infrastructure, and LedgerMind — an AI-powered finance automation platform.",
    url: "https://sharanshetty.in",
    siteName: "Sharan Shetty",
    type: "website",
  },
  icons: {
    icon:
      "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect width='100' height='100' rx='20' fill='%230A0D10'/%3E%3Ctext x='50' y='68' font-size='58' font-family='monospace' fill='%23E8A33D' text-anchor='middle'%3E&gt;_%3C/text%3E%3C/svg%3E",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${jetbrainsMono.variable} ${plexSans.variable} h-full`}
    >
      <body className="min-h-full bg-bg text-ink font-sans antialiased">
        <div className="crt-bg" aria-hidden="true" />
        <div className="relative z-10">{children}</div>
      </body>
    </html>
  );
}
