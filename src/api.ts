import type { Card, Collection } from './types'

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(path, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  })
  if (res.status === 204) return undefined as T
  if (!res.ok) throw new Error(`API error ${res.status}: ${await res.text()}`)
  return res.json()
}

// ── Cards ──────────────────────────────────────────────────────────────────

export const getCards = () => request<Card[]>('/api/cards')

export const createCard = (data: Omit<Card, 'id' | 'createdAt' | 'updatedAt'>) =>
  request<Card>('/api/cards', { method: 'POST', body: JSON.stringify(data) })

export const updateCard = (card: Card) =>
  request<Card>(`/api/cards/${card.id}`, { method: 'PUT', body: JSON.stringify(card) })

export const deleteCard = (id: string) =>
  request<void>(`/api/cards/${id}`, { method: 'DELETE' })

// ── Collections ────────────────────────────────────────────────────────────

export const getCollections = () => request<Collection[]>('/api/collections')

export const createCollection = (data: Omit<Collection, 'id' | 'createdAt'>) =>
  request<Collection>('/api/collections', { method: 'POST', body: JSON.stringify(data) })

export const updateCollection = (collection: Collection) =>
  request<Collection>(`/api/collections/${collection.id}`, {
    method: 'PUT',
    body: JSON.stringify(collection),
  })

export const deleteCollection = (id: string) =>
  request<void>(`/api/collections/${id}`, { method: 'DELETE' })
