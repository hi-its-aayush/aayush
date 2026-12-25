# AAYUSH_ACHARYA_OS

[![Live Site](https://img.shields.io/badge/Live_Site-aayush.com.au-22C55E?style=for-the-badge)](https://aayush.com.au)
[![Hosted on GitHub Pages](https://img.shields.io/badge/Hosted-GitHub_Pages-181717?style=for-the-badge&logo=github)](https://pages.github.com/)
[![Built with](https://img.shields.io/badge/Built_with-HTML_CSS_JS-adc6ff?style=for-the-badge)](#tech-stack)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue?style=for-the-badge)](LICENSE)

A terminal-aesthetic personal portfolio and digital hub styled as an OS-inspired interface (`AAYUSH_ACHARYA_OS`). It presents my professional IT profile in a `fastfetch`-inspired layout, links to all active subdomains, and includes interactive arcade and isometric office views.

---

## Ecosystem

This repository is the root hub of the `aayush.com.au` ecosystem:

| Property | Purpose |
|---|---|
| [projects.aayush.com.au](https://projects.aayush.com.au) | Enterprise IT lab builds — M365, Entra ID, Intune, VLAN, DNS |
| [kb.aayush.com.au](https://kb.aayush.com.au) | 153-article L1/L2 IT troubleshooting knowledge base |
| [job-prep.aayush.com.au](https://job-prep.aayush.com.au) | Interactive IT support interview & revision guide |
| [pwcstock.aayush.com.au](https://pwcstock.aayush.com.au) | Live beverage inventory & stock operations portal |
| [uni.aayush.com.au](https://uni.aayush.com.au) | BCA coursework portal — Manipal University Jaipur |
| [acws.com.au](https://acws.com.au) | Aayush Creative Web Studio — Sydney local business web studio |

---

## Tech Stack

| Layer | Technology |
|---|---|
| Markup | Semantic HTML5 — zero build step |
| Styling | CSS3 + Tailwind CDN — terminal OS design system (`STYLE.md`) |
| Logic | Vanilla JavaScript — interactive games, uptime counter, `Cmd+K` palette, form handling |
| Typography | JetBrains Mono · Material Symbols |
| Hosting & DNS | GitHub Pages · Custom domain `CNAME` (`aayush.com.au`) |

---

## Repository Structure

```text
aayush/
├── index.html          # Main single-page portfolio
├── arcade.html         # Interactive arcade & mini-games view
├── iso_office.html     # Isometric office interactive view
├── css/
│   └── style.css       # Custom styles — glass panels, ticker, game cards, forms
├── js/
│   ├── script.js       # Games, uptime counter, contact form, mouse glow
│   ├── floor-ops.js    # Isometric office interactions
│   └── os-shell.js     # Shared Cmd+K command palette & OS ecosystem shell
├── assets/
│   ├── images/         # Profile photo and icons
│   └── pdfs/           # Certification documents
├── STYLE.md            # Ecosystem design & token specification
├── CNAME               # Custom domain → aayush.com.au
└── LICENSE             # MIT License
```

---

## Sections

- **Hero** — `fastfetch`-style terminal header with pixel `Aa` art, tech stack readout, and profile photo.
- **Skills & Certifications** — Proficiency breakdown and certification vault with PDF links.
- **Deployed Services** — Live directory of all active subdomains and web properties.
- **Technical Builds & Labs** — Highlighted enterprise IT builds with deployment details.
- **Education** — Timeline of BCA degree, Microsoft certifications, and industry credentials.
- **Establish Connection** — Contact form and copyable contact details.
- **Game Room** — Speed Grid and Tech Memory with a live terminal log sidebar.

---

## Local Development

No build step is required. Clone the repository and open `index.html` or serve it locally:

```bash
git clone https://github.com/hi-its-aayush/aayush.git
cd aayush
python3 -m http.server 8000
```

---

## License

Released under the [MIT License](LICENSE).

## Contact

**Aayush Acharya** · [aayush.com.au](https://aayush.com.au) · [LinkedIn](https://linkedin.com/in/aayushacharya) · `aayush.acharya@outlook.com.au`
