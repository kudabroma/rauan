export type Lang = "en" | "ru";

// TODO: replace with your real GitHub profile URL.
export const GITHUB_URL = "https://github.com/";
export const TELEGRAM = "Xzaaia";
export const EMAIL = "kudabayrauan@gmail.com";

export type Project = {
  name: string;
  stack: string[];
  description: Record<Lang, string>;
  link?: { href: string; label: string };
};

export const projects: Project[] = [
  {
    name: "TurQR",
    stack: ["React", "TypeScript", "Django", "PostgreSQL"],
    description: {
      en: "Multilingual QR menu for restaurants in Türkiye.",
      ru: "Мультиязычное QR-меню для ресторанов в Турции.",
    },
    link: { href: "https://turqr.com", label: "turqr.com" },
  },
  {
    name: "Nummi Map",
    stack: ["React", "TypeScript", "Yandex Maps API", "Cloudflare Workers"],
    description: {
      en: "Web map of sales points for a local business.",
      ru: "Веб-карта точек продаж для местного бизнеса.",
    },
  },
  {
    name: "ARATax",
    stack: ["AI", "Frontend", "QA"],
    description: {
      en: "AI tax assistant prototype, built in 24 hours at Zimran Business Cup. Team captain, frontend and QA.",
      ru: "Прототип AI-ассистента по налогам, собранный за 24 часа на Zimran Business Cup. Капитан команды, фронтенд и QA.",
    },
  },
  {
    name: "DECENTRATHON 5.0",
    stack: ["Hackathon", "Team lead", "QA"],
    description: {
      en: "National finalist. Team lead and QA.",
      ru: "Финалист национального этапа. Тимлид и QA.",
    },
  },
];

export const t = {
  en: {
    nav: { about: "About", projects: "Projects", experience: "Experience", contact: "Contact" },
    status: "Open to internships",
    currently: { title: "Currently", building: "Building", learning: "Learning", based: "Based in", city: "Astana" },
    // TODO: replace with the real internship dates.
    expPeriod: "YYYY – YYYY",
    role: "AI-assisted developer",
    city: "Astana, Kazakhstan",
    intro: "I turn ideas into working products, fast, with AI as my pair programmer.",
    cta: "Get in touch",
    aboutTitle: "About",
    about:
      "I'm a 2nd-year Cybersecurity student at Astana IT University. I build real products with AI tools, mainly Claude Code, from first prompt to production.",
    projectsTitle: "Projects",
    visit: "Visit",
    experienceTitle: "Experience",
    expRole: "Intern",
    expDesc: "Splunk log analysis and threat hunting.",
    learnTitle: "Interests & what I want to learn",
    learn: [
      "AI product engineering",
      "Next.js",
      "Firebase",
      "Stripe",
      "Background jobs",
      "Shipping features to production",
    ],
    builtTitle: "How this page was built",
    builtIntro:
      "This page was made with Claude Code. I wrote one prompt describing the page, and Claude Code generated the Next.js project.",
    promptLabel: "The prompt",
    prompt:
      "Create a personal \"About me\" page with Next.js (App Router) and Tailwind, ready to deploy on Vercel. One page, mobile-first, clean modern design, light and dark mode, English and Russian language toggle. Sections: Hero, About, Projects, Experience, Interests, How this page was built, Contacts. Use the real text, no lorem ipsum. Add a README with setup and deploy instructions.",
    stepsLabel: "Steps",
    steps: [
      "Wrote a prompt with the structure and the real content.",
      "Claude Code scaffolded Next.js + Tailwind and wrote the components.",
      "Reviewed the result, ran it locally and tweaked the text.",
      "Pushed to GitHub and deployed on Vercel.",
    ],
    contactTitle: "Contacts",
    contactText: "The fastest way to reach me is Telegram.",
    footer: "Built with Next.js, Tailwind and Claude Code.",
    themeLabel: "Toggle theme",
  },
  ru: {
    nav: { about: "Обо мне", projects: "Проекты", experience: "Опыт", contact: "Контакты" },
    status: "Открыт к стажировкам",
    currently: { title: "Сейчас", building: "Делаю", learning: "Изучаю", based: "Живу в", city: "Астане" },
    // TODO: replace with the real internship dates.
    expPeriod: "YYYY – YYYY",
    role: "AI-assisted разработчик",
    city: "Астана, Казахстан",
    intro: "Превращаю идеи в работающие продукты быстро, с AI в роли напарника по коду.",
    cta: "Связаться",
    aboutTitle: "Обо мне",
    about:
      "Я студент 2 курса по кибербезопасности в Astana IT University. Создаю реальные продукты с помощью AI-инструментов, в основном Claude Code, от первого промпта до продакшена.",
    projectsTitle: "Проекты",
    visit: "Открыть",
    experienceTitle: "Опыт",
    expRole: "Стажёр",
    expDesc: "Анализ логов в Splunk и threat hunting.",
    learnTitle: "Интересы и что хочу изучить",
    learn: [
      "AI product engineering",
      "Next.js",
      "Firebase",
      "Stripe",
      "Фоновые задачи (background jobs)",
      "Выпуск фич в продакшен",
    ],
    builtTitle: "Как сделана эта страница",
    builtIntro:
      "Эта страница сделана с помощью Claude Code. Я написал один промпт с описанием страницы, и Claude Code сгенерировал проект на Next.js.",
    promptLabel: "Промпт",
    prompt:
      "Create a personal \"About me\" page with Next.js (App Router) and Tailwind, ready to deploy on Vercel. One page, mobile-first, clean modern design, light and dark mode, English and Russian language toggle. Sections: Hero, About, Projects, Experience, Interests, How this page was built, Contacts. Use the real text, no lorem ipsum. Add a README with setup and deploy instructions.",
    stepsLabel: "Шаги",
    steps: [
      "Написал промпт со структурой и реальным текстом.",
      "Claude Code создал проект Next.js + Tailwind и написал компоненты.",
      "Проверил результат, запустил локально и поправил тексты.",
      "Запушил на GitHub и задеплоил на Vercel.",
    ],
    contactTitle: "Контакты",
    contactText: "Быстрее всего со мной связаться в Telegram.",
    footer: "Сделано на Next.js, Tailwind и Claude Code.",
    themeLabel: "Сменить тему",
  },
} as const;
