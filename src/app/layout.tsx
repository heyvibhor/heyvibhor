import type { Metadata } from "next";
import Link from "next/link";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { ArrowUpRight, ArrowUp } from "lucide-react";
import { profile, site } from "@/config/site";
import { Theme } from "@/components/theme";
import { Analytics } from "@/components/analytics";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: site.name + ", " + site.role,
    template: "%s | " + site.name,
  },
  description: site.description,
};
export default function Layout({ children }: { children: React.ReactNode }) {
  const gaId = process.env.GA_MEASUREMENT_ID;
  const production =
    process.env.NODE_ENV === "production" &&
    (!process.env.VERCEL_ENV || process.env.VERCEL_ENV === "production");
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={GeistSans.variable + " " + GeistMono.variable}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html:
              'try{const t=localStorage.getItem("theme");if(t==="dark"||t==="light")document.documentElement.dataset.theme=t}catch{}',
          }}
        />
      </head>
      <body className="flex flex-col min-h-screen" id="top">
        <a className="sr-only focus:not-sr-only" href="#main">
          Skip to content
        </a>
        <header>
          <Link href="/" className="brand" aria-label="heyvibhor home">
            <svg width="36" height="32" viewBox="0 0 36 32" aria-hidden="true">
              <path
                fill="currentColor"
                d="M0 3h9l10 18-5 9zM25 3h10L21 30l-5-9z"
              />
              <path fill="#ff5017" d="M13 3h9l-4.5 9z" />
            </svg>
            heyvibhor
          </Link>
          <nav aria-label="Main">
            <Link href="/projects">Projects</Link>
            <Link href="/tools">Tools</Link>
            <Link href="/writing">Writing</Link>
            <Link href="/lab">Lab</Link>
            <Link href="/#experience">Experience</Link>
          </nav>
          <div className="flex items-center gap-5">
            <Theme />
            <a className="contact" href={"mailto:" + profile.email}>
              Get in touch <ArrowUpRight size={16} />
            </a>
          </div>
        </header>
        <main className="grow" id="main" tabIndex={-1}>
          {children}
        </main>
        <footer>
          <div className="flex flex-wrap items-center gap-6 justify-between mb-14">
            <div>
              <h2>
                Let’s talk<span>.</span>
              </h2>
              <p className="muted mt-3 max-w-md">
                I’m open to senior engineering roles in applied AI, product
                engineering and frontend architecture. Tell me about your team
                and what you’re building.
              </p>
            </div>
            <a className="action" href={"mailto:" + profile.email}>
              {profile.email} <ArrowUpRight size={18} />
            </a>
          </div>
          <div className="flex flex-wrap items-center gap-5 text-sm muted">
            <span className="mr-auto">
              © {new Date().getFullYear()} {site.name}
            </span>
            {production && gaId && /^G-[A-Z0-9]+$/.test(gaId) && (
              <Analytics id={gaId} />
            )}
            <a href={profile.github} rel="me">
              GitHub
            </a>
            <a href={profile.linkedin} rel="me">
              LinkedIn
            </a>
            <a href="#top" aria-label="Back to top">
              <ArrowUp size={18} />
            </a>
          </div>
        </footer>
      </body>
    </html>
  );
}
