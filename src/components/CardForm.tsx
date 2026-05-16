import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import type { Card, CardType } from '../types'
import { useData } from '../store'
import CardTypeTag from './CardTypeTag'

const CARD_TYPES: CardType[] = ['keyword', 'thinker', 'artefact', 'event', 'philosophy']

const TYPE_LABELS: Record<CardType, string> = {
  keyword: 'Keyword / Vocabulary',
  thinker: 'Thinker',
  artefact: 'Artefact',
  event: 'Event',
  philosophy: 'Philosophy / Movement / Zeitgeist',
}

interface Props {
  initialCard?: Card
}

export default function CardForm({ initialCard }: Props) {
  const { addCard, updateCard } = useData()
  const navigate = useNavigate()

  const [type, setType] = useState<CardType>(initialCard?.type ?? 'thinker')
  const [title, setTitle] = useState(initialCard?.title ?? '')
  const [description, setDescription] = useState(initialCard?.description ?? '')
  const [coverImage, setCoverImage] = useState(initialCard?.coverImage ?? '')
  const [imageMode, setImageMode] = useState<'url' | 'upload'>('url')
  const [uploading, setUploading] = useState(false)
  const [periodStart, setPeriodStart] = useState(initialCard?.period?.start ?? '')
  const [periodEnd, setPeriodEnd] = useState(initialCard?.period?.end ?? '')
  const [periodLabel, setPeriodLabel] = useState(initialCard?.period?.label ?? '')
  const [saving, setSaving] = useState(false)

  async function handleFileUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return
    setUploading(true)
    const form = new FormData()
    form.append('image', file)
    const res = await fetch('/api/upload', { method: 'POST', body: form })
    const { url } = await res.json()
    setCoverImage(url)
    setUploading(false)
  }

  const isEditing = !!initialCard

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!title.trim()) return
    setSaving(true)

    const data = {
      type,
      title: title.trim(),
      description: description.trim(),
      coverImage: coverImage.trim() || undefined,
      period: periodStart.trim()
        ? {
            start: periodStart.trim(),
            end: periodEnd.trim() || undefined,
            label: periodLabel.trim() || undefined,
          }
        : undefined,
      collectionIds: initialCard?.collectionIds ?? [],
    }

    if (isEditing) {
      await updateCard({ ...initialCard, ...data, updatedAt: new Date().toISOString() })
      navigate(`/card/${initialCard.id}`)
    } else {
      await addCard(data)
      navigate('/')
    }
  }

  const inputClass =
    'w-full px-3 py-2 text-sm border border-border bg-surface text-primary focus:outline-none focus:border-border-strong'

  return (
    <form onSubmit={handleSubmit} className="max-w-2xl space-y-6">
      {/* Card type */}
      <div>
        <label className="block text-xs text-muted uppercase tracking-widest mb-2">Card type</label>
        <div className="grid grid-cols-1 gap-1">
          {CARD_TYPES.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setType(t)}
              className={`text-left px-3 py-2 border text-sm transition-colors ${
                type === t
                  ? 'border-border-strong bg-accent-subtle'
                  : 'border-border bg-surface hover:bg-accent-subtle'
              }`}
              style={{ borderRadius: 'var(--radius-md)' }}
            >
              <CardTypeTag type={t} />
              <span className="ml-3 text-secondary">{TYPE_LABELS[t]}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Title */}
      <div>
        <label className="block text-xs text-muted uppercase tracking-widest mb-2">Title</label>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="e.g. Aby Warburg"
          required
          className={inputClass}
          style={{ borderRadius: 'var(--radius-md)' }}
        />
      </div>

      {/* Description */}
      <div>
        <label className="block text-xs text-muted uppercase tracking-widest mb-2">
          Description{' '}
          <span className="normal-case text-muted font-normal">(≤500 words)</span>
        </label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Write a description..."
          rows={10}
          className={inputClass}
          style={{ borderRadius: 'var(--radius-md)', resize: 'vertical', lineHeight: '1.7' }}
        />
      </div>

      {/* Cover image */}
      <div>
        <label className="block text-xs text-muted uppercase tracking-widest mb-2">Cover image</label>

        {/* Mode toggle */}
        <div className="flex mb-2 border border-border rounded overflow-hidden" style={{ borderRadius: 'var(--radius-md)', width: 'fit-content' }}>
          {(['url', 'upload'] as const).map((mode) => (
            <button
              key={mode}
              type="button"
              onClick={() => setImageMode(mode)}
              className={`px-4 py-1.5 text-xs font-semibold transition-colors ${
                imageMode === mode
                  ? 'bg-accent text-white'
                  : 'bg-surface text-muted hover:text-primary'
              }`}
            >
              {mode === 'url' ? 'Paste URL' : 'Upload file'}
            </button>
          ))}
        </div>

        {imageMode === 'url' ? (
          <input
            type="url"
            value={coverImage}
            onChange={(e) => setCoverImage(e.target.value)}
            placeholder="https://..."
            className={inputClass}
            style={{ borderRadius: 'var(--radius-md)' }}
          />
        ) : (
          <div>
            <label
              className="flex items-center gap-3 px-4 py-3 border border-border border-dashed cursor-pointer hover:bg-accent-subtle transition-colors"
              style={{ borderRadius: 'var(--radius-md)' }}
            >
              <span className="text-sm text-muted">
                {uploading ? 'Uploading…' : 'Choose an image (JPEG, PNG, WebP, GIF · max 10 MB)'}
              </span>
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp,image/gif"
                onChange={handleFileUpload}
                className="sr-only"
                disabled={uploading}
              />
            </label>
            {coverImage && imageMode === 'upload' && (
              <p className="mt-1 text-xs text-muted truncate">Saved: {coverImage}</p>
            )}
          </div>
        )}

        {/* Preview */}
        {coverImage && (
          <div className="mt-3">
            <img
              src={coverImage}
              alt="Cover preview"
              className="h-32 object-cover"
              style={{ borderRadius: 'var(--radius-md)', boxShadow: 'var(--shadow-card)' }}
              onError={(e) => { (e.target as HTMLImageElement).style.display = 'none' }}
            />
          </div>
        )}
      </div>

      {/* Time period */}
      <div>
        <label className="block text-xs text-muted uppercase tracking-widest mb-2">
          Time period
        </label>
        <div className="grid grid-cols-3 gap-2">
          <div>
            <p className="text-xs text-muted mb-1">Start</p>
            <input
              type="text"
              value={periodStart}
              onChange={(e) => setPeriodStart(e.target.value)}
              placeholder="e.g. 1919"
              className={inputClass}
              style={{ borderRadius: 'var(--radius-md)' }}
            />
          </div>
          <div>
            <p className="text-xs text-muted mb-1">End (optional)</p>
            <input
              type="text"
              value={periodEnd}
              onChange={(e) => setPeriodEnd(e.target.value)}
              placeholder="e.g. 1933"
              className={inputClass}
              style={{ borderRadius: 'var(--radius-md)' }}
            />
          </div>
          <div>
            <p className="text-xs text-muted mb-1">Label (optional)</p>
            <input
              type="text"
              value={periodLabel}
              onChange={(e) => setPeriodLabel(e.target.value)}
              placeholder="e.g. Weimar period"
              className={inputClass}
              style={{ borderRadius: 'var(--radius-md)' }}
            />
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex gap-3 pt-2">
        <button
          type="submit"
          disabled={saving}
          className="px-5 py-2 text-sm font-semibold text-white disabled:opacity-50"
          style={{ background: 'var(--color-accent)', borderRadius: 'var(--radius-md)' }}
        >
          {saving ? 'Saving…' : isEditing ? 'Save changes' : 'Save card'}
        </button>
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="px-5 py-2 text-sm text-secondary border border-border"
          style={{ borderRadius: 'var(--radius-md)' }}
        >
          Cancel
        </button>
      </div>
    </form>
  )
}
