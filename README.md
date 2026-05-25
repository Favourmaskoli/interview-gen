# Interview Question Generator

An AI-powered web app that generates 3 thoughtful, role-specific interview questions for any job title — built with Next.js and Google Gemini.

**Live demo:** _[Add your Vercel URL here after deployment]_

---

## Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 15 (App Router) |
| Language | TypeScript |
| AI Provider | Google Gemini 2.0 Flash |
| Deployment | Vercel |

---

## Getting Started

### 1. Clone the repo

```bash
git clone https://github.com/your-username/interview-question-generator.git
cd interview-question-generator
```

### 2. Install dependencies

```bash
npm install
```

### 3. Add your Gemini API key

Create a `.env.local` file (copy from the example):

```bash
cp .env.local.example .env.local
```

Get a free API key at [aistudio.google.com](https://aistudio.google.com/apikey), then add it:

```
GEMINI_API_KEY=your_api_key_here
```

### 4. Run the dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## Project Structure

```
app/
├── api/
│   └── generate-questions/
│       └── route.ts        # POST endpoint — validates input, calls Gemini
├── components/
│   └── QuestionCard.tsx    # Renders a single interview question
├── lib/
│   └── gemini.ts           # Gemini client, prompt logic, response parser
├── globals.css             # Design tokens and base styles
├── layout.tsx              # Root layout with metadata
└── page.tsx                # Main page — form, state machine, results
```

### Architecture notes

- **`app/lib/gemini.ts`** — All AI logic lives here: building the prompt, calling the SDK, and parsing the numbered-list response into typed objects. Isolated from the route handler so it can be tested independently.
- **`app/api/generate-questions/route.ts`** — Thin API layer. Validates the request, delegates to `gemini.ts`, and returns a consistent JSON response or error.
- **`app/page.tsx`** — Client component with a simple state machine: `idle → loading → success | error`. No external state library needed.

---

## Deploying to Vercel

1. Push to GitHub
2. Import the repo at [vercel.com](https://vercel.com)
3. Add `GEMINI_API_KEY` as an environment variable in the Vercel dashboard
4. Deploy — Vercel detects Next.js automatically

---

## Why Gemini 2.0 Flash?

- Fast response times (important for a live demo)
- Generous free tier for prototyping
- Strong instruction-following for structured text output
- Official Node.js SDK with TypeScript support

---

## What I'd improve with more time

- **Streaming responses** — stream tokens as they arrive for a snappier feel
- **Question categories** — let users pick focus areas (behavioural, technical, situational)
- **Copy to clipboard** — one-click export of generated questions
- **Rate limiting** — protect the API endpoint from abuse in production
- **Prompt caching** — cache repeated role queries to reduce latency and cost
# interview-gen
# interview-gen
