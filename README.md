# 🌸 Feminine Practice App

Your personal daily practice tracker — built as a PWA (Progressive Web App).

---

## Deploy to Vercel (5 minutes)

### Step 1 — Upload to GitHub
1. Go to github.com → New repository
2. Name it: `feminine-practice`
3. Upload all these files (drag and drop)

### Step 2 — Deploy on Vercel
1. Go to vercel.com → "Add New Project"
2. Import your `feminine-practice` GitHub repo
3. Vercel auto-detects Create React App — just click **Deploy**
4. Done! You'll get a URL like: `feminine-practice.vercel.app`

---

## Add to Your iPhone Home Screen

1. Open the Vercel URL in **Safari** (must be Safari, not Chrome)
2. Tap the **Share** button (box with arrow pointing up)
3. Scroll down → tap **"Add to Home Screen"**
4. Tap **"Add"**

Your app now lives on your home screen with a custom icon, opens full screen like a real app, and works offline. 🌸

---

## Your data
All data is saved locally on your device (localStorage). It stays private — nothing is sent to any server.

---

## Files in this project
```
feminine-app/
├── public/
│   ├── index.html        ← PWA shell with iPhone meta tags
│   ├── manifest.json     ← App name, icon, colors
│   ├── service-worker.js ← Offline support
│   ├── icon-192.png      ← App icon (home screen)
│   └── icon-512.png      ← App icon (large)
├── src/
│   ├── index.js          ← Entry point + SW registration
│   └── App.jsx           ← Your full tracker app
├── package.json
└── vercel.json
```
