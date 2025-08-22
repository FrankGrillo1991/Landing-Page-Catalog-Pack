# Landing Page Starter – Client Handoff

## Preview locally
1) Install a local server if needed: `npm i -g serve`
2) Run: `serve . -p 5173`
3) Open http://localhost:5173

## Where to edit
- Text & layout: `index.html`
- Colors & spacing: `styles.css` (change `--brand`)
- Modal/video & simple form: `script.js`

## Minify (Premium package)
- CSS: `npx cleancss -o styles.min.css styles.css`
- JS: `npx esbuild script.js --bundle --minify --outfile=script.min.js`

## Deploy
- **GitHub Pages:** Push repo → Settings → Pages → Branch `main` → `/root`
- **Netlify:** New site → Deploy manually → drag the folder → use the provided URL
