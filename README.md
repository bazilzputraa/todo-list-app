# 📋 Todo List App — Neo-Brutalism Edition

![Next.js](https://img.shields.io/badge/Next.js-16.2.6-black?style=flat-square&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?style=flat-square&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.x-06B6D4?style=flat-square&logo=tailwindcss)
![Zustand](https://img.shields.io/badge/Zustand-5.x-orange?style=flat-square)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-12.x-0055FF?style=flat-square&logo=framer)
![Vercel](https://img.shields.io/badge/Deployed_on-Vercel-000000?style=flat-square&logo=vercel)

A modern, responsive **To-Do List App** built with **Next.js 16** and styled in **Neo-Brutalism** — bold borders, hard shadows, vibrant colors, and zero apologies.

> 🔗 **Live Demo:** [todo-list-app-livid-theta.vercel.app](https://todo-list-app-livid-theta.vercel.app)

---

## ✨ Features

| Feature | Description |
|---|---|
| ✅ **Add Tasks** | Quick-add with a stylish Neo-Brutalism input |
| ❌ **Delete Tasks** | Remove tasks with a single click |
| 🔄 **Toggle Status** | Mark tasks as complete / incomplete |
| 📊 **Live Stats** | See active and completed task counts |
| 🔍 **Smart Filters** | Filter by All / Active / Completed |
| 🌙 **Dark Mode** | Toggle light/dark theme (persisted to localStorage) |
| 🎯 **Local Storage** | Tasks survive page refreshes |
| 🎬 **Smooth Animations** | Spring-based entry/exit via Framer Motion |
| 🔔 **Toast Notifications** | Feedback on add / delete actions |
| 📱 **Responsive** | Works perfectly on mobile & desktop |

## 🎨 Neo-Brutalism Design

```
🧱 Hard drop shadows    —  shadow-[4px_4px_0px_0px_#000]
✏️ Bold outlines         —  border-[3px] border-black
🎨 Vibrant palette      —  yellow, purple, hot pink, neon green
🔠 Dominant typography  —  extra-bold, uppercase
📐 Geometric simplicity —  minimal border-radius
```

## 🚀 Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Other Commands

| Command | Action |
|---|---|
| `npm run build` | Production build |
| `npm run lint` | Run ESLint |

## 🧱 Tech Stack

- **[Next.js 16](https://nextjs.org)** — App Router, React 19
- **[TypeScript](https://www.typescriptlang.org)** — Strict mode
- **[Tailwind CSS v4](https://tailwindcss.com)** — CSS-first config, `@theme` directives
- **[Zustand](https://github.com/pmndrs/zustand)** — Lightweight state with `persist` middleware
- **[Framer Motion](https://www.framer.com/motion)** — Spring animations & `AnimatePresence`
- **[Sonner](https://sonner.emilkowal.ski)** — Toast notifications
- **[Lucide React](https://lucide.dev)** — Clean, consistent icons

## 📁 Project Structure

```
app/
├── globals.css        # Tailwind v4 + Neo-Brutalism theme
├── layout.tsx         # Root layout (Geist font, ThemeProvider)
└── page.tsx           # Renders TodoApp
components/
├── ThemeProvider.tsx  # Dark/light mode context
├── ThemeToggle.tsx    # Sun/Moon toggle button
├── TodoApp.tsx        # Main composition + Toaster
├── TodoInput.tsx      # Add task input
├── TodoItem.tsx       # Individual task row
├── TodoList.tsx       # Filtered list with AnimatePresence
├── TodoFilter.tsx     # All / Active / Completed tabs
├── TodoStats.tsx      # Task counter
└── EmptyState.tsx     # Illustrated empty state
lib/
├── store.ts           # Zustand todo store (localStorage)
└── utils.ts           # cn() helper & generateId()
```

## 🌐 Deploy on Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/bazilzputraa/todo-list-app)

The easiest way to deploy your Next.js app — just click the button above.

---

<p align="center">
  Built with ❤️ using Next.js &bull; Designed in Neo-Brutalism
</p>
