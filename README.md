# Generative UI Advent Calendar 🎁

An AI-powered gift generator that creates unique, interactive React components based on user descriptions. Built with Next.js, Vercel AI Gateway, and React Live.

## Features

- **Generative UI**: AI creates custom React components on the fly
- **Interactive Gifts**: Mini-games, calculators, and widgets tailored to the recipient
- **Streaming UI**: Watch your gift being "unwrapped" in real-time
- **Enterprise Design**: Clean, polished UI with smooth animations

## Quick Start

1. Install dependencies:

   ```bash
   npm install
   ```

2. Add your Vercel AI Gateway API key:

   ```bash
   cp .env.local.example .env.local
   # Then edit .env.local and add your AI_GATEWAY_API_KEY
   ```

3. Run the development server:

   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) and start generating gifts!

## How It Works

1. **Describe the recipient**: Tell the AI about someone's hobbies, pet peeves, interests
2. **AI generates code**: Gemini 2.5 Flash creates a custom React component
3. **Live rendering**: React Live safely renders the generated code
4. **Enjoy your gift**: A unique, interactive experience every time

## Tech Stack

- **Next.js 16** with App Router
- **Vercel AI Gateway** with Gemini 2.5 Flash
- **Vercel AI SDK** (`streamUI` for generative UI)
- **React Live** for safe dynamic code execution
- **Tailwind CSS** for styling
- **shadcn/ui** components

---

# Design Interview: Outbound Email Settings

Welcome! This is a starter project for a design & frontend implementation challenge.

## The Challenge

Imagine you are building the settings page for a sales outreach platform. Your task is to design and build the **"Outbound Email" configuration experience**.

This is where users connect their email accounts, manage sending aliases, and ensure their domain health is good enough to send high-volume campaigns.

### Our Users (Decisions Lab)

We are building for two primary personas:

- **Founders**: They value speed. They want to connect their email and start sending campaigns immediately. They don't care about technical details—they just want to focus on building the business.
- **SDRs (Sales Development Representatives)**: They are focused entirely on outreach volume and results. They need the system to handle complex sending logic (like load balancing and deliverability) automatically so they can focus on selling, not configuring software.

### What you need to build

We want to see how you handle complex configuration in a clean, user-friendly way. Specifically, your UI should allow a user to:

1.  **Connect an email account**

    - Show options for **Google OAuth** (e.g. "Connect Gmail") vs. **Manual Connection** (SMTP/IMAP).
    - _Don't worry about actual authentication logic—just build the UI states._

2.  **Manage sending identities (Aliases)**

    - A user might have one inbox but multiple aliases (e.g. `me@company.com`, `sales@company.com`).
    - Let them add/remove aliases and pick a **default** sender.

3.  **Configure send limits & load balancing**

    - This is the "power user" part. Users need to control:
      - **Daily send limits** (e.g. "Don't send more than 500 emails/day").
      - **Load balancing**: If I have 3 aliases, how do I split the traffic? (Round-robin? Max out one first?)
    - _Make this intuitive—it shouldn't feel like a math problem._

4.  **Monitor Domain Health & Deliverability**
    - Show them if their domain is healthy (SPF, DKIM, DMARC checks).
    - Visualize **Open Rate Trends** to spot deliverability issues (e.g. "Your open rate dropped below 20% this week").

---

## Rules of the Road

- **Frontend Only**: You **do not** need to build a backend. Assume all data (user profile, existing settings, health stats) comes from a mocked API or local state.
- **Use AI Tools**: We encourage you to use Cursor, v0, Claude, or any other AI coding assistant. We care about the **result** and your ability to steer the tools, not just your typing speed.
- **Tech Stack**:
  - [Next.js](https://nextjs.org/) (App Router)
  - [Tailwind CSS](https://tailwindcss.com/)
  - [shadcn/ui](https://ui.shadcn.com/) (Already installed—check `components/ui`)

### What we're looking for

- **UX & Interaction**: Is it obvious how to connect an account? Do I understand what "load balancing" means in this context?
- **Visual Polish**: Does it look professional? Are the spacing and typography consistent?
- **Code Quality**: Is the code clean, modular, and easy to read?

---

## Getting Started

1.  Install dependencies:

    ```bash
    npm install
    ```

2.  Run the development server:

    ```bash
    npm run dev
    ```

3.  Open [http://localhost:3000](http://localhost:3000) and start building!
