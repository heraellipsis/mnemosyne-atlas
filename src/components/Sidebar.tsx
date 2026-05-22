import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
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
  query?: string
  onQueryChange?: (q: string) => void
}

export default function Sidebar({ activeType, onTypeChange, query, onQueryChange }: Props) {
  const { collections } = useData()
  const navigate = useNavigate()
  const [searchFocused, setSearchFocused] = useState(false)

  return (
    <aside
      className="fixed top-0 left-0 h-full bg-surface border-r border-border flex flex-col"
      style={{ width: 'var(--sidebar-width)' }}
    >
      <div className="px-4 py-5 border-b border-border">
        <h1 className="text-sm font-bold text-primary tracking-wide">Mnemosyne Atlas</h1>
      </div>

      <div className="px-4 py-3">
        <button
          onClick={() => navigate('/card/new')}
          className="w-full py-2 text-sm font-semibold text-white"
          style={{ background: 'var(--color-accent)', borderRadius: 'var(--radius-md)' }}
        >
          + New card
        </button>
      </div>

      {onQueryChange && (
        <div className="px-3 pb-2">
          <div style={{ position: 'relative' }}>
            <input
              type="text"
              value={query ?? ''}
              onChange={(e) => onQueryChange(e.target.value)}
              onFocus={() => setSearchFocused(true)}
              onBlur={() => setSearchFocused(false)}
              placeholder="Search cards…"
              style={{
                width: '100%',
                boxSizing: 'border-box',
                border: `1px solid ${searchFocused ? 'var(--color-accent)' : 'var(--color-border)'}`,
                borderRadius: 'var(--radius-md)',
                fontFamily: 'inherit',
                fontSize: 13,
                padding: '6px 28px 6px 10px',
                background: 'var(--color-surface)',
                color: 'var(--color-text-primary)',
                outline: 'none',
              }}
            />
            {(query?.length ?? 0) > 0 && (
              <button
                onClick={() => onQueryChange('')}
                aria-label="Clear search"
                style={{
                  position: 'absolute',
                  right: 6,
                  top: '50%',
                  transform: 'translateY(-50%)',
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  color: 'var(--color-text-muted)',
                  fontSize: 14,
                  padding: '0 2px',
                  lineHeight: 1,
                }}
              >
                ×
              </button>
            )}
          </div>
        </div>
      )}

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

      <div className="px-3 pt-4 flex-1 overflow-y-auto">
        <p className="px-2 mb-1 text-xs text-muted uppercase tracking-widest">Collections</p>
        <CollectionTree collections={collections} parentId={undefined} />
      </div>
    </aside>
  )
}
