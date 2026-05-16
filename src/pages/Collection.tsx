import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import type { CardType } from '../types'
import { useData } from '../store'
import Sidebar from '../components/Sidebar'
import CardGrid from '../components/CardGrid'

export default function Collection() {
  const { id } = useParams<{ id: string }>()
  const { state } = useData()
  const navigate = useNavigate()
  const [activeType, setActiveType] = useState<CardType | 'all'>('all')

  const collection = state.collections.find((c) => c.id === id)
  const subCollections = state.collections.filter((c) => c.parentId === id)
  const cardsInCollection = state.cards.filter((c) => c.collectionIds.includes(id ?? ''))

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
        <button
          onClick={() => navigate(-1)}
          className="text-sm text-muted hover:text-primary mb-6 block"
        >
          ← Back
        </button>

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
          <p className="text-xs text-muted uppercase tracking-widest mb-4">
            Cards <span className="normal-case">({cardsInCollection.length})</span>
          </p>
          <CardGrid cards={cardsInCollection} />
        </div>
      </main>
    </div>
  )
}
