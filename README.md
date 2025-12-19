# 🏗️ Architect.AI

**The Intelligent Full-Stack Architecture Generator**

[![Next.js](https://img.shields.io/badge/Next.js-16.0-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-38bdf8?style=for-the-badge&logo=tailwindcss)](https://tailwindcss.com/)
[![React Flow](https://img.shields.io/badge/React_Flow-Nodes-ff0072?style=for-the-badge&logo=react)](https://reactflow.dev/)

> **Instantly visualize complex software architectures from simple text prompts.**

Architect.AI is a powerful, local-first tool that transforms natural language descriptions into professional software architecture diagrams. It uses a custom heuristic engine to intelligently map your requirements to the best-in-class tools, databases, and patterns.

---

## ✨ Key Features

*   **⚡️ Instant Generation**: Type a description like *"A Netflix clone with video streaming"* and get a result in milliseconds.
*   **🎨 Interactive Diagrams**: Fully interactive node-based graphs powered by **React Flow**. Zoom, pan, and explore your architecture.
*   **🛠️ Smart Tech Stack**: Automatically recommends the perfect stack (e.g., Next.js, Redis, Stripe, Pinecone) based on your specific needs.
*   **💾 Database Schemas**: Generates starter **Prisma Schemas** tailored to your domain (E-commerce, Social, AI, etc.).
*   **🧠 Heuristic AI Engine**: Runs 100% locally. No API keys, no costs, no latency.
*   **💎 Premium UI**: Built with **Tailwind CSS v4** and **Framer Motion** for a sleek, glassmorphism-inspired dark mode experience.

---

## 🚀 Tech Stack

This project is built with the bleeding edge of web technology:

*   **Framework**: [Next.js 16 (App Router)](https://nextjs.org/)
*   **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
*   **Visualization**: [React Flow](https://reactflow.dev/)
*   **Animations**: [Framer Motion](https://www.framer.com/motion/)
*   **Icons**: [Lucide React](https://lucide.dev/)
*   **Logic**: Custom TypeScript Heuristic Engine

---

## 🛠️ Getting Started

### Prerequisites
*   Node.js 18+
*   npm or yarn

### Installation

1.  **Clone the repository**
    ```bash
    git clone https://github.com/yourusername/architect-ai.git
    cd architect-ai
    ```

2.  **Install dependencies**
    ```bash
    npm install
    ```

3.  **Run the development server**
    ```bash
    npm run dev
    ```

4.  Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🎮 How to Use

1.  **Describe your idea**: Enter a prompt in the text area.
    *   *Example: "A real-time chat app like WhatsApp with end-to-end encryption and video calling."*
2.  **Generate**: Click the "Generate Architecture" button.
3.  **Explore**:
    *   **Diagram Tab**: View the visual architecture graph.
    *   **Tech Stack Tab**: See the recommended technologies.
    *   **Features Tab**: View key architectural patterns (e.g., "WebSockets", "P2P WebRTC").
    *   **Schema Tab**: Copy the generated Prisma database schema.

---

## 🧠 How It Works

Architect.AI uses a sophisticated **Pattern Matching Engine** (`lib/generator.ts`) that analyzes your input for semantic triggers.

*   **"Real-time" / "Chat"** → Triggers **WebSocket Server** + **Redis Pub/Sub**.
*   **"AI" / "LLM"** → Triggers **Vector Database (Pinecone)** + **LangChain**.
*   **"Payment" / "Shop"** → Triggers **Stripe API** + **SQL Transactional DB**.
*   **"Video" / "Stream"** → Triggers **CDN** + **Object Storage (S3)** + **Transcoding Services**.

It dynamically calculates node positions to create a clean, non-overlapping visualization every time.

---

## 🚢 Deployment

This app is optimized for deployment on **Vercel** or **Docker**.

### Vercel (Recommended)
Simply push to GitHub and import into Vercel. Zero configuration required.

### Docker
```bash
docker build -t architect-ai .
docker run -p 3000:3000 architect-ai
```

---

## 📄 License

MIT License. Feel free to use this for your own projects!
