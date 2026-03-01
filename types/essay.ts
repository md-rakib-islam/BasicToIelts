export type EssayTopic =
  | 'education'
  | 'environment'
  | 'technology'
  | 'health'
  | 'society'
  | 'culture'
  | 'economy'
  | 'government'

export interface Essay {
  id: string
  title: string
  question: string
  topic: EssayTopic
  type: 'task-1' | 'task-2'
  bandScore: number
  modelAnswer: string
  wordCount: number
  vocabularyHighlights: VocabularyHighlight[]
  analysis: {
    taskResponse: string
    coherenceCohesion: string
    lexicalResource: string
    grammaticalRange: string
  }
  createdAt: string
}

export interface VocabularyHighlight {
  word: string
  meaning: string
  example: string
  synonyms?: string[]
}

export interface EssayFilter {
  topic?: EssayTopic
  bandScore?: number
  type?: 'task-1' | 'task-2'
  search?: string
}
