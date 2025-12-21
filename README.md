# NextConnect: Interactive Real-Time Dashboard & Communication App

NextConnect is a modern, high-performance web application built with **Next.js 14**, **TypeScript**, and **Tailwind CSS**. It features a comprehensive data dashboard, a persistent real-time chat simulation, and a dynamic video calling interface.

## Table of Contents

- [Live Demo](#-live-demo)
- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Installation & Quick Start](#-installation--quick-start)
- [Development](#-development)
- [Deployment](#-deployment)
- [Persistence & Data](#-persistence--data)
- [Contributing](#-contributing)
- [License](#-license)
- [Contact](#-contact)

## 🚀 Live Demo

**[NextConnect Live](https://nextconnect.netlify.app/)**

---

## ✨ Features

### 📊 Interactive Dashboard

- **Dynamic Stats Cards:** High-level metrics with hover effects and trend indicators.
- **Smart Data Table:** Paginated (10 items/page) call logs with status filtering (Connected/Missed).
- **Responsive Design:** Fully optimized for Mobile, Tablet, and Desktop. On mobile, call actions display **icon-only buttons** to save space.

### 💬 Real-Time Chat Room

- **Fixed Header & Footer:** Chat header and input remain visible while messages scroll.
- **Scrollable Message Area:** Center section is fully scrollable for long conversations.
- **State Persistence:** Messages saved via `localStorage` for persistence after page refreshes.
- **Fluid Animations:** Uses **Framer Motion** for smooth message entry and transitions.
- **Dark/Light Mode:** Instant theme toggling for eye comfort.
- **Bot Simulation:** Automated mock responses to simulate real-time interaction.

### 📞 Call Simulation

- **Dynamic Status Engine:** Simulates "Ringing" and "Connected" states with realistic UI transitions.
- **Active Timer:** Real-time call duration tracker.
- **Media Controls:** Functional toggles for Mute, Video, and End Call.
- **Responsive Layout:** Small self-view and controls adjust to mobile and desktop screens.

---

## 🛠️ Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Animations:** Framer Motion
- **Icons:** Lucide React
- **State Management:** React Context API with LocalStorage Persistence

---

## 📦 Installation & Quick Start

Prerequisites: Node.js 18+ and npm (or pnpm/yarn).

Clone and start locally:

```bash
git clone https://github.com/57barkat/next-dashboard-app.git
cd next-dashboard-app
npm install
npm run dev
# Open http://localhost:3000


Other useful scripts:

- `npm run build` — Build for production
- `npm run start` — Start the production server (after build)
- `npm run lint` — Run linter (if configured)

---

## 🧑‍💻 Development

- App uses the Next.js App Router. Pages are under `app/`.
- Components live in `components/`.
- Context providers are in `context/`.
- API helpers are in `lib/`.


---

## 💾 Persistence & Data

- Chat messages persist using `localStorage` (`chat_history` key).
- Call logs and stats are currently mocked/fetched from placeholder endpoints in `lib/`.

---

## 🔧 Troubleshooting

- If API requests fail, check network and any rate limits for placeholder APIs.
- Clear `localStorage` (`chat_history`) to reset chat state.


---

## ✉️ Contact

For questions, open an issue or contact the maintainer via your GitHub profile.
```
