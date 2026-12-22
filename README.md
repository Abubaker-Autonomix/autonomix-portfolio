# Abubaker Maqsood — Portfolio Website

A single-page personal portfolio for Abubaker Maqsood (Agentic AI Developer | Automation & ERP Engineer)
with scroll-driven motion: letter and word reveals,
rolling-digit counters, a velocity-reactive marquee, parallax, magnetic buttons
and a custom cursor. Plain HTML, CSS and JavaScript — no build step.

## Run locally

Requires [Node.js](https://nodejs.org) 18+.

```bash
npm start
```

Open http://localhost:3000 (set the `PORT` environment variable to change it).

## Structure

```
AB-portfolio/
├── public/                 # Everything served to the browser
│   ├── index.html          # Homepage
│   ├── work.html, services.html, about.html, contact.html   # Menu pages
│   │                       # (about.html includes the story, contact.html the FAQ)
│   ├── appointment-agent.html  # Project page
│   ├── story.html          # Only forwards old links to about.html#story
│   └── assets/
│       ├── css/style.css   # Styles
│       ├── js/main.js      # Animations and interactions
│       ├── images/         # Put photos here
│       └── fonts/          # Self-hosted fonts (optional)
├── docs/                   # Notes and design docs
├── server.js               # Minimal static server for local use
├── package.json
└── README.md
```

## Customising

- **Name and copy:** edit `public/index.html`. Work, services, about and
  contact also have their own page, so change shared text in both files.
- **Colors and spacing:** CSS variables at the top of `assets/css/style.css`.
- **Images:** hero cards and the About portrait are CSS gradients; replace them
  with `<img>` tags or `background-image` rules using files in `assets/images/`.
- **Placeholders:** copy that is not final is marked with `[[TOKENS]]`. Sections on services.html
  tagged `pf-sample` hold sample data; replace it before publishing.
- **Contact form and newsletter:** both arrive by email through Formspree (endpoint in `main.js`).

## Notes

Inter loads from Google Fonts; self-host it in `assets/fonts/` for offline use.
Animations are disabled when the visitor has "reduce motion" enabled.
