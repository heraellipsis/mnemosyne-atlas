import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import type { CardType } from '../types'
import { useData } from '../store'
import CardTypeTag from '../components/CardTypeTag'
import Sidebar from '../components/Sidebar'

export default function CardDetail() {
  const { id } = useParams<{ id: string }>()
  const { cards, collections, deleteCard } = useData()
  const navigate = useNavigate()
  const [activeType, setActiveType] = useState<CardType | 'all'>('all')

  const card = cards.find((c) => c.id === id)

  if (!card) {
    return (
      <div className="p-8 text-muted">
        Card not found.{' '}
        <button onClick={() => navigate('/')} className="text-accent underline">
          Back to browse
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
          <button
            onClick={() => navigate(-1)}
            className="text-sm text-muted hover:text-primary"
          >
            ← Back
          </button>
          <div className="flex gap-2">
            <button
              onClick={() => navigate(`/card/${card.id}/edit`)}
              className="px-4 py-1.5 text-sm border border-border text-secondary hover:bg-accent-subtle hover:text-primary transition-colors"
              style={{ borderRadius: 'var(--radius-md)' }}
            >
              Edit
            </button>
            <button
              onClick={async () => {
                if (window.confirm(`Delete "${card.title}"? This cannot be undone.`)) {
                  await deleteCard(card.id)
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

        <div className="max-w-2xl">
          <CardTypeTag type={card.type} />

          <h1 className="text-3xl font-semibold text-primary mt-2 mb-1">{card.title}</h1>

          {card.period && (
            <p className="text-sm text-muted mb-6">
              {card.period.start}
              {card.period.end ? `–${card.period.end}` : ''}
              {card.period.label ? ` · ${card.period.label}` : ''}
            </p>
          )}

          {card.coverImage && (
            <img
              src={card.coverImage}
              alt={card.title}
              className="block"
              style={{
                maxWidth: 450,
                maxHeight: 450,
                width: 'auto',
                height: 'auto',
                margin: '0 auto 10px',
                borderRadius: 'var(--radius-md)',
                boxShadow: 'var(--shadow-panel)',
              }}
            />
          )}

          <div
            className="text-base text-secondary whitespace-pre-wrap"
            style={{ lineHeight: '1.8' }}
          >
            {card.description}
          </div>

          {card.collectionIds.length > 0 && (
            <div className="mt-8 pt-6 border-t border-border">
              <p className="text-xs text-muted uppercase tracking-widest mb-2">In collections</p>
              <div className="flex gap-2 flex-wrap">
                {card.collectionIds.map((colId) => {
                  const col = collections.find((c) => c.id === colId)
                  if (!col) return null
                  return (
                    <button
                      key={colId}
                      onClick={() => navigate(`/collection/${colId}`)}
                      className="px-3 py-1 text-xs text-accent border border-border hover:bg-accent-subtle transition-colors"
                      style={{ borderRadius: 'var(--radius-md)' }}
                    >
                      {col.name}
                    </button>
                  )
                })}
              </div>
            </div>
          )}

          {card.linkedCardIds.length > 0 && (
            <div className="mt-6 pt-6 border-t border-border">
              <p className="text-xs text-muted uppercase tracking-widest mb-2">Linked cards</p>
              <div className="flex gap-2 flex-wrap">
                {card.linkedCardIds.map((lid) => {
                  const linked = cards.find((c) => c.id === lid)
                  if (!linked) return null
                  return (
                    <button
                      key={lid}
                      onClick={() => navigate(`/card/${lid}`)}
                      className="px-3 py-1 text-xs text-accent border border-border hover:bg-accent-subtle transition-colors"
                      style={{ borderRadius: 'var(--radius-md)' }}
                    >
                      {linked.title}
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
