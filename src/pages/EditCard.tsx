import { useParams, useNavigate } from 'react-router-dom'
import { useData } from '../store'
import CardForm from '../components/CardForm'

export default function EditCard() {
  const { id } = useParams<{ id: string }>()
  const { state } = useData()
  const navigate = useNavigate()

  const card = state.cards.find((c) => c.id === id)

  if (!card) {
    return (
      <div className="p-8 text-muted">
        Card not found.{' '}
        <button onClick={() => navigate('/')} className="text-accent underline">
          Back to browse
        </button>
      </div>
    )
  }

  return (
    <div className="flex min-h-screen">
      <main className="flex-1 p-8 max-w-3xl">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-primary">Edit card</h2>
          <p className="text-sm text-muted mt-1">{card.title}</p>
        </div>
        <CardForm initialCard={card} />
      </main>
    </div>
  )
}
