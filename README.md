```
██╗  ██╗ █████╗  ██████╗██╗  ██╗███████╗ ██████╗ ██████╗  ██████╗ ███████╗
██║  ██║██╔══██╗██╔════╝██║ ██╔╝██╔════╝██╔═══██╗██╔══██╗██╔════╝ ██╔════╝
███████║███████║██║     █████╔╝ █████╗  ██║   ██║██████╔╝██║  ███╗█████╗
██╔══██║██╔══██║██║     ██╔═██╗ ██╔══╝  ██║   ██║██╔══██╗██║   ██║██╔══╝
██║  ██║██║  ██║╚██████╗██║  ██╗██║     ╚██████╔╝██║  ██║╚██████╔╝███████╗
╚═╝  ╚═╝╚═╝  ╚═╝ ╚═════╝╚═╝  ╚═╝╚═╝      ╚═════╝ ╚═╝  ╚═╝ ╚═════╝ ╚══════╝
```

> **Terminalcore meets Glassmorphism.** A Linear.app-inspired hackathon project management platform powered by ElevenLabs voice AI.

---

## Overview

**HackForge** is a full-stack project management web application built for the hackathon demo circuit. It reimagines the Linear.app interface through the lens of two contrasting visual philosophies — the raw, minimal, command-line-driven world of **Terminalcore** and the sleek, translucent depth of **Glassmorphism**. The result is a tool that feels both brutally functional and visually striking.

Three ElevenLabs voice AI features are embedded directly into the product: a narrated site tour, a conversational AI assistant, and synthesized terminal sound effects — making HackForge one of the only project management tools that can literally talk to you.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS v4 |
| UI Components | shadcn/ui (New York style) |
| Animations | Framer Motion |
| Icons | Lucide React |
| Voice AI | ElevenLabs API |
| Analytics | Vercel Analytics |
| Runtime | React 19 |

---

## Features

### Project Management
- **Dashboard** — Live project stats, cycle progress tracker, and team overview at a glance
- **Task List** — Full task board with status badges, priority indicators, assignees, and due dates
- **Activity Feed** — Real-time log of team actions, deployments, and project events
- **Cycle Progress** — Sprint-style progress tracking with visual completion rings

### Collaboration
- **Team Panel** — Member cards with availability status and active task counts
- **Chat Panel** — Team communication thread with inline mentions and timestamps
- **Command Palette** — Keyboard-driven command interface (`Cmd+K`) for fast navigation

### ElevenLabs Voice AI
- **Voice-Guided Tour** — A narrated walkthrough of every site section, driven by ElevenLabs Text-to-Speech. Click play and the app explains itself.
- **AI Conversational Agent** — A chat widget where you can type or speak questions about the project. The assistant responds in both text and spoken audio.
- **Terminal SFX** — Synthesized sound effects (keystrokes, beeps, success tones, whooshes) built on the Web Audio API for full Terminalcore immersion.

### Design System
- Dark terminal-green primary palette with oklch color tokens
- Glassmorphism panels with `backdrop-filter` blur and layered translucency
- Scanline animations, glow-pulse effects, and blinking cursor components
- Custom scrollbars and grid-pattern backgrounds
- Fully responsive across mobile, tablet, and desktop

---

## Project Structure

```
hackforge/
├── app/
│   ├── api/
│   │   ├── tts/route.ts              # ElevenLabs TTS proxy (keeps key server-side)
│   │   └── elevenlabs/
│   │       └── signed-url/route.ts   # Signed URL for Conversational AI agent
│   ├── globals.css                   # Tailwind v4 theme tokens & design system
│   ├── layout.tsx                    # Root layout with SFX provider
│   └── page.tsx                      # Main entry — landing & dashboard views
│
├── components/
│   ├── hero-section.tsx              # Animated landing hero with typewriter effect
│   ├── features-section.tsx          # Feature grid showcase
│   ├── elevenlabs-banner.tsx         # ElevenLabs integration highlight
│   ├── dashboard-view.tsx            # Full dashboard layout shell
│   ├── sidebar-nav.tsx               # Collapsible sidebar navigation
│   ├── top-bar.tsx                   # Top navigation bar
│   ├── dashboard-stats.tsx           # KPI stat cards
│   ├── task-list.tsx                 # Task board with filters
│   ├── activity-feed.tsx             # Team activity log
│   ├── cycle-progress.tsx            # Sprint progress tracker
│   ├── team-panel.tsx                # Team member cards
│   ├── chat-panel.tsx                # Team chat thread
│   ├── command-palette.tsx           # Cmd+K command interface
│   ├── voice-tour.tsx                # ElevenLabs TTS narrated tour
│   ├── ai-agent-widget.tsx           # ElevenLabs conversational AI chat
│   ├── terminal-sfx.tsx              # Web Audio SFX system + toggle
│   ├── glass-card.tsx                # Reusable glassmorphism card
│   ├── status-badge.tsx              # Task status indicator
│   ├── priority-icon.tsx             # Priority level icon
│   ├── terminal-cursor.tsx           # Blinking cursor component
│   └── footer.tsx                    # Site footer
```

---

## Getting Started

### Prerequisites

- Node.js 18+
- pnpm (recommended)
- An [ElevenLabs](https://elevenlabs.io) API key

### Installation

```bash
# Clone the repository
git clone https://github.com/your-org/hackforge.git
cd hackforge

# Install dependencies
pnpm install

# Set up environment variables
cp .env.example .env.local
```

### Environment Variables

```env
ELEVENLABS_API_KEY=your_elevenlabs_api_key_here
```

### Development

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) to view the app.

### Production Build

```bash
pnpm build
pnpm start
```

---

## ElevenLabs Integration

HackForge uses the ElevenLabs API in three distinct ways:

### 1. Text-to-Speech (Voice Tour & AI Responses)
All TTS requests are proxied through `/api/tts` to keep the API key secure on the server. The endpoint accepts a `text` string and returns a raw `audio/mpeg` stream that the client plays directly via the Web Audio API.

```
POST /api/tts
Body: { "text": "string", "voiceId": "optional_voice_id" }
Returns: audio/mpeg stream
```

### 2. Conversational AI Agent
The AI agent widget uses ElevenLabs' Conversational AI system. A signed URL is generated server-side via `/api/elevenlabs/signed-url` and passed to the `@elevenlabs/react` SDK for secure, real-time voice conversation.

### 3. Terminal Sound Effects
Built entirely on the browser's native Web Audio API — no ElevenLabs calls needed. Procedurally synthesizes keystrokes, error beeps, success tones, and UI whooshes to match the Terminalcore aesthetic.

---

## Design Philosophy

HackForge deliberately collides two opposing design languages:

**Terminalcore** contributes the dark backgrounds (`oklch(0.07)`), monospace typography (Geist Mono), terminal-green primary color, scanline overlays, blinking cursors, and grid-pattern textures — referencing the visual language of command-line interfaces and hacker culture.

**Glassmorphism** contributes frosted panels (`backdrop-blur`), translucent card backgrounds, layered depth, and border glow effects — referencing the high-gloss, premium UI aesthetic popularized by modern OS design systems.

The result is a product that feels simultaneously retro and futuristic.

---

## Keyboard Shortcuts

| Shortcut | Action |
|---|---|
| `Cmd + K` | Open command palette |
| `Esc` | Close any open overlay |
| `Space` | Play / pause voice tour |
| `→` | Advance to next tour stop |

---

## License

MIT — build freely, ship loudly.

---

<div align="center">
  <sub>Built with Next.js, ElevenLabs, and too much terminal-green.</sub>
</div>
