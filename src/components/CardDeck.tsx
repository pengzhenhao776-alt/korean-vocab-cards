import { useState } from 'react'
import type { VocabCard } from '../types'
import FlipCard from './FlipCard'

interface Props {
  cards: VocabCard[]
}

export default function CardDeck({ cards }: Props) {
  const [index, setIndex] = useState(0)

  if (cards.length === 0) {
    return (
      <div className="flex min-h-[300px] items-center justify-center rounded-2xl bg-[--color-card] p-8 shadow-md">
        <p className="text-[--color-text-secondary]">暂无单词</p>
      </div>
    )
  }

  const goNext = () => setIndex((i) => Math.min(cards.length - 1, i + 1))
  const goPrev = () => setIndex((i) => Math.max(0, i - 1))

  // Touch swipe
  let touchStartX = 0
  const onTouchStart = (e: React.TouchEvent) => {
    touchStartX = e.touches[0].clientX
  }
  const onTouchEnd = (e: React.TouchEvent) => {
    const diff = touchStartX - e.changedTouches[0].clientX
    if (Math.abs(diff) > 60) {
      if (diff > 0) goNext()
      else goPrev()
    }
  }

  return (
    <div onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
      <FlipCard key={cards[index].id} card={cards[index]} />

      <div className="mt-4 flex items-center justify-between">
        <button
          onClick={goPrev}
          disabled={index === 0}
          className="rounded-full bg-[--color-card] px-5 py-2.5 text-sm font-medium shadow-sm transition-opacity disabled:opacity-30"
        >
          上一张
        </button>

        <span className="text-sm text-[--color-text-secondary]">
          {index + 1} / {cards.length}
        </span>

        <button
          onClick={goNext}
          disabled={index === cards.length - 1}
          className="rounded-full bg-[--color-card] px-5 py-2.5 text-sm font-medium shadow-sm transition-opacity disabled:opacity-30"
        >
          下一张
        </button>
      </div>

      {index === cards.length - 1 && (
        <div className="mt-4 text-center">
          <button
            onClick={() => setIndex(0)}
            className="rounded-full bg-gray-100 px-5 py-2 text-sm font-medium text-[--color-text-secondary] transition-colors hover:bg-gray-200"
          >
            复习完毕 · 再来一遍
          </button>
        </div>
      )}
    </div>
  )
}
