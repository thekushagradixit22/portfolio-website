# Portfolio Website

A clean, enterprise-grade personal portfolio built with **React**, **Vite**, and **Tailwind CSS**.

## 1. Project structure

```
portfolio-website/
├── index.html                 # Page shell, fonts, meta tags / SEO
├── tailwind.config.js         # Design tokens: colors, fonts, shadows, animation
├── src/
│   ├── siteData.js            # ⭐ ALL editable text/links live here
│   ├── index.css              # Tailwind imports + small global styles
│   ├── App.jsx                # Assembles the sections in order
│   └── components/
│       ├── Navbar.jsx
│       ├── Hero.jsx
│       ├── About.jsx
│       ├── Skills.jsx
│       ├── Projects.jsx
│       ├── Contact.jsx
│       └── Footer.jsx
└── public/
    └── favicon.svg
```

## 2. Run it locally

Requires [Node.js](https://nodejs.org) 18+.

```bash
npm install
npm run dev
```

Open the URL Vite prints (usually `http://localhost:5173`).

## 3. How to update the text

Almost everything on the site — the headline, bio, skills, project descriptions,
tech tags, social links, email — is defined in **`src/siteData.js`**. Open that
file and edit the values directly; you should not need to touch the JSX in
`src/components/` just to change copy.

A few specific things to update before you launch:

- **Name & initials**: `profile` object in `siteData.js`
- **Project GitHub/live links**: `githubUrl` / `liveUrl` in the `projects.items`
  array — currently placeholders (`your-username`)
- **Social links & email**: `contact.socials` and `contact.email`
- **Page title / meta description / favicon**: top of `index.html`

## 4. How to swap placeholder images

The current design intentionally uses no photography (SVG icons + a code-style
node-graph illustration) so there's nothing to break on a fresh clone. If you'd
like to add a headshot or project screenshots:

1. Drop image files into `public/` (e.g. `public/headshot.jpg`).
2. Reference them in a component with a root-relative path:
   ```jsx
   <img src="/headshot.jpg" alt="Alex Chen" className="rounded-full w-32 h-32 object-cover" />
   ```
3. For project screenshots, add an `image: "/projects/trading-app.png"` field
   to the relevant entry in `siteData.js`, then render it inside the card in
   `Projects.jsx`.

## 5. Wiring up the contact form

The form in `Contact.jsx` currently logs submissions to the console and shows
a local confirmation message — there is no backend yet. To make it actually
send you email, pick one:

- **[Formspree](https://formspree.io)** (fastest): create a form, then replace
  the `handleSubmit` body with a `fetch()` POST to your Formspree endpoint.
- **[EmailJS](https://www.emailjs.com)**: call `emailjs.send()` inside
  `handleSubmit` with your service/template IDs.
- **Your own API**: POST the `form` state to a backend route you control.

The exact spot to edit is marked with a `TODO` comment inside
`src/components/Contact.jsx`.

## 6. Customizing the design

All colors, fonts, shadows, and the subtle animations are defined as tokens in
`tailwind.config.js`:

- `colors.accent` — primary blue (buttons, links, highlights)
- `colors.signal` — secondary teal (tech-stack tags)
- `colors.ink` — near-black navy (headings, dark sections)
- `fontFamily.sans` / `fontFamily.mono` — Inter for body/display, JetBrains
  Mono for the code-style labels ("// 01_about", tags, stats)

Change a value once in this file and it updates everywhere it's used.

## 7. Deployment

This is a static site after `npm run build` — you can host it almost anywhere
for free. Two of the simplest options:

### Vercel
```bash
npm install -g vercel
vercel
```
Follow the prompts (framework preset: Vite). Every subsequent `vercel --prod`
redeploys.

### Netlify
```bash
npm run build
```
Then drag-and-drop the generated `dist/` folder onto
[app.netlify.com/drop](https://app.netlify.com/drop), or connect your GitHub
repo in the Netlify dashboard with:
- **Build command**: `npm run build`
- **Publish directory**: `dist`

### GitHub Pages
```bash
npm run build
```
Push the contents of `dist/` to a `gh-pages` branch (or use the
`gh-pages` npm package) and enable Pages in your repo settings.

## 8. Tech stack

- [React 18](https://react.dev)
- [Vite](https://vitejs.dev) — dev server & build tool
- [Tailwind CSS](https://tailwindcss.com) — styling
- [lucide-react](https://lucide.dev) — icons
