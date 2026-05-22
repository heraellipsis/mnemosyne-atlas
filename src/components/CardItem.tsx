import { Link } from 'react-router-dom'
import type { Card } from '../types'
import { useData } from '../store'
import CardTypeTag from './CardTypeTag'

export default function CardItem({ card }: { card: Card }) {
  const { cards } = useData()
  const linkedCards = card.linkedCardIds
    .map((lid) => cards.find((c) => c.id === lid))
    .filter((c): c is Card => !!c)

  return (
    <Link
      to={`/card/${card.id}`}
      className="block bg-surface border border-border hover:border-border-strong hover:shadow-md transition-all no-underline"
      style={{ boxShadow: 'var(--shadow-card)', borderRadius: 'var(--radius-md)' }}
    >
      {card.coverImage && (
        <div className="w-full h-36 overflow-hidden" style={{ borderRadius: '4px 4px 0 0' }}>
          <img src={card.coverImage} alt={card.title} className="w-full h-full object-cover" />
        </div>
      )}
      <div className="p-4" style={card.coverImage ? { paddingTop: 10 } : undefined}>
        <CardTypeTag type={card.type} />
        <h3 className="mt-2 text-base font-semibold text-primary leading-tight">{card.title}</h3>
        {card.period && (
          <p className="mt-1 text-xs text-muted">
            {card.period.start}
            {card.period.end ? `–${card.period.end}` : ''}
            {card.period.label ? ` · ${card.period.label}` : ''}
          </p>
        )}
        <p className="mt-2 text-sm text-secondary line-clamp-3">{card.description}</p>

        {linkedCards.length > 0 && (
          <div className="mt-3 pt-3 border-t border-border flex flex-wrap gap-1">
            {linkedCards.map((linked) => (
              <span
                key={linked.id}
                style={{
                  display: 'inline-block',
                  padding: '1px 6px',
                  fontSize: 10,
                  border: '1px solid var(--color-border)',
                  borderRadius: 'var(--radius-sm)',
                  color: 'var(--color-text-muted)',
                  background: 'var(--color-bg)',
                  letterSpacing: '0.3px',
                }}
              >
                {linked.title}
              </span>
            ))}
          </div>
        )}
      </div>
    </Link>
  )
}
