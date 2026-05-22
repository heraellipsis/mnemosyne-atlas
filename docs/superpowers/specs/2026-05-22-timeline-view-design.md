# Timeline View — Design Spec
**Date:** 2026-05-22  
**Status:** Approved

---

## Overview

Add a timeline view to the Browse page so index cards can be read in chronological order by their `period.start` year.

---

## Placement

- **View toggle** in the Browse page header (right side), alongside the existing card count heading.
- Two buttons: **Grid** (default) | **Timeline**.
- Active view persists only for the session (no need to store in URL or localStorage).

---

## Layout

### Toggle buttons
```
All cards (5)                          ⊞ Grid  ≡ Timeline
```
- Styled as a button group: `border: 1px solid var(--color-border)`, `border-radius: 2px`.
- Active button: `background: var(--color-accent)`, white text.
- Inactive button: white background, `color: var(--color-text-secondary)`.

### Timeline spine
- Vertical `2px` line in `var(--color-border)`, positioned to the right of the year labels.
- A `6px` circle dot (same color as border) marks each card's position on the spine.

### Card entries
Each entry row: `[year label] [dot] [card]`

- **Year label**: 48px wide, right-aligned, `font-size: 12px`, `color: var(--color-text-muted)`. Shows `periodStart` only (e.g. `1866`).
- **Card**: white surface, `border: 1px solid var(--color-border)`, `border-left: 3px solid <type-color>`, `border-radius: 2px`, `box-shadow: var(--shadow-card)`. Clickable — navigates to `/card/:id`.
- **Card contents**:
  - Type label: 10px, uppercase, `letter-spacing: 1.5px`, `color: var(--color-text-muted)`
  - Title: 14px, weight 700, `color: var(--color-text-primary)`
  - Period metadata: 11px, `color: var(--color-text-muted)` — composed from available fields:
    - `start` only → `"1905"`
    - `start` + `end` → `"1866 – 1929"`
    - `start` + `label` → `"1905 · Warburg's Hamburg lectures"`
    - `start` + `end` + `label` → `"1866 – 1929 · Life"`
    - Undated cards → `"No date recorded"`

### Sorting
Cards with a period are sorted ascending by `periodStart` (lexicographic is fine for 4-digit year strings). Cards sharing the same `periodStart` are sorted alphabetically by title.

### Undated section
- Cards with no `period` are grouped below all dated cards under an **"Undated"** heading.
- Heading: `11px`, uppercase, `letter-spacing: 1.5px`, `color: var(--color-text-muted)`, with a `border-bottom: 1px solid var(--color-border)`.
- Undated cards use the same card layout but at `opacity: 0.75`.
- If there are no undated cards, the section is hidden.

---

## Filtering

The existing card-type filter in the Sidebar continues to work in timeline view — filtered results are sorted and rendered the same way.

---

## Implementation scope

- New component: `src/components/TimelineView.tsx`
- Modified file: `src/pages/Browse.tsx` — add `view` state (`'grid' | 'timeline'`), toggle buttons, conditional render of `CardGrid` vs `TimelineView`.
- No new routes, no API changes, no data model changes.

---

## Out of scope

- Proportional year spacing (sorted list only).
- Overlapping/parallel tracks for concurrent events.
- Zoom or pan controls.
- Persisting the selected view across page reloads.
