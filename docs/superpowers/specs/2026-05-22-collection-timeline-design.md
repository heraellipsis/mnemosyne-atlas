# Collection Timeline Toggle — Design Spec
**Date:** 2026-05-22  
**Status:** Approved

---

## Overview

Add the same Grid / Timeline view toggle to the Collection page that already exists on Browse, so cards within a collection can be read in chronological order.

---

## Placement

The toggle replaces the plain "Cards (N)" label row with a `flex justify-between items-center` row containing:
- Left: `"Cards (N)"` label (unchanged style)
- Right: Grid | Timeline toggle button group (identical to Browse)

---

## Toggle behaviour

- Default view: Grid
- `type ViewMode = 'grid' | 'timeline'` declared locally in `Collection.tsx`
- `const [view, setView] = useState<ViewMode>('grid')`
- Toggle button group: identical markup and styles to `Browse.tsx` — `role="group"`, `aria-label="View mode"`, `aria-pressed` per button
- Active: `background: var(--color-accent)`, white text, `fontWeight 600`
- Inactive: `background: var(--color-surface)`, `color: var(--color-text-secondary)`, `fontWeight 400`
- Divider `borderRight` between buttons

---

## Card rendering

- `cardsInCollection` (already computed) is passed to both views unchanged
- Grid view: `<CardGrid cards={cardsInCollection} />`
- Timeline view: `<TimelineView cards={cardsInCollection} />`
- All `TimelineView` behaviour applies: sorted by `period.start`, Undated section at bottom, click navigates to card detail

---

## Implementation scope

- **Modified file:** `src/pages/Collection.tsx` only
- No new files, no API changes, no data model changes
- Import `TimelineView` from `'../components/TimelineView'`
