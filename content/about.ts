import type { Locale } from "@/i18n/routing";

type Localized = Record<Locale, string>;

export const education = {
  school: "Seneca Polytechnic",
  program: "Computer Programming and Analysis",
  credential: "Ontario College Advanced Diploma",
  dates: {
    "zh-TW": "2024 年秋季入學，2026 年 12 月完成最後一學期",
    en: "Started fall 2024. The final semester ends in December 2026.",
  } satisfies Localized,
  note: {
    "zh-TW":
      "這是安大略省學院的三年制 Advanced Diploma，六個學期，對應入門職位。正式畢業日期要等學校公布。",
    en: "This is a three-year Ontario college Advanced Diploma, six semesters, aimed at entry-level work. The official graduation date is still to be issued.",
  } satisfies Localized,
};

export const highSchool: Localized = {
  "zh-TW":
    "高中就讀臺北市立陽明高中雙聯學制（2021–2024），合作方為加拿大薩斯卡通天主教教育局 Greater Saskatoon Catholic Schools。",
  en: "High school: Yang Ming Senior High School, Taipei (2021–2024), dual diploma with Greater Saskatoon Catholic Schools, Saskatoon, Canada.",
};

export const storyWho: Localized = {
  "zh-TW":
    "高中畢業那年，我帶著陽明雙聯學制的文憑，以及英國倫敦、澳洲黃金海岸遊學與跨國交流的經驗，隻身去加拿大多倫多，進 Seneca Polytechnic 讀 Computer Programming and Analysis。第一學期還在畫流程圖、寫 C；到後面幾個學期，我能做網頁與 AWS 雲端服務、訓練自駕模擬的視覺模型，也做出多代理的面試教練原型。第一次看到程式照我寫的跑起來、第一次看 AI agent 自己呼叫工具時，那種「幾行文字就能做出新東西」的感覺，對我來說很接近魔法。IELTS Academic 6.5。沒有做過 co-op。現在最後一學期結束，準備回台灣找初級全端與 AI 應用工作。",
  en: "After high school I took the dual diploma from Yang Ming, plus study tours in London and the Gold Coast, and left for Toronto to study Computer Programming and Analysis at Seneca Polytechnic. The first semester was flowcharts and C. Later I built web and AWS services, trained a vision model in a driving simulator, and made a multi-agent interview-coach prototype. The first time a program ran as I wrote it, and the first time an AI agent called a tool on its own, felt close to magic: a few lines of text making something new. My IELTS Academic score is 6.5. I did not complete a co-op. My final semester is ending, and I am returning to Taiwan for a junior full-stack and AI application role.",
};

export const storyBeyond: Localized = {
  "zh-TW":
    "高中擔任外交使節社副社長，用中英雙語接待國際訪客。課餘喜歡逛美術館、看展覽，也會花時間把介面做得比較有溫度。我希望做出的東西不只是能跑，而是讓人願意多看一眼。",
  en: "In high school I was vice president of the diplomatic club and gave bilingual talks to visitors. Outside class I like galleries and exhibitions, and I spend time making interfaces feel warmer. I want the things I ship to run well and also be worth looking at.",
};

export const milestones: {
  years: string;
  label: Localized;
}[] = [
  {
    years: "2021–2024",
    label: {
      "zh-TW": "台北陽明高中雙聯學制",
      en: "Yang Ming dual diploma, Taipei",
    },
  },
  {
    years: "2024–2026",
    label: {
      "zh-TW": "加拿大 Seneca CPA",
      en: "Seneca CPA, Canada",
    },
  },
  {
    years: "IELTS",
    label: {
      "zh-TW": "Academic 6.5",
      en: "Academic 6.5",
    },
  },
];

export const spellbook: {
  title: Localized;
  body: Localized;
}[] = [
  {
    title: { "zh-TW": "AI 與智慧代理", en: "AI & agents" },
    body: {
      "zh-TW": "Python、LLM agents、電腦視覺。CVI620 自駕模擬與 AIP444 面試教練。",
      en: "Python, LLM agents, and computer vision, from the CVI620 driving sim to the AIP444 interview coach.",
    },
  },
  {
    title: { "zh-TW": "全端網頁開發", en: "Full-stack web" },
    body: {
      "zh-TW": "React、Next.js、Node.js、Express。United Transit 與書籍查詢。",
      en: "React, Next.js, Node.js, and Express on United Transit and the book search app.",
    },
  },
  {
    title: { "zh-TW": "雲端與資料庫", en: "Cloud & data" },
    body: {
      "zh-TW": "AWS、Docker、GitHub Actions、PostgreSQL。Fragments 與行程資料表。",
      en: "AWS, Docker, GitHub Actions, and PostgreSQL on Fragments and the transit data model.",
    },
  },
];

export const semesters: { term: Localized; courses: string[] }[] = [
  {
    term: { "zh-TW": "2024 秋季", en: "Fall 2024" },
    courses: [
      "APS145 Applied Problem Solving",
      "IPC144 Introduction to Programming Using C",
      "OPS102 Operating Systems for Programmers",
      "CPR101 Computer Principles for Programmers",
    ],
  },
  {
    term: { "zh-TW": "2025 冬季", en: "Winter 2025" },
    courses: [
      "WEB222 Web Programming Principles",
      "OOP244 Introduction to Object Oriented Programming",
      "DBS211 Introduction to Database Systems",
      "SFT221 Software Testing",
    ],
  },
  {
    term: { "zh-TW": "2025 夏季", en: "Summer 2025" },
    courses: [
      "WEB322 Web Programming Tools and Frameworks",
      "OOP345 Object-Oriented Software Development Using C++",
      "SYD366 Software Analysis and Design I",
      "DBS311 Advanced Database Services",
    ],
  },
  {
    term: { "zh-TW": "2025 秋季", en: "Fall 2025" },
    courses: [
      "SYD466 Software Analysis and Design II",
      "PMC444 IT Project Management Fundamentals",
      "DSA456 Data Structures and Algorithms",
    ],
  },
  {
    term: { "zh-TW": "2026 冬季", en: "Winter 2026" },
    courses: [
      "WEB422 Web Programming for Apps and Services",
      "APD545 Application Development",
      "CVI620 Computer Vision",
      "UNX511 UNIX Systems Programming",
    ],
  },
  {
    term: { "zh-TW": "2026 秋季", en: "Fall 2026" },
    courses: [
      "PRJ666 Project Implementation",
      "CCP555 Cloud Computing for Programmers",
      "AIP444 AI for Programmers",
      "GAM536 Game Content Creation",
      "SDR520 Software Design for Robotics Applications",
    ],
  },
];

export const otherWork: Record<Locale, string[]> = {
  "zh-TW": [
    "Java 桌面飯店訂房系統：MVC，資料存在關聯式資料庫。",
    "C++ 點餐系統。",
    "C++ 遊戲數值：不同角色、武器與生命值。",
    "資料結構與演算法課程中，用 Python 處理奧運資料。",
    "Escape Vector：用 Blender 做鑰匙卡與能源核心，放進外太空解謎關卡。",
  ],
  en: [
    "A Java desktop hotel-booking app using MVC, with data stored in a relational database.",
    "A C++ ordering system.",
    "A C++ game model for characters, weapons, and health.",
    "A Python project on Olympic data for the data structures and algorithms course.",
    "Escape Vector: Blender models of a key card and an energy core, placed in an outer-space puzzle level.",
  ],
};

export const hackathon = {
  title: "CHIBOX",
  href: "https://www.youtube.com/watch?v=zIfVRp2Y37c",
  body: {
    "zh-TW":
      "Seneca Hackathon 提案，小組 Byte me。CHIBOX 是給忙碌家庭的飲食方案，用中醫食療觀念搭配可選食材。我在簡報上的角色是 Full-stack，以及中醫食療學習者。這是提案，不是已上線的系統。",
    en: "A Seneca Hackathon proposal with team Byte me. CHIBOX is a meal idea for busy families, pairing traditional Chinese food therapy with ingredient choices. On the deck my role is full-stack developer and TCM learner. It is a proposal, not a shipped product.",
  } satisfies Localized,
};

export const learning: { title: string; date: Localized }[] = [
  {
    title: "Introduction to Generative AI",
    date: { "zh-TW": "2026 年 12 月 4 日完成", en: "Completed 4 December 2026" },
  },
  {
    title: "Introduction to Large Language Models",
    date: { "zh-TW": "2026 年 12 月 5 日完成", en: "Completed 5 December 2026" },
  },
];
