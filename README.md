# Deepak Kumar — Developer Portfolio

A clean, responsive developer portfolio built with **pure HTML5, CSS3, and Vanilla JavaScript** — zero frameworks, zero build tools, and full code control right inside **VS Code**.

## Folder Structure

```text
deepak-kumar-portfolio/
├── index.html       # Semantic page layout and sections
├── css/
│   └── style.css    # Theme colors (:root), light/dark mode, and responsive design
├── js/
│   ├── data.js      # Single place to edit profile, skills, projects, and certs
│   └── main.js      # Interactive logic (filters, modal, theme toggle, contact form)
├── assets/
│   └── README.md    # How to add your profile photo and resume PDF
└── README.md
```

## Open & Edit in VS Code

1. Open VS Code.
2. Click **File → Open Folder…** and select `deepak-kumar-portfolio` (or run `code .` in the folder terminal).
3. Install the **Live Server** extension (`ritwickdey.LiveServer`), right-click `index.html`, and select **Open with Live Server**.
   - Alternatively, you can double-click `index.html` to open it directly in any browser.

## Quick Customization Guide

- **Update text, projects, skills, certifications, or links:** Edit [`js/data.js`](js/data.js). Everything renders automatically from that file.
- **Add your GitHub / Live Demo URLs:** Fill in `githubUrl` and `liveUrl` inside each project object in `js/data.js`.
- **Add your profile photo:** Drop `profile.jpg` into `assets/`, then uncomment the `<img>` tag inside `.profile-identity` in `index.html`.
- **Change colors or fonts:** Edit the CSS variables inside `:root` and `[data-theme="dark"]` at the top of `css/style.css`.
- **Connect a live backend for the contact form (optional):** Replace the `mailto:` handler in `js/main.js` with a form service like Formspree or Web3Forms when ready.

## Features Included

- Light / Dark theme toggle (saved in `localStorage`)
- Active-section sticky navbar + mobile menu + scroll progress bar
- Typing role rotator in the hero section
- Interactive filter tabs for **Skills**, **Projects**, and **Certifications**
- Clickable **Project Details modal** (with keyboard `Escape` support)
- One-click copy-to-clipboard buttons for email and phone with toast feedback
- Client-side validated contact form that opens a pre-filled email draft
- Subtle scroll-reveal animations respecting `prefers-reduced-motion`

## Free Deployment (GitHub Pages)

1. Create a new repository on GitHub (for example, `deepak-kumar-portfolio`).
2. Push this folder's contents to the `main` branch.
3. In the repository, go to **Settings → Pages → Build and deployment**.
4. Set **Source** to **Deploy from a branch**, select `main` and `/ (root)`, and click **Save**.
5. Your live portfolio URL will be available in a couple of minutes.
