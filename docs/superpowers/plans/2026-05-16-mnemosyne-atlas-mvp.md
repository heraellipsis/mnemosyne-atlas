# Mnemosyne Atlas MVP Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Scaffold a desktop Vite + React app delivering three working features: index card creation, nested collections, and a browse/filter view — all seeded from mock data.

**Architecture:** Single-page app with React Router v6 (four routes). App-level DataContext with useReducer holds all state; `mockData.ts` seeds initial cards and collections. No backend or persistence in this build.

**Tech Stack:** Vite 5, React 18, TypeScript, React Router v6, Tailwind CSS 3, Signika via Google Fonts

**Dev port:** 9100 (run with `--host` so the phone can reach it)

---

## File map

```
/                             ← project root (existing files stay)
├── package.json
├── vite.config.ts
├── tailwind.config.js
├── tsconfig.json
├── index.html
├── tokens.css                ← already written — copy into src/
└── src/
    ├── main.tsx              ← entry, router
    ├── index.css             ← @import tokens.css, Tailwind directives
    ├── types.ts              ← CardType enum, Card, Collection interfaces
    ├── mockData.ts           ← seed cards and collections
    ├── store.tsx             ← DataContext + useReducer (cards, collections)
    ├── components/
    │   ├── CardTypeTag.tsx   ← coloured type badge
    │   ├── CardItem.tsx      ← card thumbnail for grid
    │   ├── CardGrid.tsx      ← responsive grid of CardItem
    │   ├── CardForm.tsx      ← create-card form (all fields)
    │   ├── CollectionTree.tsx← recursive sidebar collection list
    │   └── Sidebar.tsx       ← 240px panel: type filter + CollectionTree
    └── pages/
        ├── Browse.tsx        ← main view: Sidebar + CardGrid + type filter
        ├── NewCard.tsx       ← wraps CardForm, dispatches ADD_CARD
        ├── CardDetail.tsx    ← full card view
        └── Collection.tsx    ← collection contents + sub-collections
```

---

## Task 1: Scaffold + configure

**Files:**
- Create: `package.json`, `vite.config.ts`, `tailwind.config.js`, `tsconfig.json`, `index.html`
- Create: `src/index.css`
- Create: `src/main.tsx`

- [ ] **Step 1: Scaffold Vite project**

```bash
cd "/Users/hera/Documents/Github/Mnemosyne Atlas"
npm create vite@latest . -- --template react-ts
```

When prompted "Current directory is not empty. Remove existing files and continue?" — choose **No, keep existing files**.

- [ ] **Step 2: Install dependencies**

```bash
npm install
npm install react-router-dom
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

- [ ] **Step 3: Configure Tailwind**

Replace the contents of `tailwind.config.js`:

```js
/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Signika', 'system-ui', 'sans-serif'],
      },
      colors: {
        bg: 'var(--color-bg)',
        surface: 'var(--color-surface)',
        border: 'var(--color-border)',
        'border-strong': 'var(--color-border-strong)',
        primary: 'var(--color-text-primary)',
        secondary: 'var(--color-text-secondary)',
        muted: 'var(--color-text-muted)',
        accent: 'var(--color-accent)',
        'accent-subtle': 'var(--color-accent-subtle)',
      },
    },
  },
  plugins: [],
}
```

- [ ] **Step 4: Write `src/index.css`**

```css
@import url('https://fonts.googleapis.com/css2?family=Signika:wght@400;600;700&display=swap');

@tailwind base;
@tailwind components;
@tailwind utilities;

/* paste full contents of tokens.css here */
:root {
  --color-bg:             #f8f8f8;
  --color-surface:        #ffffff;
  --color-border:         #e0e0e0;
  --color-border-strong:  #c8c8c8;
  --color-text-primary:   #111111;
  --color-text-secondary: #555555;
  --color-text-muted:     #999999;
  --color-accent:         #2c5f8a;
  --color-accent-subtle:  #eef4fa;
  --type-keyword:         #6b7a8d;
  --type-thinker:         #2c5f8a;
  --type-artefact:        #a0785a;
  --type-event:           #4a7c59;
  --type-philosophy:      #6b4f8a;
  --sidebar-width:        240px;
}

body {
  background-color: var(--color-bg);
  color: var(--color-text-primary);
  font-family: 'Signika', system-ui, sans-serif;
}
```

- [ ] **Step 5: Write `src/main.tsx`**

```tsx
import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './index.css'
import { DataProvider } from './store'
import Browse from './pages/Browse'
import NewCard from './pages/NewCard'
import CardDetail from './pages/CardDetail'
import Collection from './pages/Collection'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <DataProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Browse />} />
          <Route path="/card/new" element={<NewCard />} />
          <Route path="/card/:id" element={<CardDetail />} />
          <Route path="/collection/:id" element={<Collection />} />
        </Routes>
      </BrowserRouter>
    </DataProvider>
  </React.StrictMode>
)
```

- [ ] **Step 6: Start dev server to verify scaffold**

```bash
npm run dev -- --host --port 9100
```

Expected: Vite dev server running at `http://localhost:9100` and a LAN address like `http://192.168.x.x:9100`. The default Vite page should load.

- [ ] **Step 7: Commit**

```bash
git init
git add package.json vite.config.ts tailwind.config.js tsconfig.json index.html src/
git commit -m "feat: scaffold Vite + React + Tailwind + Router"
```

---

## Task 2: Types + mock data

**Files:**
- Create: `src/types.ts`
- Create: `src/mockData.ts`

- [ ] **Step 1: Write `src/types.ts`**

```ts
export type CardType =
  | 'keyword'
  | 'thinker'
  | 'artefact'
  | 'event'
  | 'philosophy'

export interface TimePeriod {
  start: string  // e.g. "1919" or "1919-01-01"
  end?: string   // omit for single point in time
  label?: string // e.g. "Weimar period"
}

export interface Card {
  id: string
  type: CardType
  title: string
  description: string      // ≤500 words, multiline
  coverImage?: string      // URL or base64
  period?: TimePeriod
  collectionIds: string[]  // IDs of collections this card belongs to
  createdAt: string        // ISO date string
  updatedAt: string
}

export interface Collection {
  id: string
  name: string
  description?: string
  parentId?: string        // undefined = root collection
  createdAt: string
}
```

- [ ] **Step 2: Write `src/mockData.ts`**

```ts
import type { Card, Collection } from './types'

const now = new Date().toISOString()

export const mockCollections: Collection[] = [
  {
    id: 'col-1',
    name: 'Weimar Period',
    description: 'Germany 1919–1933',
    parentId: undefined,
    createdAt: now,
  },
  {
    id: 'col-2',
    name: 'Bauhaus',
    description: 'School of design, art, and architecture',
    parentId: 'col-1',
    createdAt: now,
  },
  {
    id: 'col-3',
    name: 'Visual Thinking',
    description: 'Methods and theorists of visual cognition',
    parentId: undefined,
    createdAt: now,
  },
]

export const mockCards: Card[] = [
  {
    id: 'card-1',
    type: 'thinker',
    title: 'Aby Warburg',
    description:
      'German art historian (1866–1929), founder of the Kulturwissenschaftliche Bibliothek Warburg in Hamburg. Developed the concept of Pathosformel — the survival of antique emotional formulas in Renaissance art. His Mnemosyne Atlas (1924–1929) was an unfinished project: a series of large black cloth panels on which he pinned and repinned photographs, forming a moving atlas of visual memory.',
    coverImage: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f5/Aby_Warburg.jpg/440px-Aby_Warburg.jpg',
    period: { start: '1866', end: '1929', label: 'Life' },
    collectionIds: ['col-3'],
    createdAt: now,
    updatedAt: now,
  },
  {
    id: 'card-2',
    type: 'keyword',
    title: 'Pathosformel',
    description:
      'A term coined by Warburg to describe the survival and transformation of antique formulas for expressing intense emotional states — grief, ecstasy, triumph — across historical periods. The formula persists; its meaning shifts with each context. A mourning figure from a Roman sarcophagus reappears in a Renaissance lamentation with entirely different theological freight.',
    period: { start: '1905', label: 'Warburg\'s Hamburg lectures' },
    collectionIds: ['col-1', 'col-3'],
    createdAt: now,
    updatedAt: now,
  },
  {
    id: 'card-3',
    type: 'artefact',
    title: 'Mnemosyne Atlas (1924–1929)',
    description:
      'Warburg\'s unfinished pictorial atlas. Large black cloth panels on which photographs — reproductions of artworks, coins, stamps, newspaper cuttings — were arranged and rearranged. The atlas had no fixed form; it was a thinking tool, not a finished argument. Sixty-three panels survive in photographs taken shortly before Warburg\'s death.',
    coverImage: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3b/Mnemosyne_Atlas.jpg/640px-Mnemosyne_Atlas.jpg',
    period: { start: '1924', end: '1929' },
    collectionIds: ['col-3'],
    createdAt: now,
    updatedAt: now,
  },
  {
    id: 'card-4',
    type: 'event',
    title: 'Bauhaus founded',
    description:
      'Walter Gropius founded the Staatliches Bauhaus in Weimar in 1919, merging the Grand-Ducal School of Arts and Crafts with the Weimar Academy of Fine Art. Its stated aim was to unite fine art and applied craft under one roof — the building as a Gesamtkunstwerk. Moved to Dessau in 1925, then Berlin in 1932, before being closed by the Nazis in 1933.',
    period: { start: '1919', end: '1933' },
    collectionIds: ['col-1', 'col-2'],
    createdAt: now,
    updatedAt: now,
  },
  {
    id: 'card-5',
    type: 'philosophy',
    title: 'Kulturwissenschaft',
    description:
      'Cultural science as developed in the Hamburg circle around Warburg, Cassirer, and Panofsky. Distinguished from Naturwissenschaft (natural science) by its method: interpretation over measurement, symbolic forms over causal laws. Warburg\'s library was organised not by author or period but by problem — a spatial argument about how ideas travel.',
    period: { start: '1900', end: '1933', label: 'Hamburg school' },
    collectionIds: ['col-3'],
    createdAt: now,
    updatedAt: now,
  },
]
```

- [ ] **Step 3: Commit**

```bash
git add src/types.ts src/mockData.ts
git commit -m "feat: add types and mock data"
```

---

## Task 3: Data store

**Files:**
- Create: `src/store.tsx`

- [ ] **Step 1: Write `src/store.tsx`**

```tsx
import React, { createContext, useContext, useReducer } from 'react'
import type { Card, Collection } from './types'
import { mockCards, mockCollections } from './mockData'

interface State {
  cards: Card[]
  collections: Collection[]
}

type Action =
  | { type: 'ADD_CARD'; card: Card }
  | { type: 'ADD_COLLECTION'; collection: Collection }

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'ADD_CARD':
      return { ...state, cards: [action.card, ...state.cards] }
    case 'ADD_COLLECTION':
      return { ...state, collections: [...state.collections, action.collection] }
    default:
      return state
  }
}

const DataContext = createContext<{
  state: State
  dispatch: React.Dispatch<Action>
} | null>(null)

export function DataProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(reducer, {
    cards: mockCards,
    collections: mockCollections,
  })
  return (
    <DataContext.Provider value={{ state, dispatch }}>
      {children}
    </DataContext.Provider>
  )
}

export function useData() {
  const ctx = useContext(DataContext)
  if (!ctx) throw new Error('useData must be used inside DataProvider')
  return ctx
}
```

- [ ] **Step 2: Commit**

```bash
git add src/store.tsx
git commit -m "feat: add DataContext with useReducer"
```

---

## Task 4: Shared components

**Files:**
- Create: `src/components/CardTypeTag.tsx`
- Create: `src/components/CardItem.tsx`
- Create: `src/components/CardGrid.tsx`
- Create: `src/components/CollectionTree.tsx`
- Create: `src/components/Sidebar.tsx`

- [ ] **Step 1: Write `src/components/CardTypeTag.tsx`**

```tsx
import type { CardType } from '../types'

const TYPE_LABELS: Record<CardType, string> = {
  keyword: 'Keyword',
  thinker: 'Thinker',
  artefact: 'Artefact',
  event: 'Event',
  philosophy: 'Philosophy',
}

const TYPE_COLORS: Record<CardType, string> = {
  keyword: 'var(--type-keyword)',
  thinker: 'var(--type-thinker)',
  artefact: 'var(--type-artefact)',
  event: 'var(--type-event)',
  philosophy: 'var(--type-philosophy)',
}

export default function CardTypeTag({ type }: { type: CardType }) {
  return (
    <span
      style={{
        borderLeft: `3px solid ${TYPE_COLORS[type]}`,
        paddingLeft: '6px',
        color: TYPE_COLORS[type],
        fontSize: '11px',
        fontWeight: 600,
        letterSpacing: '1.5px',
        textTransform: 'uppercase',
      }}
    >
      {TYPE_LABELS[type]}
    </span>
  )
}
```

- [ ] **Step 2: Write `src/components/CardItem.tsx`**

```tsx
import { Link } from 'react-router-dom'
import type { Card } from '../types'
import CardTypeTag from './CardTypeTag'

export default function CardItem({ card }: { card: Card }) {
  return (
    <Link
      to={`/card/${card.id}`}
      className="block bg-surface border border-border rounded hover:border-border-strong hover:shadow-md transition-all"
      style={{ boxShadow: 'var(--shadow-card)', borderRadius: 'var(--radius-md)' }}
    >
      {card.coverImage && (
        <div className="w-full h-36 overflow-hidden" style={{ borderRadius: 'var(--radius-md) var(--radius-md) 0 0' }}>
          <img src={card.coverImage} alt={card.title} className="w-full h-full object-cover" />
        </div>
      )}
      <div className="p-4">
        <CardTypeTag type={card.type} />
        <h3 className="mt-2 text-base font-bold text-primary leading-tight">{card.title}</h3>
        {card.period && (
          <p className="mt-1 text-xs text-muted">
            {card.period.start}{card.period.end ? `–${card.period.end}` : ''}
            {card.period.label ? ` · ${card.period.label}` : ''}
          </p>
        )}
        <p className="mt-2 text-sm text-secondary line-clamp-3">{card.description}</p>
      </div>
    </Link>
  )
}
```

- [ ] **Step 3: Write `src/components/CardGrid.tsx`**

```tsx
import type { Card } from '../types'
import CardItem from './CardItem'

export default function CardGrid({ cards }: { cards: Card[] }) {
  if (cards.length === 0) {
    return (
      <div className="flex items-center justify-center h-64 text-muted text-sm">
        No cards yet. Create your first one.
      </div>
    )
  }
  return (
    <div className="grid gap-4" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))' }}>
      {cards.map((card) => (
        <CardItem key={card.id} card={card} />
      ))}
    </div>
  )
}
```

- [ ] **Step 4: Write `src/components/CollectionTree.tsx`**

```tsx
import { Link } from 'react-router-dom'
import type { Collection } from '../types'

interface Props {
  collections: Collection[]
  parentId?: string
  depth?: number
}

export default function CollectionTree({ collections, parentId, depth = 0 }: Props) {
  const children = collections.filter((c) => c.parentId === parentId)
  if (children.length === 0) return null
  return (
    <ul className="space-y-0.5">
      {children.map((col) => (
        <li key={col.id}>
          <Link
            to={`/collection/${col.id}`}
            className="flex items-center gap-2 px-3 py-1.5 text-sm text-secondary hover:text-primary hover:bg-accent-subtle rounded transition-colors"
            style={{ paddingLeft: `${12 + depth * 12}px`, borderRadius: 'var(--radius-md)' }}
          >
            <span className="text-muted text-xs">▸</span>
            {col.name}
          </Link>
          <CollectionTree collections={collections} parentId={col.id} depth={depth + 1} />
        </li>
      ))}
    </ul>
  )
}
```

- [ ] **Step 5: Write `src/components/Sidebar.tsx`**

```tsx
import { Link, useNavigate } from 'react-router-dom'
import type { CardType } from '../types'
import { useData } from '../store'
import CollectionTree from './CollectionTree'

const TYPES: { value: CardType | 'all'; label: string }[] = [
  { value: 'all', label: 'All cards' },
  { value: 'keyword', label: 'Keyword' },
  { value: 'thinker', label: 'Thinker' },
  { value: 'artefact', label: 'Artefact' },
  { value: 'event', label: 'Event' },
  { value: 'philosophy', label: 'Philosophy' },
]

interface Props {
  activeType: CardType | 'all'
  onTypeChange: (t: CardType | 'all') => void
}

export default function Sidebar({ activeType, onTypeChange }: Props) {
  const { state } = useData()
  const navigate = useNavigate()

  return (
    <aside
      className="fixed top-0 left-0 h-full bg-surface border-r border-border flex flex-col"
      style={{ width: 'var(--sidebar-width)' }}
    >
      {/* Logo */}
      <div className="px-4 py-5 border-b border-border">
        <h1 className="text-sm font-bold text-primary tracking-wide">Mnemosyne Atlas</h1>
      </div>

      {/* New card button */}
      <div className="px-4 py-3">
        <button
          onClick={() => navigate('/card/new')}
          className="w-full py-2 text-sm font-semibold text-white rounded"
          style={{ background: 'var(--color-accent)', borderRadius: 'var(--radius-md)' }}
        >
          + New card
        </button>
      </div>

      {/* Type filter */}
      <div className="px-3 pt-2">
        <p className="px-2 mb-1 text-xs text-muted uppercase tracking-widest">Type</p>
        <ul className="space-y-0.5">
          {TYPES.map((t) => (
            <li key={t.value}>
              <button
                onClick={() => onTypeChange(t.value)}
                className={`w-full text-left px-3 py-1.5 text-sm rounded transition-colors ${
                  activeType === t.value
                    ? 'bg-accent-subtle text-accent font-semibold'
                    : 'text-secondary hover:bg-accent-subtle hover:text-primary'
                }`}
                style={{ borderRadius: 'var(--radius-md)' }}
              >
                {t.label}
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* Collections */}
      <div className="px-3 pt-4 flex-1 overflow-y-auto">
        <p className="px-2 mb-1 text-xs text-muted uppercase tracking-widest">Collections</p>
        <CollectionTree collections={state.collections} parentId={undefined} />
      </div>
    </aside>
  )
}
```

- [ ] **Step 6: Commit**

```bash
git add src/components/
git commit -m "feat: add CardTypeTag, CardItem, CardGrid, CollectionTree, Sidebar"
```

---

## Task 5: Browse page (Feature 3 — Surface)

**Files:**
- Create: `src/pages/Browse.tsx`

- [ ] **Step 1: Write `src/pages/Browse.tsx`**

```tsx
import { useState } from 'react'
import type { CardType } from '../types'
import { useData } from '../store'
import Sidebar from '../components/Sidebar'
import CardGrid from '../components/CardGrid'

export default function Browse() {
  const { state } = useData()
  const [activeType, setActiveType] = useState<CardType | 'all'>('all')

  const filtered =
    activeType === 'all'
      ? state.cards
      : state.cards.filter((c) => c.type === activeType)

  return (
    <div className="flex min-h-screen">
      <Sidebar activeType={activeType} onTypeChange={setActiveType} />
      <main className="flex-1 p-8" style={{ marginLeft: 'var(--sidebar-width)' }}>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-primary">
            {activeType === 'all' ? 'All cards' : activeType.charAt(0).toUpperCase() + activeType.slice(1)}
            <span className="ml-2 text-base font-normal text-muted">({filtered.length})</span>
          </h2>
        </div>
        <CardGrid cards={filtered} />
      </main>
    </div>
  )
}
```

- [ ] **Step 2: Verify in browser**

Open `http://localhost:9100`. Expected: sidebar with type filters + collection tree on the left, card grid on the right showing 5 mock cards. Clicking a type filter narrows the grid.

- [ ] **Step 3: Commit**

```bash
git add src/pages/Browse.tsx
git commit -m "feat: browse page with type filter"
```

---

## Task 6: Card creation form (Feature 1 — Capture)

**Files:**
- Create: `src/components/CardForm.tsx`
- Create: `src/pages/NewCard.tsx`

- [ ] **Step 1: Write `src/components/CardForm.tsx`**

```tsx
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import type { Card, CardType } from '../types'
import { useData } from '../store'
import CardTypeTag from './CardTypeTag'

const CARD_TYPES: CardType[] = ['keyword', 'thinker', 'artefact', 'event', 'philosophy']

const TYPE_LABELS: Record<CardType, string> = {
  keyword: 'Keyword / Vocabulary',
  thinker: 'Thinker',
  artefact: 'Artefact',
  event: 'Event',
  philosophy: 'Philosophy / Movement / Zeitgeist',
}

export default function CardForm() {
  const { dispatch } = useData()
  const navigate = useNavigate()

  const [type, setType] = useState<CardType>('thinker')
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [coverImage, setCoverImage] = useState('')
  const [periodStart, setPeriodStart] = useState('')
  const [periodEnd, setPeriodEnd] = useState('')
  const [periodLabel, setPeriodLabel] = useState('')

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!title.trim()) return

    const now = new Date().toISOString()
    const card: Card = {
      id: `card-${Date.now()}`,
      type,
      title: title.trim(),
      description: description.trim(),
      coverImage: coverImage.trim() || undefined,
      period: periodStart.trim()
        ? {
            start: periodStart.trim(),
            end: periodEnd.trim() || undefined,
            label: periodLabel.trim() || undefined,
          }
        : undefined,
      collectionIds: [],
      createdAt: now,
      updatedAt: now,
    }

    dispatch({ type: 'ADD_CARD', card })
    navigate('/')
  }

  const inputClass =
    'w-full px-3 py-2 text-sm border border-border bg-surface text-primary focus:outline-none focus:border-border-strong'

  return (
    <form onSubmit={handleSubmit} className="max-w-2xl space-y-6">
      {/* Card type */}
      <div>
        <label className="block text-xs text-muted uppercase tracking-widest mb-2">Card type</label>
        <div className="grid grid-cols-1 gap-1">
          {CARD_TYPES.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setType(t)}
              className={`text-left px-3 py-2 border text-sm transition-colors ${
                type === t
                  ? 'border-border-strong bg-accent-subtle'
                  : 'border-border bg-surface hover:bg-accent-subtle'
              }`}
              style={{ borderRadius: 'var(--radius-md)' }}
            >
              <CardTypeTag type={t} />
              <span className="ml-3 text-secondary">{TYPE_LABELS[t]}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Title */}
      <div>
        <label className="block text-xs text-muted uppercase tracking-widest mb-2">Title</label>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="e.g. Aby Warburg"
          required
          className={inputClass}
          style={{ borderRadius: 'var(--radius-md)' }}
        />
      </div>

      {/* Description */}
      <div>
        <label className="block text-xs text-muted uppercase tracking-widest mb-2">
          Description <span className="normal-case text-muted">(≤500 words)</span>
        </label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Write a description..."
          rows={10}
          className={inputClass}
          style={{ borderRadius: 'var(--radius-md)', resize: 'vertical', lineHeight: '1.7' }}
        />
      </div>

      {/* Cover image */}
      <div>
        <label className="block text-xs text-muted uppercase tracking-widest mb-2">Cover image URL</label>
        <input
          type="url"
          value={coverImage}
          onChange={(e) => setCoverImage(e.target.value)}
          placeholder="https://..."
          className={inputClass}
          style={{ borderRadius: 'var(--radius-md)' }}
        />
      </div>

      {/* Time period */}
      <div>
        <label className="block text-xs text-muted uppercase tracking-widest mb-2">Time period</label>
        <div className="grid grid-cols-3 gap-2">
          <div>
            <p className="text-xs text-muted mb-1">Start</p>
            <input
              type="text"
              value={periodStart}
              onChange={(e) => setPeriodStart(e.target.value)}
              placeholder="e.g. 1919"
              className={inputClass}
              style={{ borderRadius: 'var(--radius-md)' }}
            />
          </div>
          <div>
            <p className="text-xs text-muted mb-1">End (optional)</p>
            <input
              type="text"
              value={periodEnd}
              onChange={(e) => setPeriodEnd(e.target.value)}
              placeholder="e.g. 1933"
              className={inputClass}
              style={{ borderRadius: 'var(--radius-md)' }}
            />
          </div>
          <div>
            <p className="text-xs text-muted mb-1">Label (optional)</p>
            <input
              type="text"
              value={periodLabel}
              onChange={(e) => setPeriodLabel(e.target.value)}
              placeholder="e.g. Weimar period"
              className={inputClass}
              style={{ borderRadius: 'var(--radius-md)' }}
            />
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex gap-3 pt-2">
        <button
          type="submit"
          className="px-5 py-2 text-sm font-semibold text-white"
          style={{ background: 'var(--color-accent)', borderRadius: 'var(--radius-md)' }}
        >
          Save card
        </button>
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="px-5 py-2 text-sm text-secondary border border-border"
          style={{ borderRadius: 'var(--radius-md)' }}
        >
          Cancel
        </button>
      </div>
    </form>
  )
}
```

- [ ] **Step 2: Write `src/pages/NewCard.tsx`**

```tsx
import { useNavigate } from 'react-router-dom'
import CardForm from '../components/CardForm'

export default function NewCard() {
  return (
    <div className="flex min-h-screen">
      <main className="flex-1 p-8 max-w-3xl">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-primary">New index card</h2>
          <p className="text-sm text-muted mt-1">Fill in what you know. You can always come back and add more.</p>
        </div>
        <CardForm />
      </main>
    </div>
  )
}
```

- [ ] **Step 3: Verify**

Click "+ New card" in the sidebar. Fill in: type = Thinker, title = "Bruno Latour", a short description, and a time period. Click "Save card". Expected: redirected to Browse, new card appears at the top of the grid.

- [ ] **Step 4: Commit**

```bash
git add src/components/CardForm.tsx src/pages/NewCard.tsx
git commit -m "feat: card creation form — Feature 1 Capture"
```

---

## Task 7: Card detail page

**Files:**
- Create: `src/pages/CardDetail.tsx`

- [ ] **Step 1: Write `src/pages/CardDetail.tsx`**

```tsx
import { useParams, useNavigate } from 'react-router-dom'
import { useData } from '../store'
import CardTypeTag from '../components/CardTypeTag'
import Sidebar from '../components/Sidebar'
import { useState } from 'react'
import type { CardType } from '../types'

export default function CardDetail() {
  const { id } = useParams<{ id: string }>()
  const { state } = useData()
  const navigate = useNavigate()
  const [activeType, setActiveType] = useState<CardType | 'all'>('all')

  const card = state.cards.find((c) => c.id === id)

  if (!card) {
    return (
      <div className="p-8 text-muted">Card not found. <button onClick={() => navigate('/')} className="text-accent underline">Back to browse</button></div>
    )
  }

  return (
    <div className="flex min-h-screen">
      <Sidebar activeType={activeType} onTypeChange={(t) => { setActiveType(t); navigate('/') }} />
      <main className="flex-1 p-8" style={{ marginLeft: 'var(--sidebar-width)' }}>
        <button
          onClick={() => navigate(-1)}
          className="text-sm text-muted hover:text-primary mb-6 block"
        >
          ← Back
        </button>

        <div className="max-w-2xl">
          <CardTypeTag type={card.type} />

          <h1 className="text-3xl font-bold text-primary mt-2 mb-1">{card.title}</h1>

          {card.period && (
            <p className="text-sm text-muted mb-6">
              {card.period.start}{card.period.end ? `–${card.period.end}` : ''}
              {card.period.label ? ` · ${card.period.label}` : ''}
            </p>
          )}

          {card.coverImage && (
            <img
              src={card.coverImage}
              alt={card.title}
              className="w-full max-h-64 object-cover mb-6"
              style={{ borderRadius: 'var(--radius-md)', boxShadow: 'var(--shadow-panel)' }}
            />
          )}

          <div
            className="text-base text-secondary leading-relaxed whitespace-pre-wrap"
            style={{ lineHeight: '1.8' }}
          >
            {card.description}
          </div>

          {card.collectionIds.length > 0 && (
            <div className="mt-8 pt-6 border-t border-border">
              <p className="text-xs text-muted uppercase tracking-widest mb-2">In collections</p>
              <div className="flex gap-2 flex-wrap">
                {card.collectionIds.map((colId) => {
                  const col = state.collections.find((c) => c.id === colId)
                  if (!col) return null
                  return (
                    <button
                      key={colId}
                      onClick={() => navigate(`/collection/${colId}`)}
                      className="px-3 py-1 text-xs text-accent border border-border hover:bg-accent-subtle"
                      style={{ borderRadius: 'var(--radius-md)' }}
                    >
                      {col.name}
                    </button>
                  )
                })}
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
```

- [ ] **Step 2: Verify**

Click any card in the grid. Expected: detail view showing type badge, title, period, cover image, description, and collection badges. Clicking a collection badge navigates to that collection (page not yet built — that's Task 8).

- [ ] **Step 3: Commit**

```bash
git add src/pages/CardDetail.tsx
git commit -m "feat: card detail page"
```

---

## Task 8: Collections (Feature 2 — Organise)

**Files:**
- Create: `src/pages/Collection.tsx`

- [ ] **Step 1: Write `src/pages/Collection.tsx`**

```tsx
import { useParams, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import type { CardType } from '../types'
import { useData } from '../store'
import Sidebar from '../components/Sidebar'
import CardGrid from '../components/CardGrid'
import CollectionTree from '../components/CollectionTree'

export default function Collection() {
  const { id } = useParams<{ id: string }>()
  const { state } = useData()
  const navigate = useNavigate()
  const [activeType, setActiveType] = useState<CardType | 'all'>('all')

  const collection = state.collections.find((c) => c.id === id)
  const subCollections = state.collections.filter((c) => c.parentId === id)
  const cardsInCollection = state.cards.filter((c) => c.collectionIds.includes(id!))

  if (!collection) {
    return (
      <div className="p-8 text-muted">
        Collection not found. <button onClick={() => navigate('/')} className="text-accent underline">Back</button>
      </div>
    )
  }

  return (
    <div className="flex min-h-screen">
      <Sidebar activeType={activeType} onTypeChange={(t) => { setActiveType(t); navigate('/') }} />
      <main className="flex-1 p-8" style={{ marginLeft: 'var(--sidebar-width)' }}>
        <button onClick={() => navigate(-1)} className="text-sm text-muted hover:text-primary mb-6 block">
          ← Back
        </button>

        <h2 className="text-2xl font-bold text-primary mb-1">{collection.name}</h2>
        {collection.description && (
          <p className="text-sm text-secondary mb-6">{collection.description}</p>
        )}

        {subCollections.length > 0 && (
          <div className="mb-8">
            <p className="text-xs text-muted uppercase tracking-widest mb-2">Sub-collections</p>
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
          <p className="text-xs text-muted uppercase tracking-widest mb-4">
            Cards <span className="normal-case">({cardsInCollection.length})</span>
          </p>
          <CardGrid cards={cardsInCollection} />
        </div>
      </main>
    </div>
  )
}
```

- [ ] **Step 2: Verify**

Click "Weimar Period" in the sidebar. Expected: collection page showing "Bauhaus" as a sub-collection (clickable) and the two cards that belong to it. Click "Bauhaus" sub-collection — expected: its own collection page with its cards.

- [ ] **Step 3: Commit**

```bash
git add src/pages/Collection.tsx
git commit -m "feat: collection page with sub-collections — Feature 2 Organise"
```

---

## Task 9: CLAUDE.md + final check

**Files:**
- Create: `CLAUDE.md`

- [ ] **Step 1: Generate CLAUDE.md from template**

Copy `CLAUDE.md.template`, replace `{{PROJECT_NAME}}` with `Mnemosyne Atlas`, `{{NAME}}` with `Hera`, and `{{PORT}}` with `9100`. Save as `CLAUDE.md`.

- [ ] **Step 2: Confirm dev server is running with --host**

```bash
npm run dev -- --host --port 9100
```

Get the LAN IP:

```bash
ipconfig getifaddr en0
```

Expected output: an IP like `192.168.x.x`. The phone URL is `http://192.168.x.x:9100`.

- [ ] **Step 3: Full smoke test**

Walk through the three features:
1. Browse all cards — filter to "Thinker" — see only Warburg
2. Click "+ New card" — fill in a new card — save — confirm it appears in the grid
3. Click "Visual Thinking" in the sidebar — see its cards — no sub-collections expected here

- [ ] **Step 4: Final commit**

```bash
git add CLAUDE.md
git commit -m "chore: add CLAUDE.md and complete MVP scaffold"
```
