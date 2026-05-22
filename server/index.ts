import express from 'express'
import multer from 'multer'
import path from 'path'
import fs from 'fs'
import { PrismaClient } from '@prisma/client'
import type { Card, Collection } from '../src/types'

const app = express()
const prisma = new PrismaClient()

app.use(express.json())

// ── Image uploads ──────────────────────────────────────────────────────────

const uploadsDir = path.join(process.cwd(), 'public', 'uploads')
fs.mkdirSync(uploadsDir, { recursive: true })

const storage = multer.diskStorage({
  destination: uploadsDir,
  filename: (_req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase()
    cb(null, `${Date.now()}-${Math.random().toString(36).slice(2)}${ext}`)
  },
})

const upload = multer({
  storage,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10 MB
  fileFilter: (_req, file, cb) => {
    const allowed = ['image/jpeg', 'image/png', 'image/webp', 'image/gif']
    cb(null, allowed.includes(file.mimetype))
  },
})

app.post('/api/upload', upload.single('image'), (req, res) => {
  if (!req.file) return void res.status(400).json({ error: 'No valid image file received' })
  res.json({ url: `/uploads/${req.file.filename}` })
})

app.use('/uploads', express.static(uploadsDir))

// ── Helpers ────────────────────────────────────────────────────────────────

type PrismaCard = Awaited<ReturnType<typeof prisma.card.findFirst>> & {
  collections: { id: string }[]
  linkedTo: { id: string }[]
  linkedFrom: { id: string }[]
}

function toCard(p: NonNullable<PrismaCard>): Card {
  const linkedCardIds = [...new Set([
    ...p.linkedTo.map((c) => c.id),
    ...p.linkedFrom.map((c) => c.id),
  ])]
  return {
    id: p.id,
    type: p.type as Card['type'],
    title: p.title,
    description: p.description,
    coverImage: p.coverImage ?? undefined,
    period: p.periodStart
      ? { start: p.periodStart, end: p.periodEnd ?? undefined, label: p.periodLabel ?? undefined }
      : undefined,
    collectionIds: p.collections.map((c) => c.id),
    linkedCardIds,
    createdAt: p.createdAt.toISOString(),
    updatedAt: p.updatedAt.toISOString(),
  }
}

type PrismaCollection = Awaited<ReturnType<typeof prisma.collection.findFirst>>

function toCollection(p: NonNullable<PrismaCollection>): Collection {
  return {
    id: p.id,
    name: p.name,
    description: p.description ?? undefined,
    parentId: p.parentId ?? undefined,
    createdAt: p.createdAt.toISOString(),
  }
}

// ── Cards ──────────────────────────────────────────────────────────────────

app.get('/api/cards', async (_req, res) => {
  const cards = await prisma.card.findMany({
    include: {
      collections: { select: { id: true } },
      linkedTo: { select: { id: true } },
      linkedFrom: { select: { id: true } },
    },
    orderBy: { createdAt: 'desc' },
  })
  res.json(cards.map(toCard))
})

app.post('/api/cards', async (req, res) => {
  const { type, title, description, coverImage, period, collectionIds = [], linkedCardIds = [] } = req.body as Card
  const card = await prisma.card.create({
    data: {
      type,
      title,
      description,
      coverImage: coverImage ?? null,
      periodStart: period?.start ?? null,
      periodEnd: period?.end ?? null,
      periodLabel: period?.label ?? null,
      collections: collectionIds.length
        ? { connect: collectionIds.map((id: string) => ({ id })) }
        : undefined,
      linkedTo: linkedCardIds.length
        ? { connect: linkedCardIds.map((id: string) => ({ id })) }
        : undefined,
    },
    include: {
      collections: { select: { id: true } },
      linkedTo: { select: { id: true } },
      linkedFrom: { select: { id: true } },
    },
  })
  res.status(201).json(toCard(card))
})

app.put('/api/cards/:id', async (req, res) => {
  const { id } = req.params
  const { type, title, description, coverImage, period, collectionIds = [], linkedCardIds = [] } = req.body as Card
  const card = await prisma.card.update({
    where: { id },
    data: {
      type,
      title,
      description,
      coverImage: coverImage ?? null,
      periodStart: period?.start ?? null,
      periodEnd: period?.end ?? null,
      periodLabel: period?.label ?? null,
      collections: { set: collectionIds.map((cid: string) => ({ id: cid })) },
      linkedTo: { set: linkedCardIds.map((lid: string) => ({ id: lid })) },
    },
    include: {
      collections: { select: { id: true } },
      linkedTo: { select: { id: true } },
      linkedFrom: { select: { id: true } },
    },
  })
  res.json(toCard(card))
})

app.delete('/api/cards/:id', async (req, res) => {
  await prisma.card.delete({ where: { id: req.params.id } })
  res.status(204).send()
})

// ── Collections ────────────────────────────────────────────────────────────

app.get('/api/collections', async (_req, res) => {
  const collections = await prisma.collection.findMany({ orderBy: { createdAt: 'asc' } })
  res.json(collections.map(toCollection))
})

app.post('/api/collections', async (req, res) => {
  const { name, description, parentId } = req.body as Collection
  const collection = await prisma.collection.create({
    data: { name, description: description ?? null, parentId: parentId ?? null },
  })
  res.status(201).json(toCollection(collection))
})

app.put('/api/collections/:id', async (req, res) => {
  const { id } = req.params
  const { name, description, parentId } = req.body as Collection
  const collection = await prisma.collection.update({
    where: { id },
    data: { name, description: description ?? null, parentId: parentId ?? null },
  })
  res.json(toCollection(collection))
})

app.delete('/api/collections/:id', async (req, res) => {
  const { id } = req.params
  // Promote sub-collections to root before deleting
  await prisma.collection.updateMany({ where: { parentId: id }, data: { parentId: null } })
  await prisma.collection.delete({ where: { id } })
  res.status(204).send()
})

// ── Start ──────────────────────────────────────────────────────────────────

app.listen(3001, () => console.log('API server running on http://localhost:3001'))
