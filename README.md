# The Visual Atelier — Portfolio Site

A one-page portfolio site for **Jerk T. Villamor**, Ecommerce Creative Designer (AI product visuals & ad creatives). Built as plain HTML/CSS/JS — no build step, no framework, no dependencies to install. Just open it or push it to GitHub Pages.

## What's in here

```
.
├── index.html          → all 14 sections of the site
├── css/
│   └── style.css       → design tokens, layout, components, responsive rules
├── js/
│   └── main.js          → nav behavior, scroll reveals, workflow stepper, before/after slider
└── README.md
```

There is no `package.json`, no build tool, and no server required. The fonts (Fraunces, Inter, IBM Plex Mono) load from Google Fonts via a `<link>` in `index.html`.

## Preview it locally

Just open `index.html` in a browser, or run a tiny local server (recommended, so relative paths behave exactly like they will on GitHub Pages):

```bash
cd visual-atelier
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Put it on GitHub

This folder is already a git repository with one commit sitting on `main`, so you can skip straight to connecting it to GitHub:

1. Create a new, empty repository on GitHub (don't initialize it with a README — this folder already has one).
2. From inside this folder:
   ```bash
   git remote add origin https://github.com/<your-username>/<your-repo>.git
   git push -u origin main
   ```
3. To host it for free with **GitHub Pages**: go to the repo's **Settings → Pages**, set the source to the `main` branch and `/ (root)` folder, save, and GitHub will give you a live URL in a minute or two.

(If you'd rather start a fresh history, delete the `.git` folder and run `git init`, `git add .`, `git commit -m "Initial commit"`, `git branch -M main` instead.)

## Adding your real images

Every image on the site right now is a placeholder — a soft gradient "plate" with a thin proofing frame, generated entirely in CSS. There are no real photos in this build, since none were supplied. They live in:

- The visual preview grid (just below the hero)
- The personal photo (Personal Introduction section)
- The before/after editing module
- The four work-category blocks near the bottom

To swap a placeholder for a real image, find the `<div class="plate ...">` you want to replace and swap it for a normal image tag, for example:

```html
<!-- before -->
<div class="plate plate--tone2 plate--wide reveal" data-reveal data-crop>
  <span class="plate__tag">Hero</span>
</div>

<!-- after -->
<div class="plate-img reveal" data-reveal data-crop>
  <img src="assets/images/hero-shot.jpg" alt="AI-assisted ecommerce hero image of a skincare bottle on a marble surface">
  <span class="plate__tag">Hero</span>
</div>
```

Then add this small rule to `css/style.css` so your real photo crops nicely to the same frame — actually, don't: it's already there, ready and waiting (`.plate-img`), so the snippet above works as-is the moment you swap it in.

Keep writing real, functional alt text for every photo you add (what the image actually shows), the same way the placeholder format tags (`1:1`, `Listing`, `Ad`, etc.) describe what each tile is for. Put your image files in `assets/images/`.

## Customizing

Everything visual is driven by CSS variables at the top of `css/style.css`:

```css
:root{
  --ink-black:      #11100E;
  --deep-charcoal:  #171512;
  --warm-graphite:  #24211D;
  --warm-ivory:     #F3EEE6;
  --soft-white:     #FFFCF7;
  --stone-gray:     #C9BFB2;
  --muted-bronze:   #9A7A4E;
  --soft-beige:     #C7A978;
  --font-display: 'Fraunces', ...;
  --font-body: 'Inter', ...;
  --font-mono: 'IBM Plex Mono', ...;
}
```

Change a value once here and it updates everywhere it's used.

The contact details (email, phone, Google Drive portfolio link) live near the bottom of `index.html` in the `#contact` section — search for `jerktvillamor@gmail.com` if you need to update them.

## Notes on behavior

- Respects `prefers-reduced-motion`: scroll reveals and the hero scroll-cue animation turn off automatically for people who have that setting on.
- The "Tools & Workflow" stepper is scroll-driven on screens ≥900px (a sticky panel on the right tracks whatever step is in view on the left); on narrower screens it falls back to a plain vertical list with full descriptions, no JavaScript-dependent content is hidden.
- The before/after slider in "AI-Powered Image Editing & Enhancements" works with the range input (keyboard-accessible) and by dragging directly on the image.
