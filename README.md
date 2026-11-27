<div align="center">

<img src="assist-next/public/images/mantra-logo.svg" alt="MantraAssist Logo" width="180" />

# MantraAssist

**AI-powered healthcare staffing & voice agent platform**

[![Next.js](https://img.shields.io/badge/Next.js-15-black?logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)](https://www.typescriptlang.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-green)](LICENSE)

[Live Site](#) · [Report Bug](https://github.com/MrRanjan11/MantraAssist/issues) · [Request Feature](https://github.com/MrRanjan11/MantraAssist/issues)

</div>

---

## 📋 Overview

MantraAssist is a production-ready web application for an AI-powered healthcare staffing platform. It showcases a multi-agent network of specialised voice AI agents — credentialing, scheduling, compliance, prior-auth, and more — that help healthcare organisations eliminate manual admin work.

This repository holds the **Next.js 15 App Router** rebuild (`assist-next/`) migrated from the original WordPress/Elementor static export.

---

## 🗂 Repository Structure

```
MantraAssist/
├── assist-next/        # ✅ Next.js 15 production app (source of truth)
│   ├── public/
│   ├── src/
│   ├── .env.example
│   ├── CHANGELOG.md
│   └── README.md       # App-level docs (setup, commands, folder map)
├── MIGRATION_PLAN.md   # Original WP → Next.js migration notes
├── .gitattributes
└── .gitignore
```

> **`htmlfolder/`** and **`assist.zip`** (the original WordPress export) are intentionally excluded from version control via `.gitignore`.

---

## 🚀 Quick Start

```bash
# 1. Clone
git clone https://github.com/MrRanjan11/MantraAssist.git
cd MantraAssist/assist-next

# 2. Install dependencies
npm install

# 3. Configure environment
cp .env.example .env.local
# Edit .env.local with your values

# 4. Start dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🛠 Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 15 (App Router) |
| Language | TypeScript 5 |
| Styling | CSS Modules + CSS Variables |
| Fonts | `next/font/google` (Inter, Fraunces, Hind) |
| Linting | ESLint (Next.js flat config) |
| Deployment | Vercel-ready |

---

## 🤝 Contributing

1. Fork the repo and create a feature branch (`git checkout -b feat/your-feature`)
2. Commit your changes following [Conventional Commits](https://www.conventionalcommits.org/)
3. Open a Pull Request against `main`

---

## 📄 License

Distributed under the MIT License. See [`LICENSE`](LICENSE) for more information.
