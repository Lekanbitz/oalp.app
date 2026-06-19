# Olalekan & Akinsola LP — Practice Management App
## Deployment Guide (Vercel — Zero Configuration)

---

### What's in this folder

```
oalp-app/
├── api/
│   └── draft.js          ← Secure serverless function (your API key lives here)
├── src/
│   ├── main.jsx          ← React entry point
│   └── App.jsx           ← Full application
├── public/
│   └── favicon.svg
├── index.html
├── package.json
├── vite.config.js
└── vercel.json
```

---

### Step 1 — Get your Anthropic API key

1. Go to https://console.anthropic.com
2. Click **API Keys** → **Create Key**
3. Copy it — you'll need it in Step 4

---

### Step 2 — Upload to GitHub

1. Go to https://github.com and create a free account if you don't have one
2. Click **New repository** → name it `oalp-practice-app` → **Create**
3. Upload all files from this folder by dragging them into the GitHub interface
   - Make sure the `api/` folder and `src/` folder are included

---

### Step 3 — Deploy to Vercel

1. Go to https://vercel.com and sign up with your GitHub account
2. Click **Add New Project**
3. Select your `oalp-practice-app` repository
4. Under **Framework Preset**, select **Vite**
5. Leave all other settings as default
6. Click **Deploy**

---

### Step 4 — Add your API key (IMPORTANT)

After deployment:

1. In Vercel, open your project → **Settings** → **Environment Variables**
2. Click **Add New**
3. Name: `ANTHROPIC_API_KEY`
4. Value: paste your Anthropic API key
5. Click **Save**
6. Go to **Deployments** → click the three dots on your latest deployment → **Redeploy**

Your API key is now stored securely on Vercel's servers — it is never visible to anyone visiting the site.

---

### Step 5 — Set a custom domain (optional)

1. In Vercel → **Settings** → **Domains**
2. Add your domain e.g. `app.oalp.com.ng`
3. Follow the DNS instructions Vercel gives you
4. For a `.com.ng` domain, register at WhoGoHost (https://whogohost.com) or Web4Africa (https://web4africa.com)

---

### Local development (optional)

If you want to test on your laptop before deploying:

```bash
# Install Node.js from https://nodejs.org first, then:
npm install
npm install -g vercel
vercel dev       # runs app + API routes locally
```

Create a `.env.local` file in the root:
```
ANTHROPIC_API_KEY=your_key_here
```

---

### Support

Built by Claude for Olalekan & Akinsola LP — Lagos · Ogun · Federal
