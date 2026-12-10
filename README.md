# AAYUSH_ACHARYA_OS

[![Live Site](https://img.shields.io/badge/Live_Site-aayush.com.au-22C55E?style=for-the-badge)](https://aayush.com.au)
[![Hosted on GitHub Pages](https://img.shields.io/badge/Hosted-GitHub_Pages-2ea44f?style=for-the-badge&logo=github)](https://pages.github.com/)
[![Built with](https://img.shields.io/badge/Built_with-HTML_CSS_JS-adc6ff?style=for-the-badge)](#)

A terminal-aesthetic personal portfolio and digital hub. Styled as an OS-themed interface — `AAYUSH_ACHARYA_OS` — it presents my professional profile in a `fastfetch`-inspired layout, links to all active sub-domains, and routes visitors to the right destination depending on what they need.

---

## Ecosystem

This repository is the root. All other properties branch off it:

| Sub-domain | Purpose |
|---|---|
| [projects.aayush.com.au](https://projects.aayush.com.au) | Enterprise IT lab builds — M365, Azure AD, VLAN, DNS |
| [kb.aayush.com.au](https://kb.aayush.com.au) | 153-article IT troubleshooting knowledge base |
| [pwcstock.aayush.com.au](https://pwcstock.aayush.com.au) | Live stock operations system — in active daily use |
| [uni.aayush.com.au](https://uni.aayush.com.au) | BCA coursework portal — Manipal University Jaipur |
| [aws.aayush.com.au](https://aws.aayush.com.au) | Aayush Web Services — local Sydney web development studio |

---

## Tech Stack

| Layer | Technology |
|---|---|
| Structure | HTML5 — semantic, no frameworks |
| Styling | CSS3 + Tailwind CDN — terminal OS design system |
| Logic | Vanilla JavaScript — games, form handling, uptime counter |
| Fonts | JetBrains Mono · Material Symbols |
| Hosting | GitHub Pages |
| DNS | GoDaddy — CNAME routing across all sub-domains |

---

## Structure

```text
aayush/
├── index.html          # Main portfolio — all sections in a single page
├── arcade.html         # Interactive arcade & mini-games view
├── iso_office.html     # Isometric office interactive view
├── css/
│   └── style.css       # Custom styles — glass panels, ticker, game cards, forms
├── js/
│   ├── script.js       # Games, uptime counter, contact form, mouse glow
│   ├── floor-ops.js    # Isometric office interactions
│   └── os-shell.js     # Shared Cmd+K command palette & OS ecosystem shell
├── assets/
│   ├── images/         # Profile photo, favicon
│   └── pdfs/           # Certification documents
├── STYLE.md            # Ecosystem design & token specification
└── CNAME               # Custom domain mapping → aayush.com.au
```

---

## Sections

- **Hero** — `fastfetch`-style terminal with pixel `Aa` art, tech stack info, and profile photo
- **Skills & Certifications** — skills grid, proficiency bars, cert vault with PDF links
- **Deployed Services** — links to all active sub-domains
- **Technical Builds & Labs** — project cards with real deployment details
- **Education** — timeline of BCA degree, Microsoft certs, and industry credentials
- **Establish Connection** — contact form (Formspree), copyable contact details
- **Game Room** — Speed Grid and Tech Memory with a live terminal log sidebar

---

## Contact

**aayush.acharya@outlook.com.au** · [linkedin.com/in/aayushacharya](https://linkedin.com/in/aayushacharya) · [github.com/hi-its-aayush](https://github.com/hi-its-aayush)
