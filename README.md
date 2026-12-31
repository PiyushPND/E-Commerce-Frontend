# React + Vite

## ShopSmart AI with Google Gemini

Create a Gemini API key in [Google AI Studio](https://aistudio.google.com/apikey). Add `GEMINI_API_KEY` and optionally `GEMINI_MODEL` to your existing `.env` file. See `.env.example` for the variable names. The default model is `gemini-3.5-flash-lite`.

Run `npm run server` and `npm run dev` in separate terminals. Restart the server after changing `.env`. The Vite development server forwards `/api` requests to the backend on port 8787.

Gemini has its own usage limits and pricing. See [Gemini API pricing](https://ai.google.dev/gemini-api/docs/pricing) for current availability and costs.

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
