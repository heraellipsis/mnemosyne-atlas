import { Link } from 'react-router-dom'
import type { Card } from '../types'
import CardTypeTag from './CardTypeTag'

export default function CardItem({ card }: { card: Card }) {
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
      <div className="p-4">
        <CardTypeTag type={card.type} />
        <h3 className="mt-2 text-base font-bold text-primary leading-tight">{card.title}</h3>
        {card.period && (
          <p className="mt-1 text-xs text-muted">
            {card.period.start}
            {card.period.end ? `–${card.period.end}` : ''}
            {card.period.label ? ` · ${card.period.label}` : ''}
          </p>
        )}
        <p className="mt-2 text-sm text-secondary line-clamp-3">{card.description}</p>
      </div>
    </Link>
  )
}
