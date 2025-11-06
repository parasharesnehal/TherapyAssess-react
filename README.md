# TherapyAssess - React wrapper (preserves original site)

What I did:
- Unzipped your uploaded `TherapyAssess.zip` and placed the entire original site inside `public/original_site/` so it's preserved *exactly as it was*.
- Created a minimal React (Vite) project that loads the original site's `index.html` inside a full-page iframe.
- This gives you a pure React project scaffold while keeping the original site unchanged and immediately available.

How to run:
1. `cd TherapyAssess-react`
2. `npm install`
3. `npm run dev`
4. Open the dev server (usually http://localhost:5173). The app shows the original site inside an iframe.

Notes:
- I intentionally preserved all original files unchanged in `public/original_site/`.
- If you want the original pages converted into React components (JSX) instead of being loaded in an iframe, tell me and I will start converting individual pages into React components.
- The generated project uses Vite (fast dev server). You can switch to CRA if you prefer.

Contents of the generated project:
["public", "src", "index.html", "package.json"]
