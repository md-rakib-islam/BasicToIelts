'use client'

import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Headphones, Volume2, Brain, Clock, Download, Play } from 'lucide-react'
import { motion } from 'framer-motion'
import Link from 'next/link'

const listeningTips = [
  {
    title: 'Active Listening',
    description: 'Develop skills to catch keywords and predict answers while listening.',
    icon: Brain,
  },
  {
    title: 'Note-Taking Skills',
    description: 'Learn effective note-taking strategies during the listening test.',
    icon: Volume2,
  },
  {
    title: 'Time Management',
    description: 'Master timing for each section and transfer answers efficiently.',
    icon: Clock,
  },
  {
    title: 'Practice Audio',
    description: 'Access free listening tests with various accents and scenarios.',
    icon: Headphones,
  },
]

const sampleTests = [
  {
    title: 'University Lecture: Environmental Science',
    type: 'Section 4 - Academic',
    difficulty: 'Band 7-8',
    duration: '8 minutes',
    questions: 10,
  },
  {
    title: 'Phone Conversation: Booking Accommodation',
    type: 'Section 1 - General',
    difficulty: 'Band 6-7',
    duration: '5 minutes',
    questions: 10,
  },
  {
    title: 'Group Discussion: Campus Facilities',
    type: 'Section 2 - Social',
    difficulty: 'Band 7-8',
    duration: '6 minutes',
    questions: 10,
  },
]

export default function ListeningResources() {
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
                <Headphones className="h-8 w-8 text-primary" />
              </div>
              <h1 className="text-4xl md:text-5xl font-bold mb-4">
                IELTS Listening Resources
              </h1>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Improve your listening skills with free practice tests, audio materials, and expert strategies.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Listening Tips */}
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
                Master IELTS Listening
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Essential techniques to improve your listening comprehension and score.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {listeningTips.map((tip, index) => (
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

        {/* Sample Tests */}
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
                Free Practice Tests
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Download listening audio and practice with real IELTS format questions.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {sampleTests.map((test, index) => (
                <motion.div
                  key={test.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Card className="h-full hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-semibold text-primary">
                          {test.type}
                        </span>
                        <span className="text-xs text-muted-foreground">
                          {test.difficulty}
                        </span>
                      </div>
                      <CardTitle className="text-lg">{test.title}</CardTitle>
                      <CardDescription>
                        {test.questions} questions • {test.duration}
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm" className="flex-1">
                          <Download className="h-4 w-4 mr-2" />
                          Download
                        </Button>
                        <Button size="sm" className="flex-1">
                          <Play className="h-4 w-4 mr-2" />
                          Listen
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="bg-gradient-to-r from-primary/10 to-primary/5 rounded-2xl p-8 md:p-12"
            >
              <Headphones className="h-12 w-12 text-primary mx-auto mb-4" />
              <h2 className="text-3xl font-bold mb-4">
                Ready for Advanced Training?
              </h2>
              <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
                Access our full listening course with 100+ practice tests, detailed explanations, and personalized feedback.
              </p>
              <Link href="/courses">
                <Button size="lg">
                  View Listening Courses
                </Button>
              </Link>
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
