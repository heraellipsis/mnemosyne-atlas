import { useMemo } from 'react'
import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  Handle,
  Position,
  useNodesState,
  useEdgesState,
  type Node,
  type Edge,
  type NodeTypes,
} from '@xyflow/react'
import '@xyflow/react/dist/style.css'
import { useNavigate } from 'react-router-dom'
import type { Card } from '../types'

const TYPE_COLORS: Record<string, string> = {
  keyword:    'var(--type-keyword)',
  thinker:    'var(--type-thinker)',
  artefact:   'var(--type-artefact)',
  event:      'var(--type-event)',
  philosophy: 'var(--type-philosophy)',
}

// Defined outside component to avoid React Flow re-render warnings
function CardNode({ data }: { data: { card: Card; onClick: () => void } }) {
  const { card, onClick } = data
  const typeColor = TYPE_COLORS[card.type] ?? 'var(--color-border)'

  return (
    <>
    <Handle type="target" position={Position.Left} style={{ opacity: 0 }} />
    <div
      onClick={onClick}
      style={{
        background: 'var(--color-surface)',
        border: `1px solid var(--color-border)`,
        borderLeft: `3px solid ${typeColor}`,
        borderRadius: 'var(--radius-md)',
        padding: '8px 12px',
        minWidth: 140,
        maxWidth: 200,
        boxShadow: 'var(--shadow-card)',
        cursor: 'pointer',
        fontFamily: 'inherit',
      }}
    >
      <div
        style={{
          fontSize: 10,
          color: 'var(--color-text-muted)',
          textTransform: 'uppercase',
          letterSpacing: '1.5px',
          marginBottom: 2,
        }}
      >
        {card.type}
      </div>
      <div
        style={{
          fontSize: 13,
          fontWeight: 600,
          color: 'var(--color-text-primary)',
          lineHeight: 1.3,
        }}
      >
        {card.title}
      </div>
      {card.period && (
        <div style={{ fontSize: 11, color: 'var(--color-text-muted)', marginTop: 2 }}>
          {card.period.start}
          {card.period.end ? `–${card.period.end}` : ''}
        </div>
      )}
    </div>
    <Handle type="source" position={Position.Right} style={{ opacity: 0 }} />
    </>
  )
}

const nodeTypes: NodeTypes = { card: CardNode }

function buildInitialNodes(cards: Card[], navigate: (path: string) => void): Node[] {
  const cols = Math.max(1, Math.ceil(Math.sqrt(cards.length)))
  const H_GAP = 280
  const V_GAP = 160

  return cards.map((card, i) => ({
    id: card.id,
    type: 'card',
    position: {
      x: (i % cols) * H_GAP,
      y: Math.floor(i / cols) * V_GAP,
    },
    data: {
      card,
      onClick: () => navigate(`/card/${card.id}`),
    },
  }))
}

function buildInitialEdges(cards: Card[], visibleIds: Set<string>): Edge[] {
  const edgeSet = new Set<string>()
  const edges: Edge[] = []

  for (const card of cards) {
    for (const targetId of card.linkedCardIds) {
      if (!visibleIds.has(targetId)) continue
      const key = [card.id, targetId].sort().join('--')
      if (edgeSet.has(key)) continue
      edgeSet.add(key)
      edges.push({
        id: key,
        source: card.id,
        target: targetId,
        style: { stroke: 'var(--color-border-strong)', strokeWidth: 1.5 },
      })
    }
  }
  return edges
}

export default function ConnectionView({ cards }: { cards: Card[] }) {
  const navigate = useNavigate()

  const visibleIds = useMemo(() => new Set(cards.map((c) => c.id)), [cards])

  const initialNodes = useMemo(
    () => buildInitialNodes(cards, navigate),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [cards]
  )
  const initialEdges = useMemo(
    () => buildInitialEdges(cards, visibleIds),
    [cards, visibleIds]
  )

  const [nodes, , onNodesChange] = useNodesState(initialNodes)
  const [edges, , onEdgesChange] = useEdgesState(initialEdges)

  if (cards.length === 0) {
    return (
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          height: 256,
          color: 'var(--color-text-muted)',
          fontSize: 14,
        }}
      >
        No cards to display.
      </div>
    )
  }

  return (
    <div
      style={{
        width: '100%',
        height: 'calc(100vh - 160px)',
        border: '1px solid var(--color-border)',
        borderRadius: 'var(--radius-md)',
        background: 'var(--color-bg)',
        overflow: 'hidden',
      }}
    >
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        nodeTypes={nodeTypes}
        fitView
        fitViewOptions={{ padding: 0.2 }}
        minZoom={0.2}
        maxZoom={2}
      >
        <Background color="var(--color-border)" gap={24} size={1} />
        <Controls
          style={{
            background: 'var(--color-surface)',
            border: '1px solid var(--color-border)',
            borderRadius: 'var(--radius-md)',
          }}
        />
        <MiniMap
          style={{
            background: 'var(--color-surface)',
            border: '1px solid var(--color-border)',
          }}
          nodeColor={(node) => {
            const card = (node.data as { card?: Card })?.card
            return card ? (TYPE_COLORS[card.type] ?? '#ccc') : '#ccc'
          }}
        />
      </ReactFlow>
    </div>
  )
}
