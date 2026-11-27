"use client";

import { useEffect, useState } from "react";
import { EMAIL, GITHUB_URL, TELEGRAM, projects, t, type Lang } from "@/lib/content";

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-20 py-12 sm:py-16">
      <h2 className="mb-6 text-sm font-semibold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
        {title}
      </h2>
      {children}
    </section>
  );
}

const card =
  "rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm transition dark:border-neutral-800 dark:bg-neutral-900";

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

  const switchLang = (l: Lang) => {
    setLang(l);
    localStorage.setItem("lang", l);
  };

  const toggleTheme = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("theme", next ? "dark" : "light");
  };

  const c = t[lang];

  return (
    <>
      <header className="sticky top-0 z-10 border-b border-neutral-200/70 bg-white/80 backdrop-blur dark:border-neutral-800/70 dark:bg-neutral-950/80">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-5 py-3">
          <a href="#top" className="font-semibold tracking-tight">RK</a>
          <nav className="hidden gap-5 text-sm text-neutral-600 sm:flex dark:text-neutral-400">
            {(Object.keys(c.nav) as (keyof typeof c.nav)[]).map((k) => (
              <a key={k} href={`#${k}`} className="hover:text-neutral-900 dark:hover:text-white">
                {c.nav[k]}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <div className="flex rounded-full border border-neutral-200 p-0.5 text-xs font-medium dark:border-neutral-800">
              {(["en", "ru"] as Lang[]).map((l) => (
                <button
                  key={l}
                  onClick={() => switchLang(l)}
                  aria-pressed={lang === l}
                  className={`rounded-full px-2.5 py-1 uppercase transition ${
                    lang === l
                      ? "bg-neutral-900 text-white dark:bg-white dark:text-neutral-900"
                      : "text-neutral-500 hover:text-neutral-900 dark:hover:text-white"
                  }`}
                >
                  {l}
                </button>
              ))}
            </div>
            <button
              onClick={toggleTheme}
              aria-label={c.themeLabel}
              className="grid h-8 w-8 place-items-center rounded-full border border-neutral-200 text-sm dark:border-neutral-800"
            >
              {dark ? "☀" : "☾"}
            </button>
          </div>
        </div>
      </header>

      <main id="top" className="mx-auto max-w-3xl px-5">
        {/* Hero */}
        <section className="pb-8 pt-16 sm:pt-24">
          <p className="mb-3 text-sm text-neutral-500 dark:text-neutral-400">📍 {c.city}</p>
          <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">Rauan Kudabay</h1>
          <p className="mt-3 bg-gradient-to-r from-indigo-600 to-fuchsia-500 bg-clip-text text-xl font-semibold text-transparent sm:text-2xl">
            {c.role}
          </p>
          <p className="mt-5 max-w-xl text-lg text-neutral-600 dark:text-neutral-300">{c.intro}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#contact"
              className="rounded-full bg-neutral-900 px-5 py-2.5 text-sm font-medium text-white hover:opacity-90 dark:bg-white dark:text-neutral-900"
            >
              {c.cta}
            </a>
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-neutral-300 px-5 py-2.5 text-sm font-medium hover:bg-neutral-100 dark:border-neutral-700 dark:hover:bg-neutral-900"
            >
              GitHub
            </a>
          </div>
        </section>

        <Section id="about" title={c.aboutTitle}>
          <p className="text-lg leading-relaxed text-neutral-700 dark:text-neutral-300">{c.about}</p>
        </Section>

        <Section id="projects" title={c.projectsTitle}>
          <div className="grid gap-4 sm:grid-cols-2">
            {projects.map((p) => (
              <article key={p.name} className={`${card} flex flex-col hover:-translate-y-0.5 hover:shadow-md`}>
                <h3 className="text-lg font-semibold">{p.name}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
                  {p.description[lang]}
                </p>
                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {p.stack.map((s) => (
                    <li
                      key={s}
                      className="rounded-full bg-neutral-100 px-2.5 py-0.5 text-xs text-neutral-700 dark:bg-neutral-800 dark:text-neutral-300"
                    >
                      {s}
                    </li>
                  ))}
                </ul>
                {p.link && (
                  <a
                    href={p.link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-4 text-sm font-medium text-indigo-600 hover:underline dark:text-indigo-400"
                  >
                    {c.visit} {p.link.label} →
                  </a>
                )}
              </article>
            ))}
          </div>
        </Section>

        <Section id="experience" title={c.experienceTitle}>
          <div className={card}>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-lg font-semibold">CYBERFOX</h3>
              <span className="text-sm text-neutral-500">{c.expRole}</span>
            </div>
            <p className="mt-2 text-neutral-600 dark:text-neutral-400">{c.expDesc}</p>
          </div>
        </Section>

        <Section id="learn" title={c.learnTitle}>
          <ul className="flex flex-wrap gap-2">
            {c.learn.map((i) => (
              <li
                key={i}
                className="rounded-full border border-indigo-200 bg-indigo-50 px-3.5 py-1.5 text-sm text-indigo-800 dark:border-indigo-900 dark:bg-indigo-950/50 dark:text-indigo-200"
              >
                {i}
              </li>
            ))}
          </ul>
        </Section>

        <Section id="built" title={c.builtTitle}>
          <p className="text-neutral-700 dark:text-neutral-300">{c.builtIntro}</p>
          <p className="mt-6 text-sm font-semibold">{c.promptLabel}</p>
          <blockquote className="mt-2 rounded-xl bg-neutral-100 p-4 font-mono text-xs leading-relaxed text-neutral-700 sm:text-sm dark:bg-neutral-900 dark:text-neutral-300">
            {c.prompt}
          </blockquote>
          <p className="mt-6 text-sm font-semibold">{c.stepsLabel}</p>
          <ol className="mt-2 space-y-2">
            {c.steps.map((s, i) => (
              <li key={s} className="flex gap-3 text-neutral-700 dark:text-neutral-300">
                <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-indigo-600 text-xs font-semibold text-white">
                  {i + 1}
                </span>
                {s}
              </li>
            ))}
          </ol>
        </Section>

        <Section id="contact" title={c.contactTitle}>
          <p className="mb-5 text-neutral-700 dark:text-neutral-300">{c.contactText}</p>
          <div className="grid gap-3 sm:grid-cols-3">
            {[
              { label: "Telegram", value: `@${TELEGRAM}`, href: `https://t.me/${TELEGRAM}` },
              { label: "Email", value: EMAIL, href: `mailto:${EMAIL}` },
              { label: "GitHub", value: GITHUB_URL.replace(/^https?:\/\//, ""), href: GITHUB_URL },
            ].map((x) => (
              <a
                key={x.label}
                href={x.href}
                target={x.href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
                className={`${card} hover:border-indigo-400 dark:hover:border-indigo-500`}
              >
                <p className="text-xs uppercase tracking-wider text-neutral-500">{x.label}</p>
                <p className="mt-1 break-all font-medium">{x.value}</p>
              </a>
            ))}
          </div>
        </Section>
      </main>

      <footer className="border-t border-neutral-200 py-8 text-center text-sm text-neutral-500 dark:border-neutral-800">
        © {new Date().getFullYear()} Rauan Kudabay · {c.footer}
      </footer>
    </>
  );
}
