# VerbaLink - Multi-Language Translator

Type or speak in English and get translations in several languages at once.

![Screenshot](./screenshot.png)

**Live demo:** _add your Netlify/Vercel link here_

## Features
- Text input or voice input (Web Speech API, works best in Chrome and Edge)
- Pick the languages to translate into
- All translations requested in parallel with `Promise.all`
- One result card per language with a Copy button
- Loading and error states; one failed language doesn't break the rest
- Responsive layout, light and dark mode

## Tech
React 18, Vite, Web Speech API, MyMemory Translation API (no key, free daily limit)

## Run locally
```bash
npm install
npm run dev
```

## Deploy
Build command `npm run build`, output directory `dist` (Netlify or Vercel).
