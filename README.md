# ✨ En-Si (Avery) Lyu — Personal Portfolio

> **「用程式碼與 AI，在現實世界施展魔法。」**  
> *Turning code and AI into real-world magic.*

這是 **呂恩喜 / En-Si (Avery) Lyu** 的個人求職作品集網站，記錄我從台灣到加拿大 Seneca Polytechnic 學習軟體開發的旅程，並展示我在全端網頁、雲端架構與生成式 AI 領域的實作專案。

🔗 **線上網站：** [https://personal-website-two-delta-52.vercel.app/](https://personal-website-two-delta-52.vercel.app/)

---

## 🌟 網站特色

- **中英雙語切換（i18n）**：
  - 繁體中文預設於 `/`
  - 英文版位於 `/en`
- **日夜雙模式（Lumos ☀️ / Nox 🌙）**：支援溫潤淺色學院風與午夜深色星空模式切換。
- **精選實作與架構展示**：收錄 **本站作品集**、**United Transit**（多點路線規劃）、**AI Interview Coach**（Multi-Agent 面試教練）、**Cloud Fragments**（AWS 容器化微服務）等核心專案。
- **內容與介面分離設計**：將專案資料與多語系文案模組化，方便後續擴充與維護。
- **履歷一鍵下載**：`/resume.pdf` 隨時更新。

---

## 🛠️ 技術棧 (Tech Stack)

- **Framework**: Next.js 16 (App Router) / React 19 / TypeScript
- **Styling**: Tailwind CSS 4
- **i18n & Content**: next-intl + structured data (`content/` & `messages/`)
- **CI**: GitHub Actions（lint → typecheck → build）
- **CD / Deployment**: Vercel（push `main` 自動上線 🚀）

---

## 🚀 本機啟動指南 (Getting Started)

1. **安裝相依套件**
   ```bash
   npm install
   ```
2. **啟動開發伺服器**
   ```bash
   npm run dev
   ```
3. 開啟瀏覽器前往 [http://localhost:3000](http://localhost:3000) 即可預覽！

| 指令 | 說明 |
| --- | --- |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript 檢查 |
| `npm run build` | 正式建置 |
| `npm run ci` | lint + typecheck + build（與 CI 相同） |

---

## 📂 專案目錄結構

```text
├── app/                 # Next.js 頁面路由（含 [locale]）
├── components/          # UI 元件（Hero、專案卡、輪播、主題切換等）
├── content/             # 專案作品介紹、修課與學歷等核心內容資料
├── messages/            # 繁體中文與英文的 UI 介面字串 (i18n)
├── i18n/                # 語系路由與導覽
├── public/              # 個人頭像、專案預覽圖、resume.pdf
└── .github/workflows/   # CI 自動測試
```

---

## 🪄 精選／主要專案

- ✨ **個人作品集（本站）** — Next.js + next-intl + Vercel  
  [Demo](https://personal-website-two-delta-52.vercel.app/) · [GitHub](https://github.com/En-Si/Personal-Website)
- 🗺️ **United Transit** — 多點公車行程規劃（React / Node / PostgreSQL）
- 🤖 **AI Interview Coach** — 多代理面試教練 CLI（AIP444）
- ☁️ **Fragments** — AWS 片段儲存 API（Cognito / S3 / DynamoDB / ECS）
- 另有銀行客服路由研究、自駕模擬轉向預測、書籍查詢等

詳見網站「精選作品」與 `/projects`。

---

## 📬 聯絡方式

- GitHub: [@En-Si](https://github.com/En-Si)
- LinkedIn: [En-Si Lyu](https://linkedin.com/in/en-si-lyu-781308347/)
- Email: ensi941011@gmail.com
