import { Link } from 'react-router-dom'
import type { Collection } from '../types'

interface Props {
  collections: Collection[]
  parentId?: string
  depth?: number
}

export default function CollectionTree({ collections, parentId, depth = 0 }: Props) {
  const children = collections.filter((c) => c.parentId === parentId)
  if (children.length === 0) return null
  return (
    <ul className="space-y-0.5">
      {children.map((col) => (
        <li key={col.id}>
          <Link
            to={`/collection/${col.id}`}
            className="flex items-center gap-2 py-1.5 text-sm text-secondary hover:text-primary hover:bg-accent-subtle rounded transition-colors no-underline"
            style={{ paddingLeft: `${12 + depth * 12}px`, borderRadius: 'var(--radius-md)' }}
          >
            <span className="text-muted text-xs">▸</span>
            {col.name}
          </Link>
          <CollectionTree collections={collections} parentId={col.id} depth={depth + 1} />
        </li>
      ))}
    </ul>
  )
}
