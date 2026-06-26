# MOA Studio — YOYO Philippines

Internal tool for generating, storing, and downloading KOL Memorandum of Agreement documents.

---

## Deploy to Vercel (5 minutes)

### Option A — GitHub + Vercel (recommended, auto-deploys on every update)

1. **Create a GitHub repo**
   - Go to [github.com](https://github.com) → New repository → name it `moa-studio`
   - Keep it private

2. **Push this folder**
   ```bash
   cd moa-studio
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/YOUR_USERNAME/moa-studio.git
   git push -u origin main
   ```

3. **Deploy on Vercel**
   - Go to [vercel.com](https://vercel.com) → Add New Project
   - Import your `moa-studio` GitHub repo
   - Framework: **Vite** (auto-detected)
   - Build command: `npm run build`
   - Output directory: `dist`
   - Click **Deploy**

4. **Your URL**
   - Vercel gives you: `moa-studio-xxx.vercel.app`
   - To use a custom domain (e.g. `moa.yoyoph.com`):
     - Vercel dashboard → Settings → Domains → Add domain
     - Add a CNAME record in your DNS pointing to `cname.vercel-dns.com`

---

### Option B — Vercel CLI (deploy directly, no GitHub needed)

```bash
# Install Vercel CLI
npm install -g vercel

# Inside the moa-studio folder
cd moa-studio
npm install
vercel

# Follow prompts — it will give you a live URL instantly
```

---

## Run locally

```bash
cd moa-studio
npm install
npm run dev
# Opens at http://localhost:5173
```

## Build for production

```bash
npm run build
# Output in /dist folder
```

---

## Update the app

Edit `src/App.jsx` and push to GitHub — Vercel auto-redeploys in ~30 seconds.

---

## PDF downloads (in production)

When deployed to Vercel, the **Save as PDF** button opens the document in a new browser tab and auto-triggers the print dialog. Choose **Save as PDF** as the destination. This works natively in Chrome, Edge, and Firefox.
