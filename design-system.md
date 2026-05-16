# Mnemosyne Atlas — Design System

**Direction:** Institutional / Clean  
**Font:** Signika (Google Fonts) — humanist sans-serif, legible at small sizes  
**Mood:** Museum catalogue. Precise, neutral, content-forward. Every element earns its space.

---

## Typography

| Role | Font | Weight | Size | Letter-spacing |
|------|------|--------|------|----------------|
| Card type label | Signika | 400 | 11px | 2px uppercase |
| Card title | Signika | 700 | 18px | 0 |
| Body / description | Signika | 400 | 14px | 0 |
| Metadata (date, tags) | Signika | 400 | 12px | 0 |
| Nav / UI label | Signika | 600 | 13px | 0.5px |
| Page heading | Signika | 700 | 28px | -0.5px |

---

## Colour Palette

| Token | Value | Use |
|-------|-------|-----|
| `--color-bg` | `#f8f8f8` | Page background |
| `--color-surface` | `#ffffff` | Card / panel background |
| `--color-border` | `#e0e0e0` | Borders, dividers |
| `--color-border-strong` | `#c8c8c8` | Active / hover border |
| `--color-text-primary` | `#111111` | Headings, titles |
| `--color-text-secondary` | `#555555` | Body text |
| `--color-text-muted` | `#999999` | Labels, metadata |
| `--color-accent` | `#2c5f8a` | Interactive elements, links |
| `--color-accent-subtle` | `#eef4fa` | Hover states, selected bg |

### Card type accent strips (left border)

| Type | Colour |
|------|--------|
| Keyword / Vocabulary | `#6b7a8d` — slate |
| Thinker | `#2c5f8a` — prussian blue |
| Artefact | `#a0785a` — warm ochre |
| Event | `#4a7c59` — archive green |
| Philosophy / Movement / Zeitgeist | `#6b4f8a` — umber violet |

---

## Spacing (4px base unit)

`4 · 8 · 12 · 16 · 24 · 32 · 48 · 64`

---

## Radius

| Element | Value |
|---------|-------|
| Card | `4px` |
| Badge / tag | `2px` |
| Button | `2px` |
| Input | `2px` |

---

## Shadow

| Name | Value |
|------|-------|
| `shadow-card` | `0 1px 3px rgba(0,0,0,0.06)` |
| `shadow-panel` | `0 2px 8px rgba(0,0,0,0.08)` |
| `shadow-modal` | `0 8px 32px rgba(0,0,0,0.12)` |

---

## Layout (desktop-first)

- **Sidebar:** 240px fixed, card type navigation + collection tree
- **Main panel:** fluid, card grid or card detail
- **Card grid:** 3 columns at 1280px+, 2 columns at 960px
- **Card detail:** centred, max-width 720px

---

## Source of truth

All tokens live in `src/tokens.css`. Tailwind config extends from these CSS variables. Do not hardcode colours or spacing — always reference a token.
