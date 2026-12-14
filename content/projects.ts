import type { Locale } from "@/i18n/routing";

export type ProjectCopy = {
  title: string;
  role: string;
  summary: string;
  problem: string;
  contributions: string[];
  outcome: string;
  tags: string[];
  cardTitle: string;
};

export type ProjectLink = {
  href: string;
  label: Record<Locale, string>;
};

export type Project = {
  slug: string;
  year: string;
  featured?: boolean;
  coverImage?: string;
  stack: string[];
  links: ProjectLink[];
  copy: Record<Locale, ProjectCopy>;
};

export const projects: Project[] = [
  {
    slug: "personal-website",
    year: "2026",
    featured: true,
    coverImage: "/photos/personal-website.jpg",
    stack: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "next-intl",
      "GitHub Actions",
      "Vercel",
    ],
    links: [
      {
        href: "https://personal-website-two-delta-52.vercel.app/",
        label: { "zh-TW": "開啟網站", en: "Open site" },
      },
      {
        href: "https://github.com/En-Si/Personal-Website",
        label: { "zh-TW": "GitHub", en: "GitHub" },
      },
    ],
    copy: {
      "zh-TW": {
        title: "個人作品集網站",
        cardTitle: "個人作品集 — 程式碼即魔法",
        role: "個人專案",
        tags: ["作品集", "雙語網站"],
        summary:
          "以「coding as magic」為主題的雙語作品集：繁中預設、英文 /en，含專案輪播、亮暗主題與 Vercel 部署。",
        problem:
          "需要一個能誠實呈現專案、同時支援中英切換的個人網站，而不是只有單語靜態頁。",
        contributions: [
          "用 Next.js App Router、TypeScript 與 Tailwind 建立版面與主題切換（Lumos / Nox）。",
          "用 next-intl 做繁中／英文內容與路由，精選作品以輪播呈現。",
          "接上 GitHub Actions（lint、typecheck、build）與 Vercel 自動部署。",
        ],
        outcome:
          "網站已上線於 Vercel，原始碼公開在 GitHub。",
      },
      en: {
        title: "Personal portfolio site",
        cardTitle: "Personal portfolio — coding as magic",
        role: "Individual project",
        tags: ["Portfolio", "Bilingual site"],
        summary:
          "A bilingual portfolio with a coding-as-magic theme: zh-TW by default, English at /en, plus a project carousel, light/dark theme, and Vercel hosting.",
        problem:
          "I needed a personal site that presents projects honestly and supports Chinese and English—not a single-language static page.",
        contributions: [
          "Built the layout and Lumos / Nox theme toggle with Next.js App Router, TypeScript, and Tailwind.",
          "Localized zh-TW / English content and routes with next-intl, and featured work in a carousel.",
          "Added GitHub Actions for lint, typecheck, and build, with automatic deploys on Vercel.",
        ],
        outcome:
          "The site is live on Vercel, and the source is public on GitHub.",
      },
    },
  },
  {
    slug: "united-transit",
    year: "2026",
    featured: true,
    coverImage: "/photos/united-transit.png",
    stack: ["React", "Node.js", "PostgreSQL", "Leaflet", "Express"],
    links: [
      {
        href: "https://github.com/En-Si/Untied-Transit",
        label: { "zh-TW": "GitHub", en: "GitHub" },
      },
    ],
    copy: {
      "zh-TW": {
        title: "United Transit",
        cardTitle: "United Transit — 城市路徑導航魔法",
        role: "四人小組",
        tags: ["畢業專題", "多點路線規劃"],
        summary:
          "多點公車行程規劃：接上路線 API、PostgreSQL 行程資料與地圖介面，並優化請求與顯示。",
        problem:
          "一般地圖不好規劃「先去幾個地方，再到終點」的公車行程。畢業專題做的是這種多站公車行程。",
        contributions: [
          "接上路線 API，並拿掉寫死的規劃結果。",
          "做行程存取，並在資料表加上時間、路線方案與站點的限制。",
          "做行程規劃介面，畫出實際路線幾何與地點建議；修正即時 TTC 警報，並加上路線請求的診斷紀錄。",
        ],
        outcome:
          "公開程式在 GitHub。多站與路線方案也有其他組員的程式。這一版沒有上線 demo，因為還需要 PostgreSQL 與外部路線 API。",
      },
      en: {
        title: "United Transit",
        cardTitle: "United Transit — city-route navigation magic",
        role: "Team of four",
        tags: ["Capstone", "Multi-stop routing"],
        summary:
          "Multi-stop bus trip planning with a routing API, PostgreSQL trip storage, and a map UI.",
        problem:
          "Typical map apps are a poor fit for a bus trip that visits several places before the final stop. Our capstone is that multi-stop planner.",
        contributions: [
          "Connected the routing API and removed hardcoded planner results.",
          "Added trip persistence, plus database constraints for times, route options, and stops.",
          "Built the planner interface that draws real route geometry and location suggestions, fixed live TTC alerts, and logged route requests for diagnosis.",
        ],
        outcome:
          "The code is public on GitHub. Multi-stop routing and route options also include teammates’ commits. There is no live demo in this version because the app still needs PostgreSQL and an external routing API.",
      },
    },
  },
  {
    slug: "ai-interview-coach",
    year: "2026",
    featured: true,
    coverImage: "/photos/ai-interview-coach.png",
    stack: ["Python 3.13", "OpenRouter", "Pydantic", "Tavily API", "Pytest"],
    links: [
      {
        href: "https://youtu.be/Ymm2KA3VGAw",
        label: { "zh-TW": "Demo 影片", en: "Demo video" },
      },
    ],
    copy: {
      "zh-TW": {
        title: "AI Interview Coach",
        cardTitle: "AI Interview Coach — 智慧面試代理人",
        role: "個人專案 · AIP444",
        tags: ["AI 實作", "多代理工作流"],
        summary:
          "多代理 CLI 原型：分析職缺市場、比對履歷、用 Tavily 做公司研究，再以模擬面試官與評分產出 HTML 報告。",
        problem:
          "求職前需要對特定職缺做市場整理、履歷落差檢查，以及可重跑的模擬面試練習，而不是一次性聊天。",
        contributions: [
          "用 Pydantic schema 抽取職缺與履歷，並彙整市場分析與 probe map。",
          "做研究代理（Tavily）與工具呼叫迴圈的模擬面試官，另設獨立評分與 HTML 報告。",
          "用 Pytest 做離線單元測試，LLM 與 Tavily 以 mock 驗證流程。",
        ],
        outcome:
          "這是 AIP444 的課程作業原型，可逐步重跑分析、建檔與面試。倉庫未公開，所以這裡不放 GitHub 連結。",
      },
      en: {
        title: "AI Interview Coach",
        cardTitle: "AI Interview Coach — interview agent",
        role: "Individual · AIP444",
        tags: ["AI build", "Multi-agent workflow"],
        summary:
          "A multi-agent CLI prototype: market analysis from job PDFs, resume comparison, Tavily company research, then a mock interviewer and grader with an HTML report.",
        problem:
          "Before interviews, I needed market notes for a role, a resume gap check, and a repeatable mock interview—not a one-off chat.",
        contributions: [
          "Extracted postings and resumes with Pydantic schemas, then built market analysis and a probe map.",
          "Built a Tavily research agent and a tool-calling mock interviewer, plus a separate grader and HTML report.",
          "Covered the flow with offline Pytest unit tests that mock the LLM and Tavily.",
        ],
        outcome:
          "This is an AIP444 course prototype with rerunnable analysis, profiling, and interview steps. The repository is not public, so this page does not link to the source.",
      },
    },
  },
  {
    slug: "fragments",
    year: "2026",
    coverImage: "/photos/fragments.png",
    stack: [
      "Express",
      "Docker",
      "AWS Cognito",
      "Amazon S3",
      "DynamoDB",
      "Amazon ECR",
      "Amazon ECS",
      "GitHub Actions",
    ],
    links: [
      {
        href: "https://youtu.be/wTwlqMyTQIs",
        label: { "zh-TW": "Demo 影片", en: "Demo video" },
      },
    ],
    copy: {
      "zh-TW": {
        title: "Fragments",
        cardTitle: "Fragments — AWS 片段儲存 API",
        role: "個人專案",
        tags: ["雲端", "個人專案"],
        summary:
          "可存放文字、HTML、JSON 與圖片的後端 API，並接到 AWS 的登入、儲存與容器部署；前端 Fragments UI 可登入、列出與讀取片段。",
        problem:
          "這個雲端課程專案要做一個能保存多種片段、而且在雲端跑起來的服務，不是只在自己的電腦上啟動。",
        contributions: [
          "用 Express 提供 API，並用 Cognito 的 JWT 驗證請求。",
          "用 Amazon S3 存檔，用 DynamoDB 存資料。",
          "用 Docker 打包。GitHub Actions 會檢查 Dockerfile，再把映像推上 ECR 並更新 ECS。",
        ],
        outcome:
          "這是我目前最完整的個人後端作品。有 Demo 影片；原始碼倉庫是私人的，所以這裡不放 GitHub 連結。",
      },
      en: {
        title: "Fragments",
        cardTitle: "Fragments — AWS fragment storage API",
        role: "Individual project",
        tags: ["Cloud", "Individual"],
        summary:
          "A backend API for text, HTML, JSON, and image fragments on AWS, with a Fragments UI to sign in, list, and fetch fragments.",
        problem:
          "The cloud course project had to store several kinds of fragments and run in the cloud, not only on a laptop.",
        contributions: [
          "Built an Express API and verified requests with Cognito JWTs.",
          "Stored files in Amazon S3 and records in DynamoDB.",
          "Packaged the service with Docker. GitHub Actions lints the Dockerfile, pushes the image to ECR, and updates the ECS task.",
        ],
        outcome:
          "This is my most complete individual backend project. A demo video is linked; the repository is private, so this page does not link to the source.",
      },
    },
  },
  {
    slug: "banking-routing-research",
    year: "2026",
    coverImage: "/photos/aip-routing-research.png",
    stack: ["Python", "OpenRouter", "Jev", "Banking77", "Pandas"],
    links: [
      {
        href: "https://youtu.be/9byj-n-_AJE",
        label: { "zh-TW": "研究簡報影片", en: "Research video" },
      },
    ],
    copy: {
      "zh-TW": {
        title: "Jev vs LLM 銀行客服路由",
        cardTitle: "Jev vs LLM — 銀行客服查詢路由研究",
        role: "小組研究 · AIP444",
        tags: ["AI 研究", "Jev vs LLM"],
        summary:
          "用 Banking77 測試集，把客服查詢路由到六個支援團隊；在同一組 300 筆樣本上比較 Jev 與多個 LLM。",
        problem:
          "銀行客服查詢要分給對的支援團隊。我們想知道結構化決策模型 Jev，與用 JSON schema 約束的 LLM，在同一任務上差在哪。",
        contributions: [
          "負責跑 openai/gpt-4o-mini 與 openai/gpt-4o 的實驗，並整理結果檔。",
          "在各組結果到齊後執行 analyze.py，產出彙整與圖表。",
          "與組員一起完成研究簡報與 Demo 影片。",
        ],
        outcome:
          "五套系統用同一批查詢評估；有研究簡報影片。這是課程研究專案，不是上線產品。",
      },
      en: {
        title: "Jev vs LLM banking routing",
        cardTitle: "Jev vs LLM — banking support routing research",
        role: "Team research · AIP444",
        tags: ["AI research", "Jev vs LLM"],
        summary:
          "Routes Banking77 support queries to six teams, comparing Jev and several LLMs on the same 300-query sample.",
        problem:
          "Banking support queries need to reach the right team. We compared a structured decision model (Jev) with LLMs constrained by JSON schema on one shared task.",
        contributions: [
          "Ran the openai/gpt-4o-mini and openai/gpt-4o experiment passes and collected result files.",
          "Ran analyze.py after teammate results arrived to produce summaries and plots.",
          "Helped finish the research slides and demo video with the team.",
        ],
        outcome:
          "Five systems were evaluated on the same queries. A research video is linked. This is a course research project, not a shipped product.",
      },
    },
  },
  {
    slug: "self-driving-sim",
    year: "2026",
    coverImage: "/photos/self-driving-sim.png",
    stack: [
      "Python",
      "TensorFlow",
      "Keras",
      "CNN",
      "NumPy",
      "Udacity Simulator",
    ],
    links: [],
    copy: {
      "zh-TW": {
        title: "自駕模擬轉向預測",
        cardTitle: "自駕模擬 — CNN 轉向預測",
        role: "三人小組 · CVI620",
        tags: ["電腦視覺", "三人小組"],
        summary:
          "這是我開始接觸 AI 與機器學習的課。我們訓練卷積神經網路，從前方相機影像預測轉向角度，並在 Udacity／Nvidia 模擬器裡驗證。",
        problem:
          "模擬器裡的車要靠相機畫面決定方向盤角度。訓練資料多數是直行，模型容易學成「一直往前開」。",
        contributions: [
          "負責實驗追蹤、評估與指標，並整理訓練與模擬器驗證紀錄。",
          "處理硬體與環境限制：本機 TensorFlow GPU 無法完整啟用時，改以 CPU 完成訓練並記錄條件。",
          "參與品質資料蒐集與清理，例如補齊缺漏的中心相機路徑、檢查轉向角分布。",
        ],
        outcome:
          "小組用資料平衡、擴增與 Batch Normalization 訓練模型；驗證曲線貼近訓練，最終 MAE 約 0.07，並在模擬器完成完整一圈。倉庫是私人的，所以這裡不放 GitHub 連結。",
      },
      en: {
        title: "Self-driving sim steering",
        cardTitle: "Self-driving sim — CNN steering",
        role: "Team of three · CVI620",
        tags: ["Computer vision", "Team of three"],
        summary:
          "This is the course where I first started learning AI and machine learning. We trained a CNN to predict steering angles from front-camera frames and tested it in the Udacity / Nvidia simulator.",
        problem:
          "The simulated car has to choose a steering angle from camera images. Most training frames are straight driving, so a model can learn to keep going forward and miss turns.",
        contributions: [
          "Owned experiment tracking, evaluation, and metrics, and kept the training and simulator test log.",
          "Worked through hardware limits: when TensorFlow GPU setup on my machine could not fully register, I trained on CPU and recorded the setup.",
          "Helped with quality data collection and cleanup, including missing center-camera paths and checking the steering-angle distribution.",
        ],
        outcome:
          "The team trained with data balancing, augmentation, and batch normalization. Validation tracked training closely, final MAE was about 0.07, and the car completed a full loop in the simulator. The repository is private, so this page does not link to the source.",
      },
    },
  },
  {
    slug: "book-search",
    year: "2026",
    coverImage: "/photos/book-search.jpg",
    stack: ["Next.js", "React", "Open Library API", "SWR"],
    links: [
      {
        href: "https://web422-mybook.vercel.app",
        label: { "zh-TW": "開啟 demo", en: "Open demo" },
      },
    ],
    copy: {
      "zh-TW": {
        title: "書籍查詢",
        cardTitle: "書籍查詢 — Open Library",
        role: "課程專案",
        tags: ["網頁", "課程專案"],
        summary: "用 Next.js 查 Open Library 的書目，並部署在 Vercel。",
        problem: "課程要做一個可以搜尋書籍、查看封面與詳細資料的網頁應用。",
        contributions: [
          "用 Next.js 與 React 做搜尋與書籍頁。",
          "串接 Open Library API，取得書名、封面與詳細資料。",
          "用 SWR 取資料，並搭配使用者 API 與表單處理。",
        ],
        outcome: "網站已部署在 Vercel。原始碼倉庫是私人的，所以這裡只放 demo。",
      },
      en: {
        title: "Book search",
        cardTitle: "Book search — Open Library",
        role: "Course project",
        tags: ["Web", "Course project"],
        summary:
          "A Next.js app that searches the Open Library catalog and is deployed on Vercel.",
        problem:
          "The course asked for a web app that can search books and show covers and details.",
        contributions: [
          "Built the search and book pages with Next.js and React.",
          "Called the Open Library API for titles, covers, and details.",
          "Loaded data with SWR, alongside a user API and form handling.",
        ],
        outcome:
          "The site is deployed on Vercel. The repository is private, so this page only links to the demo.",
      },
    },
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export function getFeaturedProjects() {
  return projects.filter((project) => project.featured);
}
