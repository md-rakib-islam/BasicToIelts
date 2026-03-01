export const IELTS_BAND_SCORES = [4.0, 4.5, 5.0, 5.5, 6.0, 6.5, 7.0, 7.5, 8.0, 8.5, 9.0]

export const PAYMENT_METHODS = [
  {
    id: 'bkash',
    name: 'bKash',
    icon: '💳',
    instructions: 'Send money to: 01XXXXXXXXX (demo)'
  },
  {
    id: 'nagad',
    name: 'Nagad',
    icon: '💰',
    instructions: 'Send money to: 01XXXXXXXXX (demo)'
  },
  {
    id: 'rocket',
    name: 'Rocket',
    icon: '🚀',
    instructions: 'Send money to: 01XXXXXXXXX (demo)'
  }
]

export const ESSAY_TOPICS = [
  'education',
  'environment',
  'technology',
  'health',
  'society',
  'culture',
  'economy',
  'government'
] as const

export const TEST_TYPES = ['listening', 'reading', 'writing', 'speaking'] as const

export const STORAGE_KEYS = {
  USER: 'ielts_user',
  ENROLLMENTS: 'ielts_enrollments',
  TEST_RESULTS: 'ielts_test_results',
  TEST_VIOLATIONS: 'ielts_test_violations',
  THEME: 'ielts_theme',
  COURSES: 'ielts_courses',
  ESSAYS: 'ielts_essays',
  CURRENT_TEST: 'ielts_current_test',
  TEST_ANSWERS: 'ielts_test_answers'
} as const

export const DEFAULT_AVATAR = 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop'
