interface AIFeedback {
  grammarScore: number
  vocabularyScore: number
  coherenceScore: number
  overallScore: number
  feedback: string
  suggestions: string[]
}

const grammarFeedbacks = [
  'Your grammar is generally accurate with a good range of complex structures.',
  'Excellent command of grammatical structures with minimal errors.',
  'Good control of grammar, though some minor errors are present.',
  'Grammar usage is adequate but could benefit from more variety in sentence structures.',
  'Some grammatical errors affect readability. Focus on subject-verb agreement and tenses.'
]

const vocabularyFeedbacks = [
  'Wide range of vocabulary used appropriately and accurately.',
  'Good vocabulary range with some less common items used effectively.',
  'Adequate vocabulary for the task, though more sophisticated words would enhance your writing.',
  'Limited vocabulary range. Try to incorporate more topic-specific terminology.',
  'Vocabulary is basic and repetitive. Expand your word choice for higher scores.'
]

const coherenceFeedbacks = [
  'Ideas flow logically with excellent use of cohesive devices.',
  'Well-organized response with clear progression of ideas.',
  'Adequate organization though transitions could be smoother.',
  'Ideas are present but lack clear connection. Use more linking words.',
  'Organization is unclear. Work on paragraph structure and logical flow.'
]

const suggestions = [
  'Use a wider range of complex sentence structures',
  'Incorporate more advanced vocabulary and collocations',
  'Improve paragraph coherence with better linking devices',
  'Develop your ideas more fully with specific examples',
  'Check spelling and punctuation carefully',
  'Vary your sentence openings for better flow',
  'Use more topic-specific terminology',
  'Ensure clear topic sentences for each paragraph',
  'Balance your arguments more evenly',
  'Proofread to eliminate minor grammatical errors'
]

export function generateAIFeedback(text: string, wordCount: number): AIFeedback {
  // Generate random but realistic scores
  const grammarScore = Math.round((Math.random() * 3 + 5.5) * 2) / 2 // 5.5-8.5
  const vocabularyScore = Math.round((Math.random() * 3 + 5.5) * 2) / 2
  const coherenceScore = Math.round((Math.random() * 3 + 5.5) * 2) / 2

  const overallScore = Math.round(((grammarScore + vocabularyScore + coherenceScore) / 3) * 2) / 2

  // Select appropriate feedback based on scores
  const grammarIndex = Math.floor((grammarScore - 5.5) / 3 * 4)
  const vocabularyIndex = Math.floor((vocabularyScore - 5.5) / 3 * 4)
  const coherenceIndex = Math.floor((coherenceScore - 5.5) / 3 * 4)

  const grammarFeedback = grammarFeedbacks[Math.max(0, Math.min(4, grammarIndex))]
  const vocabularyFeedback = vocabularyFeedbacks[Math.max(0, Math.min(4, vocabularyIndex))]
  const coherenceFeedback = coherenceFeedbacks[Math.max(0, Math.min(4, coherenceIndex))]

  const feedback = `
**Grammar and Accuracy (Band ${grammarScore}):**
${grammarFeedback}

**Vocabulary and Lexical Resource (Band ${vocabularyScore}):**
${vocabularyFeedback}

**Coherence and Cohesion (Band ${coherenceScore}):**
${coherenceFeedback}

**Word Count:** ${wordCount} words

**Overall Estimated Band Score:** ${overallScore}
`.trim()

  // Randomly select 3-5 suggestions
  const selectedSuggestions = suggestions
    .sort(() => Math.random() - 0.5)
    .slice(0, Math.floor(Math.random() * 3) + 3)

  return {
    grammarScore,
    vocabularyScore,
    coherenceScore,
    overallScore,
    feedback,
    suggestions: selectedSuggestions
  }
}
