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
