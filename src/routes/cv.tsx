import { createFileRoute, Link } from "@tanstack/react-router";
import type { ReactNode } from "react";

const TITLE = "Arseniy Perel — CV | AI Product Builder";
const DESCRIPTION =
  "CV of Arseniy Perel: AI Product Builder focused on AI automation, rapid prototyping, agent workflows, debugging and verifiable delivery in Israel.";
const CANONICAL = "https://arseny-portfolio.vercel.app/cv";
const OG_IMAGE = "https://arseny-portfolio.vercel.app/og-card.png";
const LINKEDIN =
  "https://www.linkedin.com/in/%D0%B0%D1%80%D1%81%D0%B5%D0%BD%D0%B8%D0%B9-%D0%BF%D0%B5%D1%80%D0%B5%D0%BB%D1%8C-68a21132b/";

export const Route = createFileRoute("/cv")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "profile" },
      { property: "og:url", content: CANONICAL },
      { property: "og:image", content: OG_IMAGE },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: OG_IMAGE },
    ],
    links: [{ rel: "canonical", href: CANONICAL }],
  }),
  component: CvPage,
});

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section aria-label={title} className="mt-7 cv-section">
      <h2 className="border-b border-foreground/30 pb-1 font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-muted-foreground">
        {title}
      </h2>
      <div className="mt-3">{children}</div>
    </section>
  );
}

function Project({
  name,
  subtitle,
  url,
  role = "Product owner, AI-assisted build",
  points,
}: {
  name: string;
  subtitle: string;
  url?: string;
  role?: string;
  points: string[];
}) {
  return (
    <article className="mt-4 first:mt-0">
      <h3 className="text-[15px] font-semibold tracking-tight">
        {name} <span className="font-normal text-muted-foreground">— {subtitle}</span>
      </h3>
      <p className="mt-0.5 text-[12.5px] text-muted-foreground">
        {role} · 2026
        {url ? (
          <>
            {" · "}
            <a href={url} target="_blank" rel="noreferrer noopener" className="underline underline-offset-2">
              {url.replace("https://", "")}
            </a>
          </>
        ) : null}
      </p>
      <ul className="mt-1.5 list-disc space-y-1 pl-5 text-[13px] leading-relaxed">
        {points.map((point) => <li key={point}>{point}</li>)}
      </ul>
    </article>
  );
}

function CvPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="no-print sticky top-0 z-10 border-b border-hairline bg-background/90 backdrop-blur-md">
        <div className="mx-auto flex w-full max-w-[820px] items-center justify-between gap-3 px-5 py-3 sm:px-8">
          <Link to="/" className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground hover:text-foreground">
            ← Back to portfolio
          </Link>
          <div className="flex items-center gap-2">
            <a
              href="/cv.pdf"
              download="Arseniy_Perel_CV.pdf"
              className="border border-foreground px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors hover:bg-foreground hover:text-background"
            >
              Download PDF
            </a>
            <button
              type="button"
              onClick={() => window.print()}
              className="border border-foreground/30 px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors hover:border-foreground"
            >
              Print
            </button>
          </div>
        </div>
      </div>

      <div className="mx-auto w-full max-w-[820px] px-5 py-9 sm:px-8 sm:py-12 cv-sheet">
        <header>
          <h1 className="text-3xl font-bold uppercase tracking-tight sm:text-4xl">Arseniy Perel</h1>
          <p className="mt-2 text-[15px] font-medium">AI Product Builder · AI Automation · Rapid Prototyping</p>
          <address className="mt-3 flex flex-wrap gap-x-2 gap-y-1 text-[13px] not-italic leading-relaxed text-muted-foreground">
            <span>Ramat Gan, Israel</span><span>·</span>
            <a href="mailto:arielperseny@gmail.com" className="underline underline-offset-2 hover:text-foreground">Email</a><span>·</span>
            <a href={LINKEDIN} target="_blank" rel="noreferrer noopener" className="underline underline-offset-2 hover:text-foreground">LinkedIn</a><span>·</span>
            <a href="https://github.com/aisarus" target="_blank" rel="noreferrer noopener" className="underline underline-offset-2 hover:text-foreground">GitHub</a><span>·</span>
            <a href="https://arseny-portfolio.vercel.app" className="underline underline-offset-2 hover:text-foreground">Portfolio</a>
          </address>
        </header>

        <Section title="Profile">
          <p className="text-[13.5px] leading-relaxed">
            I turn a user's need into a working tool by directing AI coding agents, then check the result before anyone relies on it. Most of the code is written with AI. My part is defining the need, the architecture, the tests and finding what broke.
          </p>
        </Section>

        <Section title="Selected Projects">
          <Project
            name="Rujarvis"
            subtitle="Lecture notes for students who study in a foreign language"
            url="https://github.com/aisarus/Rujarvis"
            points={[
              "Records a lecture in the room or on Zoom, transcribes it on the student's own computer and writes notes in their language, keeping the lecturer's terms.",
              "In regular use by me and one other student.",
              "After the AI changed symbols and numbers in a summary, added a check against the lecture itself; each correction is marked with its time in the recording.",
            ]}
          />
          <Project
            name="Aegis"
            subtitle="Team project, Agentic AI Security Hackathon, December 2026"
            role="Shared code, network isolation, transfer checks (with the captain), measurements"
            points={[
              "Protects an AI bank teller from malicious instructions and unauthorized actions with seven separate layers. The model only proposes an action; the layers decide.",
            ]}
          />
          <Project
            name="Aegis Operator"
            subtitle="Controlled runs of AI coding agents (a separate project)"
            url="https://github.com/aisarus/aegis-operator"
            points={[
              "Turns a goal into acceptance criteria and tasks, collects evidence and rejects results that did not pass a check.",
            ]}
          />
        </Section>

        <Section title="Tools">
          <p className="text-[13px] leading-relaxed">
            <strong>Daily:</strong> Claude Code, Codex, Git, GitHub, Obsidian. <strong>In projects, with AI assistance:</strong> Lovable, TypeScript, Python, Electron, Supabase, Docker, Telegram Bot API.
          </p>
        </Section>

        <Section title="Experience">
          <div className="space-y-2 text-[13px] leading-relaxed">
            <p><strong>Shifka / Wix — Operations &amp; Logistics</strong> · Nov 2024–Mar 2025 — recurring workplace logistics, distribution, supplies, ordering and time-sensitive daily routines in a large office environment.</p>
            <p><strong>Israel Defense Forces — Education NCO / Mashak Hinukh</strong> · 2023–Aug 2024 — educational and organizational role coordinating activities and working directly with soldiers and staff.</p>
            <p><strong>Earlier</strong> — television actor, voice actor and English teacher.</p>
          </div>
        </Section>

        <Section title="Education & Languages">
          <p className="text-[13px] leading-relaxed">
            <strong>Bar-Ilan University</strong> — Mechinat Olim, completed 2026. Started a B.A. in Multidisciplinary Social Sciences, Hi-Tech Track, in 2026 (first semester). <strong>Languages:</strong> Russian — native; English — fluent; Hebrew — working level.
          </p>
        </Section>
      </div>
    </main>
  );
}
