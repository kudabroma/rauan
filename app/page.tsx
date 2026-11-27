"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { EMAIL, GITHUB_URL, TELEGRAM, projects, t, type Lang, type Project } from "@/lib/content";

const link =
  "underline decoration-line underline-offset-4 transition-colors hover:text-accent hover:decoration-accent dark:decoration-night-line";

function Reveal({ children, className }: { children: React.ReactNode; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.45, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-20 py-12 sm:py-14">
      <Reveal>
        <h2 className="mb-6 text-[28px] font-semibold leading-tight tracking-[-0.01em] sm:text-[32px]">{title}</h2>
        {children}
      </Reveal>
    </section>
  );
}

function Arrow() {
  return (
    <svg
      viewBox="0 0 16 16"
      className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      aria-hidden
    >
      <path d="M5 11 11 5M6 5h5v5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Tags({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-1.5">
      {items.map((s) => (
        <li
          key={s}
          className="rounded-md border border-line bg-paper px-2 py-0.5 font-mono text-[11px] text-muted dark:border-night-line dark:bg-night dark:text-night-muted"
        >
          {s}
        </li>
      ))}
    </ul>
  );
}

function ProjectCard({ p, lang, large, wide }: { p: Project; lang: Lang; large?: boolean; wide?: boolean }) {
  const Wrapper = p.link ? "a" : "div";
  return (
    <Wrapper
      {...(p.link ? { href: p.link.href, target: "_blank", rel: "noreferrer" } : {})}
      className={`group flex gap-4 rounded-2xl border border-line bg-card p-4 transition-colors hover:border-[#D9D3CA] dark:border-night-line dark:bg-night-card dark:hover:border-[#3d3934] ${
        large || wide ? "sm:col-span-2" : ""
      } ${wide ? "flex-col sm:flex-row sm:items-stretch" : "flex-col"}`}
    >
      {/* Screenshot placeholder: replace with <Image /> when ready */}
      <div
        className={`grid place-items-center rounded-xl border border-dashed border-line bg-paper font-mono text-[11px] text-muted dark:border-night-line dark:bg-night dark:text-night-muted ${
          large ? "aspect-[16/7] sm:aspect-[16/6]" : wide ? "aspect-[16/9] sm:aspect-auto sm:w-2/5" : "aspect-[16/10]"
        }`}
      >
        screenshot
      </div>
      <div className="flex flex-1 flex-col gap-3 px-1 pb-1">
        <div className="flex items-start justify-between gap-3">
          <h3 className={`font-semibold leading-tight tracking-[-0.01em] ${large ? "text-2xl" : "text-xl"}`}>{p.name}</h3>
          <span className="mt-1 text-muted transition-colors group-hover:text-accent dark:text-night-muted">
            <Arrow />
          </span>
        </div>
        <p className="text-[15px] leading-relaxed text-muted dark:text-night-muted">{p.description[lang]}</p>
        <div className="mt-auto flex flex-wrap items-center justify-between gap-3">
          <Tags items={p.stack} />
          {p.link && <span className="font-mono text-xs text-accent">{p.link.label}</span>}
        </div>
      </div>
    </Wrapper>
  );
}

function SunIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" strokeLinecap="round" />
    </svg>
  );
}
function MoonIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" strokeLinejoin="round" />
    </svg>
  );
}

const iconBtn =
  "grid h-8 min-w-8 place-items-center rounded-lg px-1.5 text-muted transition-colors hover:bg-black/5 hover:text-ink dark:text-night-muted dark:hover:bg-white/5 dark:hover:text-paper";

export default function Home() {
  const [lang, setLang] = useState<Lang>("en");
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("lang");
    if (saved === "en" || saved === "ru") setLang(saved);
    else if (navigator.language.startsWith("ru")) setLang("ru");
    setDark(document.documentElement.classList.contains("dark"));
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const toggleLang = () => {
    const next: Lang = lang === "en" ? "ru" : "en";
    setLang(next);
    localStorage.setItem("lang", next);
  };

  const toggleTheme = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("theme", next ? "dark" : "light");
  };

  const c = t[lang];
  const [turqr, nummi, aratax, decentra] = projects;

  const timeline = [
    { period: c.expPeriod, title: "CYBERFOX", role: c.expRole, desc: c.expDesc },
    {
      period: lang === "en" ? "2025 – now" : "2025 – сейчас",
      title: "Astana IT University",
      role: lang === "en" ? "Cybersecurity, 2nd year" : "Кибербезопасность, 2 курс",
      desc: "",
    },
  ];

  return (
    <>
      <header className="sticky top-0 z-20 border-b border-line/70 bg-paper/75 backdrop-blur-md dark:border-night-line/70 dark:bg-night/75">
        <div className="mx-auto flex h-14 max-w-4xl items-center justify-between px-5">
          <a href="#top" className="text-xl font-bold tracking-[-0.02em] transition-colors hover:text-accent">
            Rauan
          </a>
          <div className="flex items-center gap-1 sm:gap-5">
            <nav className="hidden gap-5 text-sm text-muted sm:flex dark:text-night-muted">
              {(Object.keys(c.nav) as (keyof typeof c.nav)[]).map((k) => (
                <a key={k} href={`#${k}`} className="transition-colors hover:text-accent">
                  {c.nav[k]}
                </a>
              ))}
            </nav>
            <div className="flex items-center gap-0.5">
              <button onClick={toggleLang} className={`${iconBtn} font-mono text-xs`} aria-label="Switch language">
                {lang === "en" ? "RU" : "EN"}
              </button>
              <button onClick={toggleTheme} className={iconBtn} aria-label={c.themeLabel}>
                {dark ? <SunIcon /> : <MoonIcon />}
              </button>
            </div>
          </div>
        </div>
      </header>

      <main id="top" className="mx-auto max-w-4xl px-5">
        {/* Hero */}
        <section className="grid gap-10 pb-10 pt-14 sm:pt-20 md:grid-cols-[1fr_240px] md:items-end">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-line bg-card px-3 py-1 text-xs text-muted dark:border-night-line dark:bg-night-card dark:text-night-muted">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-500 opacity-50" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500" />
              </span>
              {c.status}
            </span>
            <h1 className="mt-6 text-[40px] font-semibold leading-[1.1] tracking-[-0.02em] sm:text-[52px]">Rauan Kudabay</h1>
            <p className="mt-2 text-lg">{c.role}</p>
            <p className="mt-4 max-w-[640px] text-[17px] leading-[1.7] text-muted dark:text-night-muted">{c.intro}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href="#contact"
                className="rounded-lg bg-ink px-4 py-2 text-sm font-medium text-paper transition-colors hover:bg-accent dark:bg-paper dark:text-ink dark:hover:bg-accent dark:hover:text-paper"
              >
                {c.cta}
              </a>
              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noreferrer"
                className="rounded-lg border border-line bg-card px-4 py-2 text-sm font-medium transition-colors hover:border-accent hover:text-accent dark:border-night-line dark:bg-night-card"
              >
                GitHub ↗
              </a>
            </div>
          </Reveal>

          <Reveal>
            <dl className="rounded-2xl border border-line bg-card p-4 text-sm dark:border-night-line dark:bg-night-card">
              <p className="mb-3 font-mono text-[11px] uppercase tracking-widest text-muted dark:text-night-muted">
                {c.currently.title}
              </p>
              {[
                [c.currently.building, "TurQR"],
                [c.currently.learning, "Next.js, Firebase"],
                [c.currently.based, c.currently.city],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between gap-4 border-t border-line py-2 first:border-t-0 dark:border-night-line">
                  <dt className="text-muted dark:text-night-muted">{k}</dt>
                  <dd className="text-right">{v}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </section>

        <Section id="about" title={c.aboutTitle}>
          <p className="max-w-[640px] text-[17px] leading-[1.7]">{c.about}</p>
        </Section>

        <Section id="projects" title={c.projectsTitle}>
          <div className="grid gap-4 sm:grid-cols-2">
            <ProjectCard p={turqr} lang={lang} large />
            <ProjectCard p={nummi} lang={lang} />
            <ProjectCard p={aratax} lang={lang} />
            <ProjectCard p={decentra} lang={lang} wide />
          </div>
        </Section>

        <Section id="experience" title={c.experienceTitle}>
          <ol className="relative max-w-[640px] border-l border-line pl-6 dark:border-night-line">
            {timeline.map((e) => (
              <li key={e.title} className="relative pb-8 last:pb-0">
                <span className="absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-paper bg-accent dark:border-night" />
                <p className="font-mono text-xs text-muted dark:text-night-muted">{e.period}</p>
                <h3 className="mt-1 text-xl font-semibold">{e.title}</h3>
                <p className="text-sm text-muted dark:text-night-muted">{e.role}</p>
                {e.desc && <p className="mt-2 leading-relaxed">{e.desc}</p>}
              </li>
            ))}
          </ol>
        </Section>

        <Section id="learn" title={c.learnTitle}>
          <ul className="flex max-w-[640px] flex-wrap gap-2">
            {c.learn.map((i) => (
              <li
                key={i}
                className="rounded-full border border-line bg-card px-3 py-1 text-sm dark:border-night-line dark:bg-night-card"
              >
                {i}
              </li>
            ))}
          </ul>
        </Section>

        <Section id="built" title={c.builtTitle}>
          <div className="max-w-[640px]">
            <p className="leading-relaxed">{c.builtIntro}</p>
            <p className="mt-6 font-mono text-[11px] uppercase tracking-widest text-muted dark:text-night-muted">
              {c.promptLabel}
            </p>
            <blockquote className="mt-2 rounded-xl border border-line bg-card p-4 font-mono text-[12.5px] leading-relaxed text-muted dark:border-night-line dark:bg-night-card dark:text-night-muted">
              {c.prompt}
            </blockquote>
            <p className="mt-6 font-mono text-[11px] uppercase tracking-widest text-muted dark:text-night-muted">
              {c.stepsLabel}
            </p>
            <ol className="mt-3 space-y-2.5">
              {c.steps.map((s, i) => (
                <li key={s} className="flex gap-3 leading-relaxed">
                  <span className="font-mono text-sm text-accent">0{i + 1}</span>
                  {s}
                </li>
              ))}
            </ol>
          </div>
        </Section>

        <Section id="contact" title={c.contactTitle}>
          <p className="mb-5 max-w-[640px] leading-relaxed text-muted dark:text-night-muted">{c.contactText}</p>
          <ul className="max-w-[640px] divide-y divide-line border-y border-line dark:divide-night-line dark:border-night-line">
            {[
              { label: "Telegram", value: `@${TELEGRAM}`, href: `https://t.me/${TELEGRAM}` },
              { label: "Email", value: EMAIL, href: `mailto:${EMAIL}` },
              { label: "GitHub", value: GITHUB_URL.replace(/^https?:\/\//, ""), href: GITHUB_URL },
            ].map((x) => (
              <li key={x.label}>
                <a
                  href={x.href}
                  target={x.href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                  className="group flex items-center justify-between gap-4 py-3 transition-colors hover:text-accent"
                >
                  <span className="font-mono text-xs text-muted dark:text-night-muted">{x.label}</span>
                  <span className="flex min-w-0 items-center gap-2">
                    <span className="truncate">{x.value}</span>
                    <Arrow />
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </Section>
      </main>

      <footer className="mx-auto mt-6 max-w-4xl border-t border-line px-5 py-6 text-sm text-muted dark:border-night-line dark:text-night-muted">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <span className="flex flex-wrap gap-x-4 gap-y-1">
            <a className={link} href={`https://t.me/${TELEGRAM}`} target="_blank" rel="noreferrer">Telegram</a>
            <a className={link} href={`mailto:${EMAIL}`}>Email</a>
            <a className={link} href={GITHUB_URL} target="_blank" rel="noreferrer">GitHub</a>
          </span>
          <span className="font-mono text-xs">Built with Claude Code · Next.js · Vercel</span>
        </div>
      </footer>
    </>
  );
}
