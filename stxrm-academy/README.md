# Stxrm Academy

Professional League of Legends coaching website.

## Project structure

```
stxrm-academy/
├── index.html          ← Landing page (hero, pricing, carousel)
├── about.html          ← About / bio page
├── courses.html        ← Courses & tools page
├── assets/
│   ├── css/
│   │   └── style.css   ← All styles + CSS variables
│   ├── js/
│   │   ├── data.js     ← ✏️  Edit this to update copy, prices, player cards
│   │   ├── pricing.js  ← Audience switcher logic
│   │   └── carousel.js ← 3D spinning carousel logic
│   └── images/
│       ├── logo.svg    ← Drop your logo here
│       └── avatars/    ← Player card photos (JPG/PNG, square, ~200×200px)
└── README.md
```

## Quick edits (no coding needed)

All content lives in `assets/js/data.js`:

- **Pricing** — change `price`, `per`, `was`, `features` in each `AUDIENCES` object
- **Stats** — update the `stats` array in each audience
- **Player cards** — edit the `PLAYERS` array; add a photo path to `photo: ''`
- **Hero copy** — edit `name`, `sub`, `cta1`, `cta2` per audience

## Local development

1. Install [VS Code](https://code.visualstudio.com/)
2. Install the **Live Server** extension (Ritwick Dey)
3. Open this folder in VS Code
4. Right-click `index.html` → **Open with Live Server**
5. Changes save and refresh automatically

## Deploying to Vercel

1. Push this repo to GitHub
2. Go to [vercel.com](https://vercel.com) → Import Git Repository
3. Select this repo — no build settings needed (static site)
4. Click Deploy — you get a live URL instantly
5. Add your custom domain in Vercel → Settings → Domains

## Adding your Discord invite

Replace `YOUR_INVITE` in all HTML files with your actual Discord invite code.

## Font note

The site uses **Helvetica LT Pro Roman** if installed on the visitor's system,
falling back to Helvetica Neue → Helvetica → Arial. If you have a licensed
web font file (.woff2), drop it in `assets/css/fonts/` and update the
`@font-face` src in `style.css`.
