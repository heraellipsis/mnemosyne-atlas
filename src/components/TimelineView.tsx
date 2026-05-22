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
      const d = parseInt(a.period!.start, 10) - parseInt(b.period!.start, 10)
      return d !== 0 ? d : a.title.localeCompare(b.title)
    })
  const undated = cards.filter((c) => !c.period?.start)

  if (cards.length === 0) {
    return (
      <div className="flex items-center justify-center h-64 text-sm" style={{ color: 'var(--color-text-muted)' }}>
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
