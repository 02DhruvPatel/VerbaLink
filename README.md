# VerbaLink - Multi-Language Translator

Type or speak in English and get translations in several languages at once.

Live link: https://verbalink.netlify.app/

## Features

- Text input or voice input (Web Speech API, works best in Chrome and Edge)
- Pick the languages to translate into
- All translations requested in parallel with `Promise.all`
- One result card per language with a Copy button
- Loading and error states; one failed language doesn't break the rest
- Responsive layout, light and dark mode
- Voice input uses the Web Speech API and works in Chrome and Edge (Brave and Firefox don't support it)

## Tech

React 18, Vite, Web Speech API, MyMemory Translation API (no key, free daily limit)

## Run locally

```bash
npm install
npm run dev
```
