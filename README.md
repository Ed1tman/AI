# imaginai

A polished OpenAI-powered text-to-image web app built with Next.js.

## Run locally

```bash
npm install
cp .env.example .env.local
```

Add a valid OpenAI API key to `.env.local`, then start the app:

```bash
npm run dev
```

Open `http://localhost:3000`.

## Deploy

Deploy to Vercel and add `OPENAI_API_KEY` in the project environment settings.

The key is only used by the server-side API route and is never exposed to the browser.
