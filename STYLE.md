# Design & Style Guide — `aayush.com.au` Ecosystem

This document defines the visual systems, colour palettes, typography, layout tokens, and component conventions across Aayush Acharya's web properties so any future contributor can match the exact look and feel.

---

## 1. Site Ecosystem & Which System Applies

| Property | Repo / Folder | Design System |
|---|---|---|
| `aayush.com.au` (Main Hub) | `aayush/` | **System A: `AAYUSH_ACHARYA_OS`** |
| `projects.aayush.com.au` | `IT-Projects-Portfolio/` | **System A: `AAYUSH_ACHARYA_OS`** |
| `kb.aayush.com.au` | `Basic-IT-TroubleshootingKB/` | **System A: `AAYUSH_ACHARYA_OS`** |
| `uni.aayush.com.au` | `Bachelor Of Computer Application 2026-2029/` | **System A: `AAYUSH_ACHARYA_OS`** |
| `job-prep.aayush.com.au` | `IT-Job-Preparation/` | **System A: `AAYUSH_ACHARYA_OS`** |
| `aayushacharya.com.au` | `webpage/` | **System A: `AAYUSH_ACHARYA_OS`** |
| `aws.aayush.com.au` (Local Web Studio) | `aws/` | **System B: Lime-on-Slate (`AWS`)** |

---

## 2. System A — `AAYUSH_ACHARYA_OS` (Personal & Technical Hub)

A dark, terminal-OS interface inspired by `fastfetch` and developer tooling.

### Colour Palette

| Token / Role | Hex / Value | Usage |
|---|---|---|
| Surface (Main Background) | `#131313` | Page body background |
| Surface Container Lowest | `#0e0e0e` | Skills ticker, code blocks, deep insets |
| Surface Container Low | `#1c1b1b` | Secondary surfaces |
| Surface Container | `#201f1f` | Hover states, inner cards |
| Surface Container High | `#2a2a2a` | Elevated terminal bars, command snippets |
| Glass Panel | `rgba(25, 25, 25, 0.85)` | Cards & panels (`backdrop-filter: blur(10px)`) |
| Border Subtle | `#30363D` | 1px card borders, dividers, navbar bottom border |
| Border Variant | `#424754` | Secondary borders |
| On-Surface (Primary Text) | `#e5e2e1` | Headings and primary body copy |
| On-Surface Variant | `#c2c6d6` | Secondary readable copy |
| Text Muted | `#8B949E` | Captions, metadata, muted labels |
| Terminal Green (Accent) | `#22C55E` | Prompts (`root@aayush:~$`), active states, hover glow |
| Primary Ice Blue | `#adc6ff` | Section tags, badges, secondary highlights |
| Primary Container | `#4d8eff` | Code highlights |
| Tertiary Green | `#49e255` | Network / topology tags |
| Error | `#ffb4ab` | Warnings & error states |

### Typography
- **Font family**: `'JetBrains Mono', monospace` (weights `400`, `500`, `600`, `700`).
- **Icons**: Google Material Symbols Outlined (`FILL 0`, `wght 400`, `GRAD 0`, `opsz 24`).
- **Command Prompts**: Sections open with `root@aayush:~$ <command>` in `#22C55E` + `#e5e2e1`, followed by `// Section_Heading`.

### Layout & Components
- **Max container width**: `1180px`–`1440px` centred, `16px` mobile / `32px` desktop padding.
- **Sticky Navbar**: `rgba(19, 19, 19, 0.85)` with `backdrop-filter: blur(10px)` and `1px solid #30363D` bottom border.
- **Corner Radius**: Sharp terminal aesthetic (`0px`–`2px`).
- **Terminal Hover Glow**:
  ```css
  .terminal-glow:hover {
    box-shadow: 0 0 20px rgba(34, 197, 94, 0.12);
    border-color: #22C55E;
  }
  ```
- **Scanline / Blinking Cursor**: Subtle `4px` green CRT scanline (`rgba(34, 197, 94, 0.03)`) and `1s step-end` blinking cursor.

---

## 3. System B — Aayush Web Services (`aws.aayush.com.au`)

A **lime-on-slate** design system for local Sydney small-business clients (tradies, cafés, clinics, local operators). Automatic dark mode follows `@media (prefers-color-scheme: dark)` with no manual toggle.

### Colour Tokens — Light Mode

| CSS Variable | Value | Usage |
|---|---|---|
| `--bg` | `#f3f5f7` | Page background |
| `--bg-2` | `#e9edf1` | Secondary alternating section background |
| `--surface` | `#ffffff` | Cards and panels |
| `--surface-2` | `#eef1f4` | Inset areas, hover states |
| `--ink` | `#0b1220` | Headings and body text |
| `--ink-2` | `#33405a` | Secondary text |
| `--muted` | `#5b6a80` | Captions, muted labels |
| `--line` | `#d9e0e8` | Borders and dividers |
| `--acc` | `#5c940d` | Readable accent text (kickers, tags, icons) |
| `--acc-bright` | `#84cc16` | Primary CTA buttons & bright accents |
| `--acc-ink` | `#16240a` | Text on `--acc-bright` buttons |
| `--acc-soft` | `#eef7dc` | Icon tiles, badges, Care Plan band |
| `--dark-panel` | `#0b1220` | Dark inverted panels (Portfolio, Comparison, Business Growth, Contact) |
| `--dark-panel-ink` | `#eef2f7` | Text on dark panels |

### Colour Tokens — Dark Mode (`@media (prefers-color-scheme: dark)`)

| CSS Variable | Value |
|---|---|
| `--bg` | `#080d16` |
| `--bg-2` | `#0b1220` |
| `--surface` | `#101827` |
| `--surface-2` | `#16202f` |
| `--ink` | `#eef2f7` |
| `--ink-2` | `#c3cedd` |
| `--muted` | `#8d9cb3` |
| `--line` | `#22304a` |
| `--acc` | `#a3e635` |
| `--acc-bright` | `#a3e635` |
| `--acc-ink` | `#131f05` |
| `--acc-soft` | `#1c2a10` |
| `--dark-panel` | `#05080e` |

### Typography
- **Headings & Body**: `'Archivo', system-ui, sans-serif` (weights `400–900`), body `line-height: 1.55`.
- **Mono Labels / Prices / URLs / Kickers**: `'IBM Plex Mono', monospace` (weights `400–600`).
- **Scale**:
  - **H1**: `clamp(2.5rem, 5.4vw, 4.1rem)`, weight `900`, line-height `1.02`, letter-spacing `-0.035em`
  - **H2**: `clamp(1.8rem, 3.6vw, 2.6rem)`, weight `800`, line-height `1.08`, letter-spacing `-0.03em`
  - **Kickers**: `0.76rem`, weight `600`, uppercase, letter-spacing `0.16em`, colour `--acc`
  - **Pricing amounts**: `2.5rem`, weight `900`, letter-spacing `-0.03em`

### Layout, Radii & Shadows
- **Container**: `.wrap` — `max-width: 1180px`, centred, `20px` side padding.
- **Sticky Header**: `--bg` at `86%` opacity, `backdrop-filter: blur(14px)`, `1px solid var(--line)` bottom border. Mobile drawer activates below `900px`.
- **Radii**: Buttons `12px` (`padding: 13px 22px`, weight `700`), Cards `18px` (`--radius`), Larger panels & pricing cards `22px`, Contact panel `26px`.
- **Shadow**: `0 24px 60px -24px rgba(11, 18, 32, .28)` (light) / `0 24px 60px -24px rgba(0, 0, 0, .7)` (dark).
- **Focus State**: `3px solid var(--acc-bright)`, `2px` offset.
- **Logo & Favicon**: Custom lime-on-navy `AWS` monogram (`img/logo.png` at `256×256`, `favicon.png` at `64×64`).

---

## 4. Technical Rules for Contributors
1. **No frameworks or build steps**: All sites are pure static HTML5, CSS3, and Vanilla JS (except `aayush.com.au` which uses the Tailwind CDN config).
2. **Respect `prefers-reduced-motion: reduce`**: Disable keyframe animations and transitions when requested by the user's OS.
3. **Never invent facts**: Keep real pricing, contact details (`0434 201 889`, `aayush.acharya@outlook.com.au`), and live project links accurate.
