'use client'

import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Mic, MessageCircle, Users, Clock, Download, Play } from 'lucide-react'
import { motion } from 'framer-motion'
import Link from 'next/link'

const speakingTips = [
  {
    title: 'Fluency & Coherence',
    description: 'Speak naturally without long pauses and organize your ideas logically.',
    icon: MessageCircle,
  },
  {
    title: 'Pronunciation',
    description: 'Improve clarity and intonation for better communication.',
    icon: Mic,
  },
  {
    title: 'Vocabulary Range',
    description: 'Use varied and appropriate words to express your ideas effectively.',
    icon: Users,
  },
  {
    title: 'Grammar Accuracy',
    description: 'Demonstrate control over complex sentence structures.',
    icon: Clock,
  },
]

const sampleQuestions = [
  {
    title: 'Part 1: Work and Studies',
    type: 'Introduction & Interview',
    difficulty: 'All Levels',
    duration: '4-5 minutes',
    questions: 12,
  },
  {
    title: 'Part 2: Describe a Memorable Journey',
    type: 'Individual Long Turn',
    difficulty: 'Band 6-7',
    duration: '3-4 minutes',
    questions: 1,
  },
  {
    title: 'Part 3: Technology and Society',
    type: 'Two-way Discussion',
    difficulty: 'Band 7-8',
    duration: '4-5 minutes',
    questions: 8,
  },
  {
    title: 'Part 1: Hometown and Family',
    type: 'Introduction & Interview',
    difficulty: 'All Levels',
    duration: '4-5 minutes',
    questions: 12,
  },
  {
    title: 'Part 2: Describe a Person You Admire',
    type: 'Individual Long Turn',
    difficulty: 'Band 7-8',
    duration: '3-4 minutes',
    questions: 1,
  },
  {
    title: 'Part 3: Education Systems',
    type: 'Two-way Discussion',
    difficulty: 'Band 7-8',
    duration: '4-5 minutes',
    questions: 8,
  },
]

export default function SpeakingResources() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-gradient-to-b from-primary/10 to-background py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-center"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-6">
                <Mic className="h-8 w-8 text-primary" />
              </div>
              <h1 className="text-4xl md:text-5xl font-bold mb-4">
                IELTS Speaking Resources
              </h1>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Build confidence and fluency with practice questions, sample answers, and expert speaking strategies.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Speaking Criteria */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                IELTS Speaking Band Descriptors
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Master the four key criteria that examiners use to assess your speaking performance.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {speakingTips.map((tip, index) => (
                <motion.div
                  key={tip.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Card className="h-full hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                        <tip.icon className="h-6 w-6 text-primary" />
                      </div>
                      <CardTitle className="text-lg">{tip.title}</CardTitle>
                      <CardDescription>{tip.description}</CardDescription>
                    </CardHeader>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Sample Questions */}
        <section className="py-16 bg-muted/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Free Speaking Practice Questions
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Practice with real IELTS speaking questions and sample band 7.0+ answers.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {sampleQuestions.map((question, index) => (
                <motion.div
                  key={question.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Card className="h-full hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-semibold text-primary">
                          {question.type}
                        </span>
                        <span className="text-xs text-muted-foreground">
                          {question.difficulty}
                        </span>
                      </div>
                      <CardTitle className="text-lg">{question.title}</CardTitle>
                      <CardDescription>
                        {question.questions} question{question.questions > 1 ? 's' : ''} • {question.duration}
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm" className="flex-1">
                          <Download className="h-4 w-4 mr-2" />
                          PDF
                        </Button>
                        <Button size="sm" className="flex-1">
                          <Play className="h-4 w-4 mr-2" />
                          Practice
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Tips Section */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="bg-gradient-to-r from-primary/10 to-primary/5 rounded-2xl p-8 md:p-12"
            >
              <div className="grid md:grid-cols-2 gap-8 items-center">
                <div>
                  <h2 className="text-3xl font-bold mb-4">
                    Expert Speaking Tips
                  </h2>
                  <ul className="space-y-3 text-muted-foreground">
                    <li className="flex items-start">
                      <span className="text-primary mr-2">✓</span>
                      <span>Practice speaking English daily for at least 15-20 minutes</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-primary mr-2">✓</span>
                      <span>Record yourself and listen to identify areas for improvement</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-primary mr-2">✓</span>
                      <span>Expand your ideas with examples and explanations</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-primary mr-2">✓</span>
                      <span>Learn topic-specific vocabulary for common IELTS themes</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-primary mr-2">✓</span>
                      <span>Stay calm and confident during the actual test</span>
                    </li>
                  </ul>
                </div>
                <div className="text-center">
                  <Mic className="h-24 w-24 text-primary mx-auto mb-6" />
                  <Link href="/courses">
                    <Button size="lg">
                      Join Speaking Course
                    </Button>
                  </Link>
                  <p className="text-sm text-muted-foreground mt-4">
                    Get personalized feedback from expert instructors
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
