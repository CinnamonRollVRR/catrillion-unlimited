# Krillion Unlimited

An endless underwater rare-answer trivia game with a fish companion, animated ocean, answer retries, rarity tiers, and local score tracking.

## AI answer generation and autocorrect

The game can ask the server-side `/api/answers` function for additional answer candidates. It also autocorrects a clear, close typo to a unique accepted answer. AI keys are kept on the server, never in the browser.

GitHub Pages is static hosting and cannot run this API function. To enable AI answers, deploy the repository to Vercel and add `OPENAI_API_KEY` under the Vercel project's **Settings → Environment Variables**. The built-in answer bank and typo autocorrect continue to work without the AI service.

## Play

Open `index.html` locally or enable GitHub Pages from **Settings → Pages**, selecting branch `main` and folder `/(root)`.
