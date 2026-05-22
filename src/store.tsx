import React, { createContext, useContext, useState, useEffect, useCallback } from 'react'
import type { Card, Collection } from './types'
import * as api from './api'

interface DataContextValue {
  cards: Card[]
  collections: Collection[]
  isLoading: boolean
  addCard: (data: Omit<Card, 'id' | 'createdAt' | 'updatedAt'>) => Promise<void>
  updateCard: (card: Card) => Promise<void>
  deleteCard: (id: string) => Promise<void>
  addCollection: (data: Omit<Collection, 'id' | 'createdAt'>) => Promise<void>
  updateCollection: (collection: Collection) => Promise<void>
  deleteCollection: (id: string) => Promise<void>
}

const DataContext = createContext<DataContextValue | null>(null)

export function DataProvider({ children }: { children: React.ReactNode }) {
  const [cards, setCards] = useState<Card[]>([])
  const [collections, setCollections] = useState<Collection[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    Promise.all([api.getCards(), api.getCollections()]).then(([c, col]) => {
      setCards(c)
      setCollections(col)
      setIsLoading(false)
    })
  }, [])

  const addCard = useCallback(async (data: Omit<Card, 'id' | 'createdAt' | 'updatedAt'>) => {
    const card = await api.createCard(data)
    setCards((prev) => [card, ...prev])
  }, [])

  const updateCard = useCallback(async (card: Card) => {
    const updated = await api.updateCard(card)
    setCards((prev) => {
      const oldCard = prev.find((c) => c.id === updated.id)
      const oldLinked = new Set(oldCard?.linkedCardIds ?? [])
      const newLinked = new Set(updated.linkedCardIds)
      const added = updated.linkedCardIds.filter((id) => !oldLinked.has(id))
      const removed = (oldCard?.linkedCardIds ?? []).filter((id) => !newLinked.has(id))
      return prev.map((c) => {
        if (c.id === updated.id) return updated
        if (added.includes(c.id)) return { ...c, linkedCardIds: [...new Set([...c.linkedCardIds, updated.id])] }
        if (removed.includes(c.id)) return { ...c, linkedCardIds: c.linkedCardIds.filter((id) => id !== updated.id) }
        return c
      })
    })
  }, [])

  const deleteCard = useCallback(async (id: string) => {
    await api.deleteCard(id)
    setCards((prev) =>
      prev
        .filter((c) => c.id !== id)
        .map((c) => ({ ...c, linkedCardIds: c.linkedCardIds.filter((lid) => lid !== id) }))
    )
  }, [])

  const addCollection = useCallback(async (data: Omit<Collection, 'id' | 'createdAt'>) => {
    const collection = await api.createCollection(data)
    setCollections((prev) => [...prev, collection])
  }, [])

  const updateCollection = useCallback(async (collection: Collection) => {
    const updated = await api.updateCollection(collection)
    setCollections((prev) => prev.map((c) => (c.id === updated.id ? updated : c)))
  }, [])

  const deleteCollection = useCallback(async (id: string) => {
    await api.deleteCollection(id)
    setCollections((prev) =>
      prev
        .filter((c) => c.id !== id)
        .map((c) => (c.parentId === id ? { ...c, parentId: undefined } : c))
    )
    setCards((prev) =>
      prev.map((c) => ({ ...c, collectionIds: c.collectionIds.filter((cid) => cid !== id) }))
    )
  }, [])

  return (
    <DataContext.Provider
      value={{
        cards,
        collections,
        isLoading,
        addCard,
        updateCard,
        deleteCard,
        addCollection,
        updateCollection,
        deleteCollection,
      }}
    >
      {children}
    </DataContext.Provider>
  )
}

export function useData() {
  const ctx = useContext(DataContext)
  if (!ctx) throw new Error('useData must be used inside DataProvider')
  return ctx
}
