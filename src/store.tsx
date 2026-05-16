import React, { createContext, useContext, useReducer } from 'react'
import type { Card, Collection } from './types'
import { mockCards, mockCollections } from './mockData'

interface State {
  cards: Card[]
  collections: Collection[]
}

type Action =
  | { type: 'ADD_CARD'; card: Card }
  | { type: 'ADD_COLLECTION'; collection: Collection }

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'ADD_CARD':
      return { ...state, cards: [action.card, ...state.cards] }
    case 'ADD_COLLECTION':
      return { ...state, collections: [...state.collections, action.collection] }
    default:
      return state
  }
}

const DataContext = createContext<{
  state: State
  dispatch: React.Dispatch<Action>
} | null>(null)

export function DataProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(reducer, {
    cards: mockCards,
    collections: mockCollections,
  })
  return (
    <DataContext.Provider value={{ state, dispatch }}>
      {children}
    </DataContext.Provider>
  )
}

export function useData() {
  const ctx = useContext(DataContext)
  if (!ctx) throw new Error('useData must be used inside DataProvider')
  return ctx
}
