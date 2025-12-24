# Generative Gifts

An AI-powered gift generator that creates unique, interactive React components based on user descriptions. Built with Next.js, Vercel AI Gateway, and React Live.

## Features

- **Generative Gifts**: AI creates custom React components on the fly
- **Interactive Gifts**: Mini-games, calculators, and widgets tailored to the recipient

## Quick Start

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create a `.env` file:

   ```bash
   touch .env
   ```

3. Add your Vercel AI Gateway API key to the `.env` file:

   ```text
   AI_GATEWAY_API_KEY=your_api_key
   ```

4. Run the development server:

   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000) and start generating gifts!

## How It Works

1. **Describe the recipient**: Tell the AI about someone's hobbies, pet peeves, interests
2. **AI generates code**: Gemini 3 Flash creates a custom React component
3. **Live rendering**: React Live safely renders the generated code
4. **Enjoy your gift**: A unique, interactive experience every time

## Tech Stack

- **Next.js 16** with App Router
- **Vercel AI Gateway** with Gemini 3 Flash
- **Vercel AI SDK** (`streamUI` for generative UI)
- **React Live** for safe dynamic code execution
- **Tailwind CSS** for styling
- **shadcn/ui** components
