# Puff — Final Report Website

A single-page case-study site for **Puff**, a silent desk companion that helps people take better-timed breaks. Built with plain HTML, CSS, and JavaScript — no build step, no dependencies.

## 📁 Folder structure

```
puff-website/
├── index.html                  ← the whole site (home page + case study)
├── css/
│   └── style.css               ← warm color palette, layout, hover/scroll animations
├── js/
│   └── script.js                ← sidebar scroll-spy, smooth scroll, reveal animations
├── assets/
│   ├── images/
│   │   └── architecture-diagram.svg   ← downloadable system diagram
│   └── video/                   ← put your demo video file here
├── docs/
│   ├── milestone-3.pdf          ← already included
│   ├── milestone-4.pdf          ← already included
│   ├── m4-live-demo-script.pdf  ← already included
│   ├── milestone-1.pdf          ← ADD YOUR FILE HERE
│   └── milestone-2.pdf          ← ADD YOUR FILE HERE
└── README.md
```

## 🖼️ Replacing placeholders

The site currently shows dashed-border "placeholder" boxes anywhere a real photo or video belongs. Each placeholder names the exact file path it expects, e.g. `assets/images/puff-hero.jpg`.

**To swap a photo placeholder for a real image:**

1. Drop your image file into `assets/images/` using the filename shown in the placeholder (e.g. `puff-hero.jpg`).
2. In `index.html`, find the matching `<div class="placeholder ...">` block and replace it with:
   ```html
   <img src="assets/images/puff-hero.jpg" alt="Describe the photo here">
   ```

**To add the demo video**, place your video file in `assets/video/` (e.g. `puff-demo.mp4`), then in `index.html` find the video placeholder under `<section id="video">` and replace the placeholder `<div>` with:
```html
<video controls poster="assets/images/video-poster.jpg">
  <source src="assets/video/puff-demo.mp4" type="video/mp4">
  Your browser does not support the video tag.
</video>
```
If your video lives on YouTube/Vimeo instead, use an `<iframe>` embed in the same spot.

**To add Milestone 1 & 2 reports**, just drop PDFs named `milestone-1.pdf` and `milestone-2.pdf` into the `docs/` folder — the Appendix links already point there.

**To add your real Milestone 4 firmware/code**, open `index.html`, find the `<pre class="code-block">` block near the bottom (Appendix section), and replace its contents with your actual code.

## 🚀 Setting this up on GitHub

### 1. Create a new repository
1. Go to [github.com/new](https://github.com/new).
2. Name it something like `puff-final-report` (lowercase, no spaces).
3. Leave "Add a README" **unchecked** (you already have one here) and click **Create repository**.

### 2. Push these files to GitHub

Open a terminal, `cd` into this `puff-website` folder, then run:

```bash
git init
git add .
git commit -m "Initial commit: Puff final report website"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/puff-final-report.git
git push -u origin main
```

Replace `YOUR-USERNAME` and the repo name with your own.

> **No git installed, or prefer a GUI?** You can instead drag-and-drop every file/folder in this project directly into the GitHub web UI on your new repo's page ("uploading an existing file"), preserving the folder structure (`css/`, `js/`, `assets/`, `docs/`).

### 3. Turn on GitHub Pages
1. On your repo's GitHub page, go to **Settings → Pages** (left sidebar, under "Code and automation").
2. Under **Build and deployment → Source**, choose **Deploy from a branch**.
3. Under **Branch**, select `main` and folder `/ (root)`, then click **Save**.
4. Wait about 1–2 minutes. Refresh the Pages settings page — you'll see a green banner with your live URL:
   ```
   https://YOUR-USERNAME.github.io/puff-final-report/
   ```

### 4. Updating the live site later
Any time you edit files locally, just commit and push again:
```bash
git add .
git commit -m "Add real photos and video"
git push
```
GitHub Pages automatically redeploys within a minute or two of each push.

## 🎨 Design notes
- **Palette:** warm cream background with yellow, orange, and deep-brown accents (see CSS variables at the top of `css/style.css` — change them there to retheme the whole site at once).
- **Navigation:** a fixed left sidebar lists every section and highlights the one currently in view as you scroll (scroll-spy, via `IntersectionObserver` in `js/script.js`). On narrow/mobile screens it collapses into a hamburger menu.
- **Micro-interactions:** buttons lift and darken on hover, feature/stat cards lift with a soft shadow, nav links slide and glow when active, and sections fade/slide into view as you scroll down.
- **Fonts:** [Fraunces](https://fonts.google.com/specimen/Fraunces) (serif, warm display type) for headings, [Inter](https://fonts.google.com/specimen/Inter) for body text — both loaded free from Google Fonts.

## ✅ Before you consider this "done"
- [ ] Replace all photo/video placeholders with real assets
- [ ] Add `milestone-1.pdf` and `milestone-2.pdf` to `docs/`
- [ ] Replace the placeholder code block in the Appendix with your actual M4 firmware
- [ ] Double-check every teammate's name is spelled correctly in the hero and footer
- [ ] Test the live GitHub Pages link on both desktop and mobile
