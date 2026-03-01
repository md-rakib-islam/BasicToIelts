import { MockTest, TestSection, WritingTask, Question } from '@/types'

// Reading Test Questions
const readingQuestions: Question[] = [
  {
    id: 'r1',
    type: 'multiple-choice',
    question: 'What is the main purpose of the passage?',
    options: [
      'To describe the history of climate change',
      'To explain the effects of global warming',
      'To propose solutions for environmental issues',
      'To compare different climate patterns'
    ],
    correctAnswer: 'To explain the effects of global warming',
    points: 1,
    order: 1
  },
  {
    id: 'r2',
    type: 'true-false-not-given',
    question: 'Scientists agree that human activities are the primary cause of climate change.',
    options: ['True', 'False', 'Not Given'],
    correctAnswer: 'True',
    points: 1,
    order: 2
  },
  {
    id: 'r3',
    type: 'true-false-not-given',
    question: 'The Arctic ice has completely melted in the last decade.',
    options: ['True', 'False', 'Not Given'],
    correctAnswer: 'False',
    points: 1,
    order: 3
  },
  {
    id: 'r4',
    type: 'fill-in-blank',
    question: 'Rising temperatures have led to more frequent _____ in coastal areas.',
    correctAnswer: 'floods',
    points: 1,
    order: 4
  },
  {
    id: 'r5',
    type: 'fill-in-blank',
    question: 'Carbon dioxide levels have increased by _____ percent since the industrial revolution.',
    correctAnswer: '40',
    points: 1,
    order: 5
  }
]

// Listening Test Questions
const listeningQuestions: Question[] = [
  {
    id: 'l1',
    type: 'fill-in-blank',
    question: 'The speaker is calling about a _____ appointment.',
    correctAnswer: 'doctor',
    points: 1,
    order: 1
  },
  {
    id: 'l2',
    type: 'multiple-choice',
    question: 'When does the conversation take place?',
    options: ['Morning', 'Afternoon', 'Evening', 'Night'],
    correctAnswer: 'Afternoon',
    points: 1,
    order: 2
  },
  {
    id: 'l3',
    type: 'fill-in-blank',
    question: 'The appointment is scheduled for _____ .',
    correctAnswer: 'Tuesday',
    points: 1,
    order: 3
  },
  {
    id: 'l4',
    type: 'multiple-choice',
    question: 'What is the main topic of the lecture?',
    options: [
      'Ancient civilizations',
      'Modern architecture',
      'Environmental science',
      'Economic theory'
    ],
    correctAnswer: 'Ancient civilizations',
    points: 1,
    order: 4
  },
  {
    id: 'l5',
    type: 'fill-in-blank',
    question: 'The professor mentions that the discovery was made in _____ .',
    correctAnswer: '1922',
    points: 1,
    order: 5
  }
]

// Writing Tasks
const writingTasks: WritingTask[] = [
  {
    id: 'w1',
    taskNumber: 1,
    title: 'Academic Writing Task 1',
    description: 'Describe the graph showing internet usage trends',
    instructions: 'The graph below shows the percentage of households with internet access in different countries from 2010 to 2020. Summarize the information by selecting and reporting the main features, and make comparisons where relevant.',
    minimumWords: 150,
    imageUrl: 'https://via.placeholder.com/600x400/0066cc/ffffff?text=Internet+Usage+Graph'
  },
  {
    id: 'w2',
    taskNumber: 2,
    title: 'Academic Writing Task 2',
    description: 'Essay on education technology',
    instructions: 'Some people believe that technology has made learning more engaging and effective, while others argue that it has led to decreased attention spans and superficial understanding. Discuss both views and give your own opinion. Write at least 250 words.',
    minimumWords: 250
  }
]

// Mock Test 1: Full IELTS Test
export const mockTests: MockTest[] = [
  {
    id: 'test-1',
    title: 'IELTS Academic Full Mock Test 1',
    description: 'Complete IELTS Academic test with all four modules: Listening, Reading, Writing, and Speaking',
    type: 'full',
    difficulty: 'Medium',
    totalDuration: 165, // 2 hours 45 minutes
    createdAt: '2024-01-01',
    sections: [
      {
        id: 'listening-1',
        name: 'Listening Test',
        type: 'listening',
        duration: 30,
        instructions: 'You will hear a number of recordings and answer questions. You have 30 minutes to complete all 4 sections, plus 10 minutes to transfer your answers.',
        audioUrl: 'https://example.com/audio/listening-test-1.mp3',
        questions: [
          ...listeningQuestions,
          {
            id: 'l6',
            type: 'matching',
            question: 'Match the speakers with their opinions',
            options: ['Speaker A', 'Speaker B', 'Speaker C', 'Speaker D'],
            correctAnswer: 'Speaker B',
            points: 1,
            order: 6
          },
          {
            id: 'l7',
            type: 'fill-in-blank',
            question: 'The research was conducted over a period of _____ months.',
            correctAnswer: 'six',
            points: 1,
            order: 7
          },
          {
            id: 'l8',
            type: 'multiple-choice',
            question: 'What does the speaker recommend?',
            options: [
              'Immediate action',
              'Further research',
              'Public consultation',
              'Government intervention'
            ],
            correctAnswer: 'Further research',
            points: 1,
            order: 8
          },
          {
            id: 'l9',
            type: 'fill-in-blank',
            question: 'The study found that _____ percent of participants showed improvement.',
            correctAnswer: '75',
            points: 1,
            order: 9
          },
          {
            id: 'l10',
            type: 'true-false-not-given',
            question: 'The speaker has personal experience with the topic discussed.',
            options: ['True', 'False', 'Not Given'],
            correctAnswer: 'True',
            points: 1,
            order: 10
          }
        ]
      },
      {
        id: 'reading-1',
        name: 'Reading Test',
        type: 'reading',
        duration: 60,
        instructions: 'Read the passages and answer the questions. You have 60 minutes to complete all 3 passages with 40 questions in total.',
        passage: `Climate Change and Its Global Impact

The Earth's climate has been changing throughout history, but the current warming trend is of particular significance because most of it is extremely likely to be the result of human activity since the mid-20th century. Scientific evidence for warming of the climate system is unequivocal.

The current warming trend is proceeding at a rate that is unprecedented over decades to millennia. Earth-orbiting satellites and other technological advances have enabled scientists to see the big picture, collecting many different types of information about our planet and its climate on a global scale. This body of data, collected over many years, reveals the signals of a changing climate.

The heat-trapping nature of carbon dioxide and other gases was demonstrated in the mid-19th century. Their ability to affect the transfer of infrared energy through the atmosphere is the scientific basis of many instruments flown by NASA. There is no question that increased levels of greenhouse gases must cause Earth to warm in response.

Ice cores drawn from Greenland, Antarctica, and tropical mountain glaciers show that Earth's climate responds to changes in greenhouse gas levels. Ancient evidence can also be found in tree rings, ocean sediments, coral reefs, and layers of sedimentary rocks. This ancient, or paleoclimate, evidence reveals that current warming is occurring roughly ten times faster than the average rate of ice-age-recovery warming.

The evidence for rapid climate change is compelling. Global temperature rise, warming oceans, shrinking ice sheets, glacial retreat, decreased snow cover, sea level rise, declining Arctic sea ice, extreme weather events, and ocean acidification all point to a planet experiencing significant environmental changes.

The impacts of climate change are already being felt worldwide. More frequent and intense drought, storms, heat waves, rising sea levels, melting glaciers, and warming oceans can directly harm animals, destroy the places they live, and wreak havoc on people's livelihoods and communities.`,
        questions: [
          ...readingQuestions,
          {
            id: 'r6',
            type: 'matching',
            question: 'Match the evidence type with its source',
            options: ['Ice cores', 'Tree rings', 'Ocean sediments', 'Coral reefs'],
            correctAnswer: 'Ice cores',
            points: 1,
            order: 6
          },
          {
            id: 'r7',
            type: 'short-answer',
            question: 'According to the passage, how much faster is current warming compared to ice-age recovery? (Write a number)',
            correctAnswer: '10',
            points: 1,
            order: 7
          },
          {
            id: 'r8',
            type: 'multiple-choice',
            question: 'Which of the following is NOT mentioned as evidence of climate change?',
            options: [
              'Rising sea levels',
              'Decreased air quality',
              'Warming oceans',
              'Shrinking ice sheets'
            ],
            correctAnswer: 'Decreased air quality',
            points: 1,
            order: 8
          },
          {
            id: 'r9',
            type: 'true-false-not-given',
            question: 'NASA has developed instruments based on the heat-trapping properties of gases.',
            options: ['True', 'False', 'Not Given'],
            correctAnswer: 'True',
            points: 1,
            order: 9
          },
          {
            id: 'r10',
            type: 'fill-in-blank',
            question: 'The passage states that scientific evidence for climate warming is _____ .',
            correctAnswer: 'unequivocal',
            points: 1,
            order: 10
          }
        ]
      },
      {
        id: 'writing-1',
        name: 'Writing Test',
        type: 'writing',
        duration: 60,
        instructions: 'Complete both writing tasks. You should spend about 20 minutes on Task 1 and 40 minutes on Task 2.',
        questions: [
          {
            id: 'w1-q',
            type: 'essay',
            question: writingTasks[0].instructions,
            points: 33,
            order: 1
          },
          {
            id: 'w2-q',
            type: 'essay',
            question: writingTasks[1].instructions,
            points: 67,
            order: 2
          }
        ],
        tasks: writingTasks
      },
      {
        id: 'speaking-1',
        name: 'Speaking Test',
        type: 'speaking',
        duration: 15,
        instructions: 'The Speaking test consists of three parts: Introduction, Cue Card, and Discussion. In this demo version, you will see sample questions.',
        questions: [
          {
            id: 's1',
            type: 'short-answer',
            question: 'Part 1: What is your hometown like?',
            points: 25,
            order: 1
          },
          {
            id: 's2',
            type: 'short-answer',
            question: 'Part 1: Do you enjoy reading books?',
            points: 25,
            order: 2
          },
          {
            id: 's3',
            type: 'essay',
            question: 'Part 2 (Cue Card): Describe a memorable journey you have taken. You should say: where you went, who you went with, what you did there, and explain why it was memorable.',
            points: 25,
            order: 3
          },
          {
            id: 's4',
            type: 'essay',
            question: 'Part 3: How has technology changed the way people travel?',
            points: 25,
            order: 4
          }
        ]
      }
    ]
  },
  {
    id: 'test-2',
    title: 'IELTS Listening Mock Test',
    description: 'Focused practice test for the Listening module',
    type: 'listening',
    difficulty: 'Easy',
    totalDuration: 40,
    createdAt: '2024-01-15',
    sections: [
      {
        id: 'listening-2',
        name: 'Listening Practice',
        type: 'listening',
        duration: 40,
        instructions: 'Complete all 40 questions in the Listening test. You will hear each recording only once.',
        audioUrl: 'https://example.com/audio/listening-test-2.mp3',
        questions: listeningQuestions.concat(
          Array.from({ length: 35 }, (_, i) => ({
            id: `l${i + 11}`,
            type: 'fill-in-blank' as const,
            question: `Sample listening question ${i + 11}`,
            correctAnswer: 'sample',
            points: 1,
            order: i + 11
          }))
        )
      }
    ]
  },
  {
    id: 'test-3',
    title: 'IELTS Reading Mock Test',
    description: 'Focused practice test for the Reading module with 3 passages',
    type: 'reading',
    difficulty: 'Hard',
    totalDuration: 60,
    createdAt: '2024-02-01',
    sections: [
      {
        id: 'reading-3',
        name: 'Reading Practice',
        type: 'reading',
        duration: 60,
        instructions: 'Read three passages and answer 40 questions in 60 minutes.',
        passage: `Artificial Intelligence in Modern Healthcare

Artificial intelligence (AI) is revolutionizing healthcare delivery and medical research. From diagnostic tools to drug discovery, AI applications are transforming how medical professionals work and how patients receive care.

Machine learning algorithms can now analyze medical images with accuracy rivaling or exceeding human radiologists. These systems can detect subtle patterns in X-rays, MRIs, and CT scans that might escape human observation, leading to earlier disease detection and improved patient outcomes.

In drug discovery, AI accelerates the identification of promising therapeutic compounds, reducing the time and cost of bringing new medications to market. Pharmaceutical companies use AI to analyze vast databases of molecular structures and predict which compounds are most likely to be effective against specific diseases.

However, the integration of AI in healthcare raises important ethical and practical questions. Issues of data privacy, algorithmic bias, and the role of human judgment in medical decision-making must be carefully addressed to ensure AI enhances rather than undermines quality care.`,
        questions: readingQuestions.concat(
          Array.from({ length: 35 }, (_, i) => ({
            id: `r${i + 11}`,
            type: 'multiple-choice' as const,
            question: `Sample reading question ${i + 11}`,
            options: ['Option A', 'Option B', 'Option C', 'Option D'],
            correctAnswer: 'Option A',
            points: 1,
            order: i + 11
          }))
        )
      }
    ]
  }
]
