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
  const [query, setQuery] = useState('')

  const byType = activeType === 'all' ? cards : cards.filter((c) => c.type === activeType)
  const filtered = !query.trim()
    ? byType
    : byType.filter((c) => {
        const q = query.toLowerCase()
        return (
          c.title.toLowerCase().includes(q) ||
          c.description.toLowerCase().includes(q) ||
          (c.period?.label ?? '').toLowerCase().includes(q)
        )
      })

  const heading =
    activeType === 'all'
      ? 'All cards'
      : activeType.charAt(0).toUpperCase() + activeType.slice(1)

  return (
    <div className="flex min-h-screen">
      <Sidebar
        activeType={activeType}
        onTypeChange={setActiveType}
        query={query}
        onQueryChange={setQuery}
      />
      <main className="flex-1 p-8" style={{ marginLeft: 'var(--sidebar-width)' }}>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-primary">
            {heading}
            <span className="ml-2 text-base font-normal text-muted">
              ({filtered.length})
            </span>
          </h2>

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

        {filtered.length === 0 ? (
          <div
            className="flex items-center justify-center h-64"
            style={{ color: 'var(--color-text-muted)', fontSize: 14 }}
          >
            {query.trim()
              ? `No results for "${query}"`
              : 'No cards yet. Create your first one.'}
          </div>
        ) : view === 'grid' ? (
          <CardGrid cards={filtered} />
        ) : (
          <TimelineView cards={filtered} />
        )}
      </main>
    </div>
  )
}
