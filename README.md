# Christmas Game Night

Offline-friendly host app for Christmas Cash, trivia, and more.

## First-time setup (Command Prompt)

```cmd
cd C:\Users\nesmi\Documents\christmasgamenight
npm install
```

## Run on game night

```cmd
cd C:\Users\nesmi\Documents\christmasgamenight
npm run dev
```

Open the URL shown (usually `http://localhost:5173`). Mirror your laptop to the TV.

## Build for offline use without the dev server

```cmd
npm run build
npm run preview
```

Or open `dist/index.html` after a build (Vite sets relative paths).

## Edit trivia

- Night 1: `src/data/night1.js`
- Night 2: `src/data/night2.js`
- Cash per correct answer: `src/state.js` → `REWARDS.triviaCorrect`
