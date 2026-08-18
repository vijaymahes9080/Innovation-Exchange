<div align="center">

# 🌐 INNOVATION EXCHANGE
### National Innovation Infrastructure Platform

[![React](https://img.shields.io/badge/React-18.3-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-6.1-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/License-MIT-green.svg?style=for-the-badge)](LICENSE)

---

![Hero Banner](docs/assets/hero_banner.png)

</div>

## 📌 Executive Summary

**Innovation Exchange** is a national-scale innovation infrastructure platform engineered to bridge academic research, student innovators, university research labs, corporate sponsors, and venture investors. 

By unifying talent verification, interactive knowledge graphs, and simulated AI matching pipelines, Innovation Exchange eliminates friction in scaling academic research into real-world enterprise pilots and grant funding.

---

## ✨ Key Platform Features

<div align="center">

![Feature Grid](docs/assets/feature_grid.png)

</div>

* **🎓 Student Innovation Passports**: Verified digital identity portfolios compiling projects, research papers, patents, repositories, and hackathons.
* **🕸️ Interactive Innovation Graph**: Graph explorer linking students, colleges, projects, patents, companies, and investors.
* **🤖 AI Matching Engine**: Multi-vector AI matching pipeline calculating technical, market, and social impact scores with human-readable explainability.
* **⚡ Challenge Marketplace**: Corporate innovation challenges with reward pools, sponsorship opportunities, and pilot pipelines.
* **💼 Investor Discovery Hub**: Curated deal memo memorandum, IP verification status, and seed funding requests.
* **🏛️ College Collaboration Labs**: Inter-university equipment sharing, faculty mentorship, and shared compute node allocation.

---

## 🏗️ Architecture & Data Flow

<div align="center">

![Architecture](docs/assets/architecture.png)

</div>

Innovation Exchange is designed with a modern client-side modular architecture:

1. **User Presentation Layer**: Responsive UI built with React 18, TypeScript, Tailwind CSS, and Lucide React icons.
2. **State & Event Bus Layer**: Centralized state management handling real-time tab navigation, search queries, and passport updates.
3. **Simulation Engines Layer**:
   - `innovationEngine.ts`: Scoring & matching algorithms.
   - `memoryEngine.ts`: Graph node & link traversal matrix.
   - `collaborationEngine.ts`: Inter-university lab connection dispatch.
4. **Mock Data Layer**: Comprehensive structured datasets simulating national-scale academic innovations.

---

## 🔍 Module Deep-Dive & Screenshots

### 1. Student Innovation Passport
Tracks student verification badges, repository counts, patents, and multi-domain skills.
![Student Passport](docs/assets/student_passport.png)

---

### 2. Innovation Knowledge Graph
Visualizes relationship networks between innovators, academic institutions, challenges, and venture funds.
![Knowledge Graph](docs/assets/knowledge_graph.png)

---

### 3. RAG & AI Scoring Pipeline
Evaluates projects across technical innovation, market potential, social impact, scalability, and research strength.
![RAG Pipeline](docs/assets/rag_pipeline.png)

---

### 4. Innovation Journey Timeline
Tracks the lifecycle of innovations from ideation, prototyping, AI scoring, matching, to commercial pilot deployment.
![Timeline](docs/assets/timeline.png)

---

### 5. Enterprise Discovery Portal
Enables corporate sponsors to discover verified student talent using natural language capability queries.
![Discovery Portal](docs/assets/discovery_portal.png)

---

### 6. Investor Opportunity Dashboard
Provides venture capitalists and grant agencies with transparent metrics, IP status, and deal flow data.
![Investor Dashboard](docs/assets/investor_dashboard.png)

---

## 🛠️ Technology Stack

<div align="center">

![Tech Stack](docs/assets/tech_stack.png)

</div>

| Layer | Technologies |
|---|---|
| **Core Framework** | React 18, TypeScript 5, Vite 6 |
| **Styling & UI** | Tailwind CSS, Lucide React, Custom Glassmorphism System |
| **Engine & Logic** | Custom Client-Side State Engines (`innovationEngine`, `memoryEngine`) |
| **Build & Tooling** | Node.js Canvas, PostCSS, Autoprefixer |

---

## 🚀 Getting Started

### Prerequisites
- **Node.js** (v18.0 or higher)
- **npm** (v9.0 or higher)

### Installation & Local Setup

1. **Clone the Repository**:
   ```bash
   git clone https://github.com/vijaymahes9080/Innovation-Exchange.git
   cd Innovation-Exchange
   ```

2. **Install Dependencies**:
   ```bash
   npm install
   ```

3. **Start Development Server**:
   ```bash
   npm run dev
   ```
   Open `http://localhost:5173` in your browser.

4. **Build Production Bundle**:
   ```bash
   npm run build
   ```

5. **Generate Asset Mockups**:
   ```bash
   npm run images
   ```

---

## 📂 Project Structure

```
Innovation-Exchange/
├── docs/                     # Documentation & Generated PNG Assets
│   ├── assets/               # High-Resolution UI Diagrams & Banners
│   ├── API.md                # API Specifications
│   └── ARCHITECTURE.md       # Technical Architecture Manual
├── src/
│   ├── components/           # UI Components (Passport, Graph, Matcher, Feed)
│   ├── services/             # Mock Data Engines & State Logic
│   ├── types/                # TypeScript Interfaces & Definitions
│   ├── App.tsx               # Main Application Hub
│   ├── main.tsx              # Application Entry Point
│   └── index.css             # Tailwind & Global Styles
├── generate-images.js        # Canvas-based Visual Diagram Generator
├── package.json              # Project Dependencies & Scripts
├── tailwind.config.js        # Tailwind Theme Configuration
└── vite.config.js            # Vite Build Pipeline
```

---

## 📄 License

This project is licensed under the **MIT License** — see the [LICENSE](LICENSE) file for details.

<div align="center">

Built with ❤️ for **Students, Colleges, Companies, Mentors & Investors**.

</div>