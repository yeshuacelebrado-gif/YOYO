# MOA Studio — Handoff Instructions for Colleague

## What this is
A Vite + React web app that generates YOYO Philippines MOA documents.
Built for Althea. Your job is to deploy it to Vercel so it has a live URL.

---

## How to deploy (step by step)

### Step 1 — Upload to GitHub

1. Go to github.com and log in (or create a free account)
2. Click the **+** icon → **New repository**
3. Name it: `moa-studio`
4. Set to **Private**
5. Click **Create repository**
6. On the next page, click **"uploading an existing file"**
7. Unzip the `moa-studio-DEPLOY.zip` file you received
8. Open the unzipped folder — you'll see these files directly inside:
   ```
   index.html
   package.json
   vite.config.js
   vercel.json
   .gitignore
   README.md
   src/
   public/
   ```
9. Select ALL of them and drag into the GitHub upload area
10. Scroll down → click **Commit changes**

✅ Check: on your GitHub repo page you should see `package.json` at the ROOT level
   (not inside any subfolder). If you see a folder called `moa-studio`, you went
   one level too deep — delete the repo and try again from inside the folder.

---

### Step 2 — Deploy on Vercel

1. Go to vercel.com → log in
2. Click **Add New Project**
3. Click **Continue with GitHub** → authorize if needed
4. Find `moa-studio` in the list → click **Import**
5. Vercel will auto-detect Vite. Confirm these settings:
   - Framework Preset: **Vite**
   - Build Command: `npm run build`
   - Output Directory: `dist`
6. Click **Deploy**
7. Wait ~60 seconds → you get a live URL like `moa-studio-xxx.vercel.app`

---

### Step 3 — Share the URL with Althea
Send her the Vercel URL. She can also connect a custom domain later in
Vercel → Settings → Domains.

---

## If the build fails

The most common error is `Could not read package.json`.
This means the files are one folder too deep in GitHub (Step 1 note above).

Fix: delete the GitHub repo, re-create it, and this time drag the FILES
inside the unzipped folder — not the folder itself.

---

## If you want to make changes to the app later

The source code is in `src/App.jsx` — that's the entire application.
Edit it, push to GitHub, and Vercel will automatically redeploy.

---

## Tech stack (for reference)
- React 18 + Vite 5
- No backend, no database — fully client-side
- All MOA data is in-memory (resets on refresh)
- DOCX generation: pure browser JS (custom ZIP builder)
- PDF: opens print-ready HTML tab → user saves as PDF
- YOYO logo is embedded as base64 (no external assets needed)
