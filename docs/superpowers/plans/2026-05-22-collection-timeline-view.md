# Collection Timeline Toggle Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add the Grid / Timeline view toggle to `Collection.tsx` so cards within a collection can be viewed chronologically, reusing the existing `TimelineView` component.

**Architecture:** Single file change — `Collection.tsx` gains a `ViewMode` state and toggle button group (identical to `Browse.tsx`) placed beside the "Cards (N)" label, with conditional rendering between `CardGrid` and `TimelineView`.

**Tech Stack:** React, TypeScript, React Router v6, existing `TimelineView` component

> **Note on tests:** No test framework configured. Verification uses the running dev server at `http://localhost:9100`.

---

## File Map

| Action | Path |
|--------|------|
| **Modify** | `src/pages/Collection.tsx` |

---

### Task 1: Add timeline toggle to Collection page

**Files:**
- Modify: `src/pages/Collection.tsx`

- [ ] **Step 1: Replace the entire file with the updated version**

```tsx
import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import type { CardType } from '../types'
import { useData } from '../store'

import Sidebar from '../components/Sidebar'
import CardGrid from '../components/CardGrid'
import TimelineView from '../components/TimelineView'

type ViewMode = 'grid' | 'timeline'

export default function Collection() {
  const { id } = useParams<{ id: string }>()
  const { cards, collections, deleteCollection } = useData()
  const navigate = useNavigate()
  const [activeType, setActiveType] = useState<CardType | 'all'>('all')
  const [view, setView] = useState<ViewMode>('grid')

  const collection = collections.find((c) => c.id === id)
  const subCollections = collections.filter((c) => c.parentId === id)
  const cardsInCollection = cards.filter((c) => c.collectionIds.includes(id ?? ''))

  if (!collection) {
    return (
      <div className="p-8 text-muted">
        Collection not found.{' '}
        <button onClick={() => navigate('/')} className="text-accent underline">
          Back
        </button>
      </div>
    )
  }

  return (
    <div className="flex min-h-screen">
      <Sidebar
        activeType={activeType}
        onTypeChange={(t) => {
          setActiveType(t)
          navigate('/')
        }}
      />
      <main className="flex-1 p-8" style={{ marginLeft: 'var(--sidebar-width)' }}>
        <div className="flex items-center justify-between mb-6">
          <button onClick={() => navigate(-1)} className="text-sm text-muted hover:text-primary">
            ← Back
          </button>
          <div className="flex gap-2">
            <button
              onClick={() => navigate(`/collection/${id}/edit`)}
              className="px-4 py-1.5 text-sm border border-border text-secondary hover:bg-accent-subtle hover:text-primary transition-colors"
              style={{ borderRadius: 'var(--radius-md)' }}
            >
              Edit
            </button>
            <button
              onClick={async () => {
                if (window.confirm(`Delete "${collection.name}"? Sub-collections will become top-level and cards will be unlinked.`)) {
                  await deleteCollection(collection.id)
                  navigate('/')
                }
              }}
              className="px-4 py-1.5 text-sm border border-border text-secondary hover:bg-red-50 hover:text-red-600 hover:border-red-200 transition-colors"
              style={{ borderRadius: 'var(--radius-md)' }}
            >
              Delete
            </button>
          </div>
        </div>

        <h2 className="text-2xl font-bold text-primary mb-1">{collection.name}</h2>
        {collection.description && (
          <p className="text-sm text-secondary mb-6">{collection.description}</p>
        )}

        {subCollections.length > 0 && (
          <div className="mb-8">
            <p className="text-xs text-muted uppercase tracking-widest mb-3">Sub-collections</p>
            <div className="flex gap-2 flex-wrap">
              {subCollections.map((sub) => (
                <button
                  key={sub.id}
                  onClick={() => navigate(`/collection/${sub.id}`)}
                  className="px-4 py-2 text-sm border border-border bg-surface hover:bg-accent-subtle text-secondary hover:text-primary transition-colors"
                  style={{ borderRadius: 'var(--radius-md)' }}
                >
                  {sub.name}
                </button>
              ))}
            </div>
          </div>
        )}

        <div>
          <div className="flex items-center justify-between mb-4">
            <p className="text-xs text-muted uppercase tracking-widest">
              Cards <span className="normal-case">({cardsInCollection.length})</span>
            </p>
            <div
              role="group"
              aria-label="View mode"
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
                  aria-pressed={view === v}
                  onClick={() => setView(v)}
                  style={{
                    padding: '5px 14px',
                    fontSize: 12,
                    fontFamily: 'inherit',
                    background: view === v ? 'var(--color-accent)' : 'var(--color-surface)',
                    color: view === v ? '#fff' : 'var(--color-text-secondary)',
                    fontWeight: view === v ? 600 : 400,
                    border: 'none',
                    borderRight: i === 0 ? '1px solid var(--color-border)' : 'none',
                    cursor: 'pointer',
                  }}
                >
                  {v === 'grid' ? 'Grid' : 'Timeline'}
                </button>
              ))}
            </div>
          </div>
          {view === 'grid' ? (
            <CardGrid cards={cardsInCollection} />
          ) : (
            <TimelineView cards={cardsInCollection} />
          )}
        </div>
      </main>
    </div>
  )
}
```

- [ ] **Step 2: Verify in browser**

Open `http://localhost:9100`, navigate to any collection (e.g. click "Weimar Period" or "Visual Thinking" in the sidebar).

Check:
- [ ] Grid / Timeline toggle appears to the right of the "Cards (N)" label.
- [ ] Grid is the default view; clicking "Timeline" switches to the spine layout.
- [ ] Clicking "Grid" switches back.
- [ ] Timeline shows cards sorted by year oldest-first with type accent borders.
- [ ] Cards without a period appear in an "Undated" section at reduced opacity.
- [ ] Clicking a card navigates to its detail page.
- [ ] Sub-collections section (if present) is unaffected above the toggle.
- [ ] Back / Edit / Delete buttons are unaffected.

- [ ] **Step 3: Commit**

```bash
git add src/pages/Collection.tsx
git commit -m "feat: add grid/timeline view toggle to Collection page"
```
