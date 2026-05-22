export type CardType =
  | 'keyword'
  | 'thinker'
  | 'artefact'
  | 'event'
  | 'philosophy'

export interface TimePeriod {
  start: string
  end?: string
  label?: string
}

export interface Card {
  id: string
  type: CardType
  title: string
  description: string
  coverImage?: string
  period?: TimePeriod
  collectionIds: string[]
  linkedCardIds: string[]
  createdAt: string
  updatedAt: string
}

export interface Collection {
  id: string
  name: string
  description?: string
  parentId?: string
  createdAt: string
}
