import type { Locale } from "@/i18n/routing";

export const profile = {
  name: {
    "zh-TW": "En-Si Lyu",
    en: "En-Si Lyu",
  },
  role: {
    "zh-TW": "全端開發 & AI 應用軟體工程師",
    en: "Junior Full-Stack & AI Software Engineer",
  },
  location: {
    "zh-TW": "新北市",
    en: "New Taipei City",
  },
  locationTag: {
    "zh-TW": "✦ En-Si Lyu | 全端 & AI 軟體開發 · 加拿大 Seneca Polytechnic",
    en: "✦ En-Si Lyu | Full-stack & AI · Seneca Polytechnic, Canada",
  },
  greeting: {
    "zh-TW": "用程式碼與 AI，在現實世界施展魔法。",
    en: "Turning code and AI into real-world magic.",
  },
  tagline: {
    "zh-TW": "Turning code and AI into real-world magic.",
    en: "用程式碼與 AI，在現實世界施展魔法。",
  },
  summary: {
    "zh-TW":
      "畢業於加拿大 Seneca Polytechnic 電腦程式與分析科（CPA）。專注 React、Node.js 全端網頁開發、PostgreSQL 資料庫架構，以及生成式 AI Agent 工作流。相信好的軟體能為生活帶來魔法般的改變。具備中英雙語溝通與跨國協作經驗。",
    en: "Graduating from Seneca Polytechnic’s Computer Programming and Analysis (CPA) program. I focus on React and Node.js web apps, PostgreSQL, and generative AI agent workflows. I treat well-made software as a kind of everyday magic, and I work in both Mandarin and English.",
  },
  github: "https://github.com/En-Si",
  linkedin: "https://linkedin.com/in/en-si-lyu-781308347/",
  email: "ensi941011@gmail.com",
  resume: "/resume.pdf",
  photos: {
    portraitDay: "/photos/hero.jpg",
    aboutGallery: "/photos/about-gallery.jpg",
    aboutAutumn: "/photos/about-autumn.jpg",
  },
} as const satisfies {
  name: Record<Locale, string>;
  role: Record<Locale, string>;
  location: Record<Locale, string>;
  locationTag: Record<Locale, string>;
  greeting: Record<Locale, string>;
  tagline: Record<Locale, string>;
  summary: Record<Locale, string>;
  github: string;
  linkedin: string;
  email: string;
  resume: string;
  photos: {
    portraitDay: string;
    aboutGallery: string;
    aboutAutumn: string;
  };
};
