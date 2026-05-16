import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  // Collections
  const weimarPeriod = await prisma.collection.create({
    data: { name: 'Weimar Period', description: 'Germany 1919–1933' },
  })
  const bauhaus = await prisma.collection.create({
    data: {
      name: 'Bauhaus',
      description: 'School of design, art, and architecture',
      parentId: weimarPeriod.id,
    },
  })
  const visualThinking = await prisma.collection.create({
    data: { name: 'Visual Thinking', description: 'Methods and theorists of visual cognition' },
  })

  // Cards
  await prisma.card.create({
    data: {
      type: 'thinker',
      title: 'Aby Warburg',
      description:
        'German art historian (1866–1929), founder of the Kulturwissenschaftliche Bibliothek Warburg in Hamburg. Developed the concept of Pathosformel — the survival of antique emotional formulas in Renaissance art. His Mnemosyne Atlas (1924–1929) was an unfinished project: a series of large black cloth panels on which he pinned and repinned photographs, forming a moving atlas of visual memory.',
      coverImage:
        'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f5/Aby_Warburg.jpg/440px-Aby_Warburg.jpg',
      periodStart: '1866',
      periodEnd: '1929',
      periodLabel: 'Life',
      collections: { connect: [{ id: visualThinking.id }] },
    },
  })

  await prisma.card.create({
    data: {
      type: 'keyword',
      title: 'Pathosformel',
      description:
        "A term coined by Warburg to describe the survival and transformation of antique formulas for expressing intense emotional states — grief, ecstasy, triumph — across historical periods. The formula persists; its meaning shifts with each context. A mourning figure from a Roman sarcophagus reappears in a Renaissance lamentation with entirely different theological freight.",
      periodStart: '1905',
      periodLabel: "Warburg's Hamburg lectures",
      collections: { connect: [{ id: weimarPeriod.id }, { id: visualThinking.id }] },
    },
  })

  await prisma.card.create({
    data: {
      type: 'artefact',
      title: 'Mnemosyne Atlas (1924–1929)',
      description:
        "Warburg's unfinished pictorial atlas. Large black cloth panels on which photographs — reproductions of artworks, coins, stamps, newspaper cuttings — were arranged and rearranged. The atlas had no fixed form; it was a thinking tool, not a finished argument. Sixty-three panels survive in photographs taken shortly before Warburg's death.",
      coverImage:
        'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3b/Mnemosyne_Atlas.jpg/640px-Mnemosyne_Atlas.jpg',
      periodStart: '1924',
      periodEnd: '1929',
      collections: { connect: [{ id: visualThinking.id }] },
    },
  })

  await prisma.card.create({
    data: {
      type: 'event',
      title: 'Bauhaus founded',
      description:
        'Walter Gropius founded the Staatliches Bauhaus in Weimar in 1919, merging the Grand-Ducal School of Arts and Crafts with the Weimar Academy of Fine Art. Its stated aim was to unite fine art and applied craft under one roof — the building as a Gesamtkunstwerk. Moved to Dessau in 1925, then Berlin in 1932, before being closed by the Nazis in 1933.',
      periodStart: '1919',
      periodEnd: '1933',
      collections: { connect: [{ id: weimarPeriod.id }, { id: bauhaus.id }] },
    },
  })

  await prisma.card.create({
    data: {
      type: 'philosophy',
      title: 'Kulturwissenschaft',
      description:
        "Cultural science as developed in the Hamburg circle around Warburg, Cassirer, and Panofsky. Distinguished from Naturwissenschaft (natural science) by its method: interpretation over measurement, symbolic forms over causal laws. Warburg's library was organised not by author or period but by problem — a spatial argument about how ideas travel.",
      periodStart: '1900',
      periodEnd: '1933',
      periodLabel: 'Hamburg school',
      collections: { connect: [{ id: visualThinking.id }] },
    },
  })

  console.log('Seed complete.')
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect())
