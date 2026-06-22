# Crystal Lab Simulator

Virtual **4M Crystal Growing Kit** with synced voice guide, 7 experiments, and interactive growth simulation.

## Play online (no install)

Once published to GitHub Pages, anyone can open:

```
https://YOUR_USERNAME.github.io/crystal-lab-simulator/
```

No download required — runs in Chrome, Edge, or Firefox.

## Install on Android (PWA — easiest)

This is a **Progressive Web App**. On Android:

1. Open the GitHub Pages URL in **Chrome**
2. Tap **Install app** (banner at bottom), or
3. Menu **⋮** → **Install app** / **Add to Home screen**
4. The app opens fullscreen, works offline after first visit

## Publish to GitHub Pages

### 1. Push this folder to GitHub

```bash
cd crystal-lab-simulator
git init
git add .
git commit -m "Crystal Lab Simulator"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/crystal-lab-simulator.git
git push -u origin main
```

### 2. Enable GitHub Pages (required — do this BEFORE the workflow can succeed)

1. Open **https://github.com/sarritesh/crystal-lab-simulator/settings/pages**
2. Under **Build and deployment** → **Source**, click the dropdown (it may say "Deploy from a branch")
3. Select **GitHub Actions** (not "Deploy from a branch")
4. If asked to approve/create a `github-pages` environment, click **Approve** or **Configure**

> **If you skip this step**, the workflow fails with:
> `Get Pages site failed` / `Not Found`

### 3. Re-run the workflow

1. Go to **Actions** tab → click the failed **Deploy to GitHub Pages** run
2. Click **Re-run all jobs** (top right)
3. Wait until you see a green checkmark (~1 minute)
4. Visit **https://sarritesh.github.io/crystal-lab-simulator/**

### 3. Share the link

Anyone with the URL can play or install — no account needed.

## Build a native Android APK (optional)

For a shareable `.apk` file (sideload or Play Store), use **Capacitor**:

### Requirements

- [Node.js](https://nodejs.org/) 18+
- [Android Studio](https://developer.android.com/studio) with Android SDK
- Python 3 (for icon generation)

### Steps

```bash
cd crystal-lab-simulator
python generate_icons.py
npm install @capacitor/core @capacitor/cli @capacitor/android
npx cap add android
npx cap sync android
npx cap open android
```

In Android Studio:

1. **Build** → **Build Bundle(s) / APK(s)** → **Build APK(s)**
2. APK location: `android/app/build/outputs/apk/debug/app-debug.apk`
3. Share the APK — users enable **Install unknown apps** to sideload

### Release build (Play Store)

```bash
# In Android Studio: Build → Generate Signed Bundle / APK
```

## Run locally

```bash
# Option A: open directly
# Double-click index.html (voice works best in Chrome)

# Option B: local server
python -m http.server 3000
# Open http://localhost:3000
```

## Project structure

| File | Purpose |
|------|---------|
| `index.html` | Main app UI |
| `app.js` | Crystal simulation & synced growth |
| `narrator.js` | Voice guide (Web Speech API) |
| `pwa.js` | Install prompt & service worker |
| `sw.js` | Offline caching |
| `manifest.json` | PWA / Android install metadata |
| `capacitor.config.json` | Native Android wrapper config |

## Notes

- **Voice guide** uses the browser's built-in speech — Chrome on Android recommended
- **Offline mode** works after first load (cached assets; Google Fonts need network once)
- **GitHub Pages** hosts the app for free — no server costs