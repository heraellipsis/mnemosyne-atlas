# Timeline View Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add a Grid / Timeline view toggle to the Browse page that renders index cards sorted chronologically by `period.start`, with an "Undated" section for cards without a period.

**Architecture:** One new component (`TimelineView`) renders the vertical spine + sorted card entries. `Browse` gains a `view` state (`'grid' | 'timeline'`) and toggle buttons in its header; it conditionally renders `CardGrid` or `TimelineView` with the already-filtered card list.

**Tech Stack:** React, TypeScript, React Router v6, CSS custom properties (no new dependencies)

> **Note on tests:** This project has no test framework configured. Verification steps use the running dev server (`http://localhost:9100`) instead.

---

## File Map

| Action | Path |
|--------|------|
| **Create** | `src/components/TimelineView.tsx` |
| **Modify** | `src/pages/Browse.tsx` |

---

### Task 1: Create `TimelineView` component

**Files:**
- Create: `src/components/TimelineView.tsx`

- [ ] **Step 1: Create the file with the complete component**

```tsx
import { Link } from 'react-router-dom'
import type { Card } from '../types'

const TYPE_COLORS: Record<string, string> = {
  keyword: 'var(--type-keyword)',
  thinker: 'var(--type-thinker)',
  artefact: 'var(--type-artefact)',
  event: 'var(--type-event)',
  philosophy: 'var(--type-philosophy)',
}

const TYPE_LABELS: Record<string, string> = {
  keyword: 'Keyword',
  thinker: 'Thinker',
  artefact: 'Artefact',
  event: 'Event',
  philosophy: 'Philosophy',
}

function formatPeriod(card: Card): string {
  const p = card.period
  if (!p) return 'No date recorded'
  let s = p.start
  if (p.end) s += ` – ${p.end}`
  if (p.label) s += ` · ${p.label}`
  return s
}

function TimelineEntry({ card, showDot = true }: { card: Card; showDot?: boolean }) {
  const typeColor = TYPE_COLORS[card.type] ?? 'var(--color-border)'
  const typeLabel = TYPE_LABELS[card.type] ?? card.type

  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: '48px 16px 1fr',
        alignItems: 'start',
        marginBottom: 12,
      }}
    >
      {/* Year label */}
      <div
        style={{
          textAlign: 'right',
          paddingRight: 8,
          paddingTop: 6,
          fontSize: 12,
          color: 'var(--color-text-muted)',
          fontVariantNumeric: 'tabular-nums',
        }}
      >
        {card.period?.start ?? ''}
      </div>

      {/* Dot column — sits on top of the absolute spine */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          paddingTop: 8,
          position: 'relative',
          zIndex: 1,
        }}
      >
        {showDot && (
          <div
            style={{
              width: 6,
              height: 6,
              borderRadius: '50%',
              background: 'var(--color-border-strong)',
            }}
          />
        )}
      </div>

      {/* Card */}
      <Link
        to={`/card/${card.id}`}
        style={{
          display: 'block',
          background: 'var(--color-surface)',
          border: '1px solid var(--color-border)',
          borderLeft: `3px solid ${typeColor}`,
          borderRadius: 'var(--radius-md)',
          padding: '8px 12px',
          boxShadow: 'var(--shadow-card)',
          textDecoration: 'none',
        }}
        className="hover:border-border-strong transition-all"
      >
        <div
          style={{
            fontSize: 10,
            color: 'var(--color-text-muted)',
            letterSpacing: '1.5px',
            textTransform: 'uppercase',
            marginBottom: 2,
          }}
        >
          {typeLabel}
        </div>
        <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--color-text-primary)' }}>
          {card.title}
        </div>
        <div style={{ fontSize: 11, color: 'var(--color-text-muted)', marginTop: 2 }}>
          {formatPeriod(card)}
        </div>
      </Link>
    </div>
  )
}

export default function TimelineView({ cards }: { cards: Card[] }) {
  const dated = cards
    .filter((c) => c.period?.start)
    .sort((a, b) => {
      const d = a.period!.start.localeCompare(b.period!.start)
      return d !== 0 ? d : a.title.localeCompare(b.title)
    })
  const undated = cards.filter((c) => !c.period?.start)

  if (cards.length === 0) {
    return (
      <div className="flex items-center justify-center h-64 text-muted text-sm">
        No cards yet. Create your first one.
      </div>
    )
  }

  return (
    <div style={{ maxWidth: 640 }}>
      {/* Dated cards with continuous spine */}
      {dated.length > 0 && (
        <div style={{ position: 'relative' }}>
          <div
            style={{
              position: 'absolute',
              left: 55,
              top: 14,
              bottom: 6,
              width: 2,
              background: 'var(--color-border)',
            }}
          />
          {dated.map((card) => (
            <TimelineEntry key={card.id} card={card} />
          ))}
        </div>
      )}

      {/* Undated section */}
      {undated.length > 0 && (
        <div style={{ marginTop: dated.length > 0 ? 24 : 0 }}>
          <div
            style={{
              marginLeft: 64,
              fontSize: 11,
              fontWeight: 600,
              color: 'var(--color-text-muted)',
              letterSpacing: '1.5px',
              textTransform: 'uppercase',
              paddingBottom: 8,
              borderBottom: '1px solid var(--color-border)',
              marginBottom: 12,
            }}
          >
            Undated
          </div>
          <div style={{ opacity: 0.75 }}>
            {undated.map((card) => (
              <TimelineEntry key={card.id} card={card} showDot={false} />
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
```

- [ ] **Step 2: Commit**

```bash
git add src/components/TimelineView.tsx
git commit -m "feat: add TimelineView component"
```

---

### Task 2: Add view toggle to Browse

**Files:**
- Modify: `src/pages/Browse.tsx`

- [ ] **Step 1: Replace the entire file with the updated version**

```tsx
import { useState } from 'react'
import type { CardType } from '../types'
import { useData } from '../store'
import Sidebar from '../components/Sidebar'
import CardGrid from '../components/CardGrid'
import TimelineView from '../components/TimelineView'

type ViewMode = 'grid' | 'timeline'

export default function Browse() {
  const { cards } = useData()
  const [activeType, setActiveType] = useState<CardType | 'all'>('all')
  const [view, setView] = useState<ViewMode>('grid')

  const filtered =
    activeType === 'all' ? cards : cards.filter((c) => c.type === activeType)

  const heading =
    activeType === 'all'
      ? 'All cards'
      : activeType.charAt(0).toUpperCase() + activeType.slice(1)

  return (
    <div className="flex min-h-screen">
      <Sidebar activeType={activeType} onTypeChange={setActiveType} />
      <main className="flex-1 p-8" style={{ marginLeft: 'var(--sidebar-width)' }}>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-primary">
            {heading}
            <span className="ml-2 text-base font-normal text-muted">
              ({filtered.length})
            </span>
          </h2>

          {/* View toggle */}
          <div
            style={{
              display: 'flex',
              border: '1px solid var(--color-border)',
              borderRadius: 'var(--radius-md)',
              overflow: 'hidden',
            }}
          >
            {(['grid', 'timeline'] as ViewMode[]).map((v, i) => (
              <button
                key={v}
                onClick={() => setView(v)}
                style={{
                  padding: '5px 14px',
                  fontSize: 12,
                  fontFamily: 'inherit',
                  background:
                    view === v ? 'var(--color-accent)' : 'var(--color-surface)',
                  color: view === v ? '#fff' : 'var(--color-text-secondary)',
                  fontWeight: view === v ? 600 : 400,
                  border: 'none',
                  borderRight:
                    i === 0 ? '1px solid var(--color-border)' : 'none',
                  cursor: 'pointer',
                }}
              >
                {v === 'grid' ? 'Grid' : 'Timeline'}
              </button>
            ))}
          </div>
        </div>

        {view === 'grid' ? (
          <CardGrid cards={filtered} />
        ) : (
          <TimelineView cards={filtered} />
        )}
      </main>
    </div>
  )
}
```

- [ ] **Step 2: Verify in browser**

Open `http://localhost:9100`. Check:
- [ ] Toggle buttons appear in the Browse header, right side.
- [ ] Clicking "Timeline" switches the view; "Grid" switches back.
- [ ] Cards are sorted oldest-first by year (1866 → 1905 → 1919 → 1924…).
- [ ] Each card shows: type label (uppercase), title (bold), period metadata (year range + label if present).
- [ ] Card type accent colour matches the left border (thinker = prussian blue, event = green, etc.).
- [ ] Clicking any card navigates to its detail page.
- [ ] Cards without a period appear in an "Undated" section at the bottom at reduced opacity.
- [ ] The sidebar type filter still works in timeline view (filter by "Thinker" → only Aby Warburg appears on the spine).
- [ ] Empty state ("No cards yet.") shows correctly when all cards are filtered out.

- [ ] **Step 3: Commit**

```bash
git add src/pages/Browse.tsx
git commit -m "feat: add grid/timeline view toggle to Browse"
```
