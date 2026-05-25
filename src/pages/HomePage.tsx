import { useNavigate } from 'react-router-dom'
import { vocabDecks } from '../data/vocab'

export default function HomePage() {
  const navigate = useNavigate()

  return (
    <div className="mx-auto max-w-2xl px-5 py-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold tracking-tight">延世韩国语 · 单词卡</h1>
        <p className="mt-1 text-sm text-[--color-text-secondary]">
          10 课 · 100 个核心词汇 · 点击卡片翻转查看释义
        </p>
      </div>

      <div className="space-y-3">
        {vocabDecks.map((deck) => (
          <div
            key={deck.id}
            onClick={() => navigate(`/deck/${deck.id}`)}
            className="cursor-pointer rounded-2xl bg-[--color-card] p-5 shadow-sm transition-shadow hover:shadow-md"
          >
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-semibold">{deck.title}</h3>
                <p className="mt-0.5 text-sm text-[--color-text-secondary]">
                  {deck.description}
                </p>
              </div>
              <div className="text-right shrink-0 ml-4">
                <span className="text-sm text-[--color-text-secondary]">
                  {deck.cards.length} 词
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-10 text-center">
        <p className="text-xs text-[--color-text-secondary]">
          基于延世大学《韩国语教程1》· 仅供个人学习使用
        </p>
      </div>
    </div>
  )
}
