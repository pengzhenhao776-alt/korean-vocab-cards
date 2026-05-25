export interface VocabCard {
  id: string
  front: string        // Korean word
  pronunciation: string // Romanized
  meaning: string       // Chinese meaning
  example: string       // Example sentence in Korean
  exampleMeaning: string // Example sentence in Chinese
  partOfSpeech: string  // e.g. "名词", "动词", "形容词"
  unit: number          // Textbook unit
}

export interface VocabDeck {
  id: string
  title: string
  description: string
  cards: VocabCard[]
}
