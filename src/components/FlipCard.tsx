import { useState } from 'react'
import type { VocabCard } from '../types'

function speak(text: string, lang: string) {
  if (!('speechSynthesis' in window)) return
  window.speechSynthesis.cancel()
  const u = new SpeechSynthesisUtterance(text)
  u.lang = lang
  u.rate = 0.8
  window.speechSynthesis.speak(u)
}

interface Props {
  card: VocabCard
}

export default function FlipCard({ card }: Props) {
  const [flipped, setFlipped] = useState(false)

  return (
    <div>
      <div
        className="cursor-pointer select-none"
        style={{ perspective: '1000px' }}
        onClick={() => setFlipped((v) => !v)}
      >
        <div
          className="relative w-full transition-transform ease-in-out"
          style={{
            transformStyle: 'preserve-3d',
            transitionDuration: '0.6s',
            transform: flipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
          }}
        >
          {/* Front — Korean word */}
          <div
            className="flex min-h-[300px] flex-col items-center justify-center rounded-2xl bg-[--color-card] p-8 shadow-md"
            style={{ backfaceVisibility: 'hidden' }}
          >
            <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-[--color-text-secondary]">
              {card.partOfSpeech}
            </span>
            <p className="mt-6 text-center text-3xl font-bold leading-relaxed">
              {card.front}
            </p>
            <p className="mt-2 text-sm text-[--color-text-secondary]">
              [{card.pronunciation}]
            </p>
            <div className="mt-5 flex gap-2">
              <button
                onClick={(e) => { e.stopPropagation(); speak(card.front, 'ko-KR') }}
                className="rounded-full bg-gray-100 px-4 py-2 text-sm font-medium transition-colors hover:bg-gray-200"
              >
                朗读
              </button>
            </div>
            <p className="mt-4 text-xs text-[--color-text-secondary] opacity-50">
              点击翻转查看释义
            </p>
          </div>

          {/* Back — Meaning + Example */}
          <div
            className="absolute inset-0 flex flex-col rounded-2xl bg-[--color-card] p-8 shadow-md"
            style={{
              backfaceVisibility: 'hidden',
              transform: 'rotateY(180deg)',
            }}
          >
            <div className="mb-5">
              <p className="text-xs font-medium text-[--color-text-secondary]">释义</p>
              <p className="mt-1 text-xl font-semibold">{card.meaning}</p>
              <p className="mt-0.5 text-sm text-[--color-text-secondary]">
                [{card.pronunciation}]
              </p>
            </div>

            <div className="mb-5">
              <p className="text-xs font-medium text-[--color-text-secondary]">例句</p>
              <p className="mt-1 text-lg leading-relaxed">{card.example}</p>
              <p className="mt-0.5 text-sm text-[--color-text-secondary]">
                {card.exampleMeaning}
              </p>
            </div>

            <div className="mt-auto flex gap-2">
              <button
                onClick={(e) => { e.stopPropagation(); speak(card.example, 'ko-KR') }}
                className="rounded-full bg-gray-100 px-4 py-2 text-sm font-medium transition-colors hover:bg-gray-200"
              >
                朗读例句
              </button>
            </div>

            <div className="mt-3">
              <span className="inline-block rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-[--color-text-secondary]">
                第{card.unit}课
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
