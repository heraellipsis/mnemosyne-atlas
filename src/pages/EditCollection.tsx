import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useData } from '../store'

export default function EditCollection() {
  const { id } = useParams<{ id: string }>()
  const { collections, updateCollection } = useData()
  const navigate = useNavigate()

  const collection = collections.find((c) => c.id === id)

  const [name, setName] = useState(collection?.name ?? '')
  const [description, setDescription] = useState(collection?.description ?? '')

  if (!collection) {
    return (
      <div className="p-8 text-muted">
        Collection not found.{' '}
        <button onClick={() => navigate('/')} className="text-accent underline">
          Back
        </button>
      </div>
    )
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!name.trim()) return
    await updateCollection({ ...collection!, name: name.trim(), description: description.trim() || undefined })
    navigate(`/collection/${id}`)
  }

  const inputClass =
    'w-full px-3 py-2 text-sm border border-border bg-surface text-primary focus:outline-none focus:border-border-strong'

  return (
    <div className="flex min-h-screen">
      <main className="flex-1 p-8 max-w-xl">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-primary">Edit collection</h2>
          <p className="text-sm text-muted mt-1">{collection.name}</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-xs text-muted uppercase tracking-widest mb-2">Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className={inputClass}
              style={{ borderRadius: 'var(--radius-md)' }}
            />
          </div>

          <div>
            <label className="block text-xs text-muted uppercase tracking-widest mb-2">
              Description <span className="normal-case font-normal">(optional)</span>
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={4}
              className={inputClass}
              style={{ borderRadius: 'var(--radius-md)', resize: 'vertical' }}
            />
          </div>

          <div className="flex gap-3 pt-2">
            <button
              type="submit"
              className="px-5 py-2 text-sm font-semibold text-white"
              style={{ background: 'var(--color-accent)', borderRadius: 'var(--radius-md)' }}
            >
              Save changes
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
      </main>
    </div>
  )
}
