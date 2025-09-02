# Infinite Scroll Calendar (React + Vite + Tailwind)

Smooth, continuous, **infinite vertical scrolling** calendar with journal thumbnails. Clicking a thumbnail opens a **swipable card viewer** (keyboard + touch).

## Run
```bash
npm install
npm run dev
```
Open http://localhost:5173

## Build
```bash
npm run build
npm run preview
```

## Notion (optional)
Deploy `api/notion.js` as a serverless function on Vercel/Netlify and set env vars `NOTION_TOKEN`, `NOTION_DATABASE_ID`. On client, replace seed load in `App.jsx` with a fetch to `/api/notion` and map records to `{ id, imgUrl, rating, categories, dateObj, description }`.
