// Данные сайта для поисковиков: canonical, og-теги, карта сайта, разметка
// Schema.org. Абсолютный адрес нужен потому, что поисковики не принимают
// относительные URL в canonical/og:url/sitemap. При переезде на свой домен
// достаточно поменять SITE_URL здесь.
export const SITE_URL = "https://lyakoway.vercel.app";
export const SITE_NAME = "LYAKOWAY";

export const SITE_TITLE = "LYAKOWAY — Alexey Mazurenko, AI / LLM Engineer";

export const SITE_DESCRIPTION =
  "Alexey Mazurenko (lyakoway) — AI / LLM Engineer: production RAG, " +
  "AI agents, Text-to-SQL. Portfolio, resume, contacts.";

// og:image — единый баннер для обеих языковых версий: текст на нём английский,
// а превью в мессенджерах и соцсетях (LinkedIn, Telegram и т.д.) смотрят
// в основном не русскоязычные.
// Файл .jpg — 1200×630 (пропорция соцкарточек 1.91:1, ~95 КБ). Мастер-баннер
// 2048×768 лежит рядом в .png; при его замене пересобрать jpg: мастер,
// вписанный по ширине (1200×450), по центру холста 1200×630, пустоты сверху
// и снизу — размытый «cover»-фон из того же баннера (Pillow, GaussianBlur 28,
// яркость 0.75).
export const OG_IMAGE = `${SITE_URL}/static/og/lyakoway-og.jpg`;

// Разметка Schema.org: связывает бренд «lyakoway» с человеком и сайтом —
// по этому запросу поисковику иначе не за что зацепиться, кроме текста
// страницы (Google сейчас считает «lyakoway» опечаткой похожих доменов).
export const PERSON_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: "Мазуренко Алексей",
      alternateName: ["lyakoway", "LYAKOWAY", "Alexey Mazurenko"],
      jobTitle: "AI / LLM Engineer",
      url: SITE_URL,
      image: `${SITE_URL}/static/favicons/apple-icon.png`,
      email: "mailto:lyakoway@gmail.com",
      knowsAbout: [
        "AI",
        "LLM",
        "RAG",
        "Prompt engineering",
        "MLOps",
        "React",
        "Next.js",
      ],
      sameAs: [
        "https://github.com/lyakoway",
        "https://www.linkedin.com/in/alexey-mazurenko-ai/",
        "https://t.me/amazurenk",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: SITE_NAME,
      alternateName: "lyakoway",
      url: SITE_URL,
      inLanguage: "ru-RU",
      description: SITE_DESCRIPTION,
      publisher: { "@id": `${SITE_URL}/#person` },
    },
  ],
};
