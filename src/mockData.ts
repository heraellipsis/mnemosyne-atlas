import type { Card, Collection } from './types'

const now = new Date().toISOString()

export const mockCollections: Collection[] = [
  {
    id: 'col-1',
    name: 'Weimar Period',
    description: 'Germany 1919–1933',
    parentId: undefined,
    createdAt: now,
  },
  {
    id: 'col-2',
    name: 'Bauhaus',
    description: 'School of design, art, and architecture',
    parentId: 'col-1',
    createdAt: now,
  },
  {
    id: 'col-3',
    name: 'Visual Thinking',
    description: 'Methods and theorists of visual cognition',
    parentId: undefined,
    createdAt: now,
  },
]

export const mockCards: Card[] = [
  {
    id: 'card-1',
    type: 'thinker',
    title: 'Aby Warburg',
    description:
      'German art historian (1866–1929), founder of the Kulturwissenschaftliche Bibliothek Warburg in Hamburg. Developed the concept of Pathosformel — the survival of antique emotional formulas in Renaissance art. His Mnemosyne Atlas (1924–1929) was an unfinished project: a series of large black cloth panels on which he pinned and repinned photographs, forming a moving atlas of visual memory.',
    coverImage:
      'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f5/Aby_Warburg.jpg/440px-Aby_Warburg.jpg',
    period: { start: '1866', end: '1929', label: 'Life' },
    collectionIds: ['col-3'],
    createdAt: now,
    updatedAt: now,
  },
  {
    id: 'card-2',
    type: 'keyword',
    title: 'Pathosformel',
    description:
      'A term coined by Warburg to describe the survival and transformation of antique formulas for expressing intense emotional states — grief, ecstasy, triumph — across historical periods. The formula persists; its meaning shifts with each context. A mourning figure from a Roman sarcophagus reappears in a Renaissance lamentation with entirely different theological freight.',
    period: { start: '1905', label: "Warburg's Hamburg lectures" },
    collectionIds: ['col-1', 'col-3'],
    createdAt: now,
    updatedAt: now,
  },
  {
    id: 'card-3',
    type: 'artefact',
    title: 'Mnemosyne Atlas (1924–1929)',
    description:
      "Warburg's unfinished pictorial atlas. Large black cloth panels on which photographs — reproductions of artworks, coins, stamps, newspaper cuttings — were arranged and rearranged. The atlas had no fixed form; it was a thinking tool, not a finished argument. Sixty-three panels survive in photographs taken shortly before Warburg's death.",
    coverImage:
      'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3b/Mnemosyne_Atlas.jpg/640px-Mnemosyne_Atlas.jpg',
    period: { start: '1924', end: '1929' },
    collectionIds: ['col-3'],
    createdAt: now,
    updatedAt: now,
  },
  {
    id: 'card-4',
    type: 'event',
    title: 'Bauhaus founded',
    description:
      'Walter Gropius founded the Staatliches Bauhaus in Weimar in 1919, merging the Grand-Ducal School of Arts and Crafts with the Weimar Academy of Fine Art. Its stated aim was to unite fine art and applied craft under one roof — the building as a Gesamtkunstwerk. Moved to Dessau in 1925, then Berlin in 1932, before being closed by the Nazis in 1933.',
    period: { start: '1919', end: '1933' },
    collectionIds: ['col-1', 'col-2'],
    createdAt: now,
    updatedAt: now,
  },
  {
    id: 'card-5',
    type: 'philosophy',
    title: 'Kulturwissenschaft',
    description:
      "Cultural science as developed in the Hamburg circle around Warburg, Cassirer, and Panofsky. Distinguished from Naturwissenschaft (natural science) by its method: interpretation over measurement, symbolic forms over causal laws. Warburg's library was organised not by author or period but by problem — a spatial argument about how ideas travel.",
    period: { start: '1900', end: '1933', label: 'Hamburg school' },
    collectionIds: ['col-3'],
    createdAt: now,
    updatedAt: now,
  },
]
