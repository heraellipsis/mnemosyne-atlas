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
            {activeType === 'all'
              ? 'All cards'
              : activeType.charAt(0).toUpperCase() + activeType.slice(1)}
            <span className="ml-2 text-base font-normal text-muted">({filtered.length})</span>
          </h2>
        </div>
        <CardGrid cards={filtered} />
      </main>
    </div>
  )
}
