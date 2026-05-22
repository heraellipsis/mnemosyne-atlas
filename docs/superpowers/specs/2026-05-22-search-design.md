# Search — Design Spec
**Date:** 2026-05-22  
**Status:** Approved

---

## Overview

Add a live search input to the Sidebar so cards on the Browse page can be filtered by keyword across title, description, and period label.

---

## Placement

- Search input renders in the Sidebar, **above** the "Type" section.
- Visible only when Browse passes the `query`/`onQueryChange` props — hidden on Collection and other pages.

---

## Search logic

- Client-side only. No API or data model changes.
- Filters trigger on every keystroke (live / no submit).
- Case-insensitive `String.includes()` match against three fields:
  - `card.title`
  - `card.description`
  - `card.period?.label ?? ''`
- Applied **in addition to** the existing type filter. Both filters compose:
  ```
  cards → type filter → query filter → filtered
  ```
- Empty or whitespace-only query → no filtering applied (all cards pass through).

---

## UI — Search input

- Full-width inside a `px-3 pt-3 pb-2` wrapper in the Sidebar, above the Type section.
- `<input type="text">` styled to match the app's Institutional / Clean design (not `type="search"` — that adds a browser-native × that conflicts with our custom clear button):
  - `border: 1px solid var(--color-border)`, `border-radius: var(--radius-md)`
  - `font-family: inherit`, `font-size: 13px`
  - `padding: 6px 28px 6px 10px` (right padding reserves room for × button)
  - `background: var(--color-surface)`, `color: var(--color-text-primary)`
  - Focus: `outline: none`, `border-color: var(--color-accent)`
- Placeholder: `"Search cards…"`
- A `×` clear button appears (absolutely positioned, right side of input) when `query.length > 0`. Clicking it calls `onQueryChange('')`.

---

## UI — Empty state on Browse

When query is non-empty and `filtered.length === 0`, render instead of the grid/timeline:

```
No results for "<query>"
```

- `font-size: 14px`, `color: var(--color-text-muted)`, centred in a `h-64` div.

---

## State & props

**`Browse.tsx`:**
- Add `const [query, setQuery] = useState('')`
- Pass `query={query}` and `onQueryChange={setQuery}` to `<Sidebar>`
- Filter logic:
  ```ts
  const byType = activeType === 'all' ? cards : cards.filter(c => c.type === activeType)
  const filtered = !query.trim()
    ? byType
    : byType.filter(c => {
        const q = query.toLowerCase()
        return (
          c.title.toLowerCase().includes(q) ||
          c.description.toLowerCase().includes(q) ||
          (c.period?.label ?? '').toLowerCase().includes(q)
        )
      })
  ```

**`Sidebar.tsx`:**
- Add optional props: `query?: string`, `onQueryChange?: (q: string) => void`
- Render search input block only when `onQueryChange` is defined.

---

## Implementation scope

| Action | File |
|--------|------|
| Modify | `src/components/Sidebar.tsx` |
| Modify | `src/pages/Browse.tsx` |

No new files, no API changes, no schema changes.

---

## Out of scope

- Search on Collection page
- Result highlighting (matching text bolded)
- Search history or suggestions
- Server-side search
