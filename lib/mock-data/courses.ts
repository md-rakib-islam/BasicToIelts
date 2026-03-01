import { Course } from '@/types'
import { instructors } from './instructors'

export const courses: Course[] = [
  {
    id: '1',
    title: 'IELTS Complete Preparation: Band 7.0+',
    description: 'Comprehensive IELTS preparation covering all four modules (Listening, Reading, Writing, Speaking). Perfect for students aiming for Band 7.0 or higher.',
    shortDescription: 'Complete IELTS course for Band 7.0+ with all modules covered',
    instructor: instructors[0],
    thumbnail: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=800&h=400&fit=crop',
    price: 15000,
    currency: 'BDT',
    duration: '8 weeks',
    level: 'Intermediate',
    category: 'comprehensive',
    targetBand: '7.0+',
    enrolled: 2500,
    rating: 4.9,
    features: [
      '50+ HD video lessons',
      '15 full mock tests',
      'Personal band score tracker',
      'Speaking practice sessions',
      'Writing task evaluation',
      'Lifetime access to materials',
      'Certificate of completion'
    ],
    lessons: [
      {
        id: 'l1',
        title: 'Introduction to IELTS',
        description: 'Overview of IELTS test format, scoring system, and preparation strategy',
        duration: 45,
        videoUrl: 'https://example.com/video1',
        pdfUrl: 'https://example.com/pdf1',
        order: 1
      },
      {
        id: 'l2',
        title: 'Listening Module - Part 1',
        description: 'Strategies for IELTS Listening Part 1 with practice exercises',
        duration: 60,
        videoUrl: 'https://example.com/video2',
        pdfUrl: 'https://example.com/pdf2',
        order: 2
      },
      {
        id: 'l3',
        title: 'Listening Module - Part 2',
        description: 'Advanced listening techniques for Parts 2-4',
        duration: 60,
        videoUrl: 'https://example.com/video3',
        pdfUrl: 'https://example.com/pdf3',
        order: 3
      },
      {
        id: 'l4',
        title: 'Reading Module - Academic',
        description: 'Academic reading strategies and practice passages',
        duration: 75,
        videoUrl: 'https://example.com/video4',
        pdfUrl: 'https://example.com/pdf4',
        order: 4
      },
      {
        id: 'l5',
        title: 'Writing Task 1 - Academic',
        description: 'How to describe graphs, charts, and diagrams effectively',
        duration: 70,
        videoUrl: 'https://example.com/video5',
        pdfUrl: 'https://example.com/pdf5',
        order: 5
      },
      {
        id: 'l6',
        title: 'Writing Task 2 - Essay Writing',
        description: 'Master essay structure, ideas development, and vocabulary',
        duration: 80,
        videoUrl: 'https://example.com/video6',
        pdfUrl: 'https://example.com/pdf6',
        order: 6
      },
      {
        id: 'l7',
        title: 'Speaking Part 1 & 2',
        description: 'Introduction questions and cue card practice',
        duration: 65,
        videoUrl: 'https://example.com/video7',
        pdfUrl: 'https://example.com/pdf7',
        order: 7
      },
      {
        id: 'l8',
        title: 'Speaking Part 3 - Discussion',
        description: 'Advanced speaking strategies for abstract topics',
        duration: 60,
        videoUrl: 'https://example.com/video8',
        pdfUrl: 'https://example.com/pdf8',
        order: 8
      }
    ]
  },
  {
    id: '2',
    title: 'IELTS Writing Masterclass',
    description: 'Intensive writing course focusing on Task 1 and Task 2. Learn proven techniques to achieve Band 8.0+ in writing module.',
    shortDescription: 'Master IELTS Writing with proven Band 8.0+ strategies',
    instructor: instructors[2],
    thumbnail: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?w=800&h=400&fit=crop',
    price: 8000,
    currency: 'BDT',
    duration: '4 weeks',
    level: 'Intermediate',
    category: 'writing',
    targetBand: '8.0+',
    enrolled: 1800,
    rating: 4.8,
    features: [
      '30+ video lessons',
      '50 model essays',
      'Task 1 & Task 2 templates',
      'Weekly writing assignments',
      'Personalized feedback',
      'Vocabulary enhancement',
      'Grammar masterclass'
    ],
    lessons: [
      {
        id: 'w1',
        title: 'Understanding IELTS Writing',
        description: 'Assessment criteria and scoring breakdown',
        duration: 40,
        videoUrl: 'https://example.com/w1',
        pdfUrl: 'https://example.com/wp1',
        order: 1
      },
      {
        id: 'w2',
        title: 'Task 1 - Line Graphs',
        description: 'How to describe trends and make comparisons',
        duration: 55,
        videoUrl: 'https://example.com/w2',
        pdfUrl: 'https://example.com/wp2',
        order: 2
      },
      {
        id: 'w3',
        title: 'Task 1 - Bar Charts & Pie Charts',
        description: 'Describing data visualization effectively',
        duration: 55,
        videoUrl: 'https://example.com/w3',
        pdfUrl: 'https://example.com/wp3',
        order: 3
      },
      {
        id: 'w4',
        title: 'Task 2 - Opinion Essays',
        description: 'Presenting and supporting your arguments',
        duration: 65,
        videoUrl: 'https://example.com/w4',
        pdfUrl: 'https://example.com/wp4',
        order: 4
      },
      {
        id: 'w5',
        title: 'Task 2 - Discussion Essays',
        description: 'Balanced arguments and conclusion techniques',
        duration: 60,
        videoUrl: 'https://example.com/w5',
        pdfUrl: 'https://example.com/wp5',
        order: 5
      }
    ]
  },
  {
    id: '3',
    title: 'IELTS Speaking Excellence',
    description: 'Build confidence and fluency in IELTS Speaking. Includes pronunciation training, topic vocabulary, and mock interviews.',
    shortDescription: 'Achieve fluency and confidence in IELTS Speaking',
    instructor: instructors[4],
    thumbnail: 'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=800&h=400&fit=crop',
    price: 6000,
    currency: 'BDT',
    duration: '3 weeks',
    level: 'Beginner',
    category: 'speaking',
    targetBand: '7.0+',
    enrolled: 3200,
    rating: 4.9,
    features: [
      '25 video lessons',
      '100+ speaking topics',
      'Pronunciation training',
      'Fluency exercises',
      'Mock speaking tests',
      'Real examiner feedback',
      'Confidence building'
    ],
    lessons: [
      {
        id: 's1',
        title: 'Speaking Test Format',
        description: 'Understanding all three parts of the speaking test',
        duration: 35,
        videoUrl: 'https://example.com/s1',
        pdfUrl: 'https://example.com/sp1',
        order: 1
      },
      {
        id: 's2',
        title: 'Part 1 - Common Topics',
        description: 'Hometown, work, study, hobbies, and daily routine',
        duration: 50,
        videoUrl: 'https://example.com/s2',
        pdfUrl: 'https://example.com/sp2',
        order: 2
      },
      {
        id: 's3',
        title: 'Part 2 - Cue Card Strategy',
        description: 'How to structure your 2-minute talk',
        duration: 60,
        videoUrl: 'https://example.com/s3',
        pdfUrl: 'https://example.com/sp3',
        order: 3
      },
      {
        id: 's4',
        title: 'Part 3 - Abstract Discussion',
        description: 'Handling difficult questions with advanced vocabulary',
        duration: 55,
        videoUrl: 'https://example.com/s4',
        pdfUrl: 'https://example.com/sp4',
        order: 4
      }
    ]
  },
  {
    id: '4',
    title: 'IELTS Listening & Reading Pro',
    description: 'Intensive training for Listening and Reading modules. Learn time management, skimming, scanning, and note-taking techniques.',
    shortDescription: 'Master Listening & Reading with proven strategies',
    instructor: instructors[3],
    thumbnail: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=800&h=400&fit=crop',
    price: 7000,
    currency: 'BDT',
    duration: '5 weeks',
    level: 'Intermediate',
    category: 'reading',
    targetBand: '8.0+',
    enrolled: 2100,
    rating: 4.7,
    features: [
      '40 video lessons',
      '100+ practice passages',
      '50+ listening exercises',
      'Time management tips',
      'Question type mastery',
      'Vocabulary building',
      'Score improvement guarantee'
    ],
    lessons: [
      {
        id: 'lr1',
        title: 'Listening Strategies Overview',
        description: 'Key techniques for all listening question types',
        duration: 45,
        videoUrl: 'https://example.com/lr1',
        pdfUrl: 'https://example.com/lrp1',
        order: 1
      },
      {
        id: 'lr2',
        title: 'Reading - Skimming & Scanning',
        description: 'Essential reading speed techniques',
        duration: 50,
        videoUrl: 'https://example.com/lr2',
        pdfUrl: 'https://example.com/lrp2',
        order: 2
      },
      {
        id: 'lr3',
        title: 'True/False/Not Given Mastery',
        description: 'Never get confused with these question types again',
        duration: 60,
        videoUrl: 'https://example.com/lr3',
        pdfUrl: 'https://example.com/lrp3',
        order: 3
      },
      {
        id: 'lr4',
        title: 'Matching Headings',
        description: 'Advanced strategies for paragraph matching',
        duration: 55,
        videoUrl: 'https://example.com/lr4',
        pdfUrl: 'https://example.com/lrp4',
        order: 4
      }
    ]
  },
  {
    id: '5',
    title: 'IELTS Fast Track: 4 Weeks to Success',
    description: 'Intensive crash course for students with limited preparation time. Covers all essential strategies and includes 10 full mock tests.',
    shortDescription: 'Achieve your target band in just 4 weeks',
    instructor: instructors[1],
    thumbnail: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=800&h=400&fit=crop',
    price: 12000,
    currency: 'BDT',
    duration: '4 weeks',
    level: 'Advanced',
    category: 'comprehensive',
    targetBand: '7.5+',
    enrolled: 1500,
    rating: 4.8,
    features: [
      '35 intensive lessons',
      '10 full mock tests',
      'Daily practice tasks',
      'Priority support',
      'Fast-track strategies',
      'Performance analytics',
      'Money-back guarantee'
    ],
    lessons: [
      {
        id: 'ft1',
        title: 'Week 1: Listening & Reading',
        description: 'Intensive focus on receptive skills',
        duration: 90,
        videoUrl: 'https://example.com/ft1',
        pdfUrl: 'https://example.com/ftp1',
        order: 1
      },
      {
        id: 'ft2',
        title: 'Week 2: Writing Intensive',
        description: 'Master both Task 1 and Task 2 quickly',
        duration: 90,
        videoUrl: 'https://example.com/ft2',
        pdfUrl: 'https://example.com/ftp2',
        order: 2
      },
      {
        id: 'ft3',
        title: 'Week 3: Speaking & Practice',
        description: 'Build fluency and take multiple mock tests',
        duration: 90,
        videoUrl: 'https://example.com/ft3',
        pdfUrl: 'https://example.com/ftp3',
        order: 3
      },
      {
        id: 'ft4',
        title: 'Week 4: Final Preparation',
        description: 'Last-minute tips and full mock exams',
        duration: 90,
        videoUrl: 'https://example.com/ft4',
        pdfUrl: 'https://example.com/ftp4',
        order: 4
      }
    ]
  }
]
