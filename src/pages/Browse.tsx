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
                onClick={() => setView(v)}
                aria-pressed={view === v}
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
