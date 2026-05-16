import CardForm from '../components/CardForm'

export default function NewCard() {
  return (
    <div className="flex min-h-screen">
      <main className="flex-1 p-8 max-w-3xl">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-primary">New index card</h2>
          <p className="text-sm text-muted mt-1">
            Fill in what you know. You can always come back and add more.
          </p>
        </div>
        <CardForm />
      </main>
    </div>
  )
}
