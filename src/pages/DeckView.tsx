import { useParams, useNavigate } from 'react-router-dom'
import { vocabDecks } from '../data/vocab'
import CardDeck from '../components/CardDeck'

export default function DeckView() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const deck = vocabDecks.find((d) => d.id === id)

  if (!deck) {
    return (
      <div className="flex flex-col items-center justify-center gap-4 py-20">
        <p className="text-[--color-text-secondary]">未找到该单词本</p>
        <button
          onClick={() => navigate('/')}
          className="rounded-full bg-gray-100 px-6 py-2 text-sm font-medium"
        >
          返回首页
        </button>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-2xl px-5 py-8">
      <div className="mb-6 flex items-center gap-3">
        <button
          onClick={() => navigate('/')}
          className="rounded-full p-2 text-[--color-text-secondary] transition-colors hover:bg-gray-100"
        >
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 4l-6 6 6 6" />
          </svg>
        </button>
        <div>
          <h1 className="text-xl font-bold">{deck.title}</h1>
          <p className="text-xs text-[--color-text-secondary]">{deck.cards.length} 个单词</p>
        </div>
      </div>

      <CardDeck cards={deck.cards} />
    </div>
  )
}
