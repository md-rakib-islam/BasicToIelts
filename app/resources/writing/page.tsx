'use client'

import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { PenTool, FileText, CheckCircle, TrendingUp, Download, Eye } from 'lucide-react'
import { motion } from 'framer-motion'
import Link from 'next/link'

const writingTips = [
  {
    title: 'Task Response',
    description: 'Learn to fully address all parts of the task with relevant ideas.',
    icon: CheckCircle,
  },
  {
    title: 'Structure & Coherence',
    description: 'Master essay organization with clear paragraphs and logical flow.',
    icon: FileText,
  },
  {
    title: 'Vocabulary Range',
    description: 'Expand your academic vocabulary and use it naturally.',
    icon: TrendingUp,
  },
  {
    title: 'Grammar Accuracy',
    description: 'Improve sentence structures and reduce grammatical errors.',
    icon: PenTool,
  },
]

const sampleTopics = [
  {
    title: 'Education: Online vs Traditional Learning',
    type: 'Task 2 - Opinion Essay',
    difficulty: 'Band 7-8',
    wordCount: '250-280 words',
  },
  {
    title: 'Environment: Climate Change Solutions',
    type: 'Task 2 - Problem/Solution',
    difficulty: 'Band 7-8',
    wordCount: '250-280 words',
  },
  {
    title: 'Technology: Social Media Impact',
    type: 'Task 2 - Discussion',
    difficulty: 'Band 6-7',
    wordCount: '250-280 words',
  },
  {
    title: 'Health: Diet and Exercise Trends',
    type: 'Task 1 - Line Graph',
    difficulty: 'Band 7-8',
    wordCount: '150-170 words',
  },
  {
    title: 'Work: Remote Working Benefits',
    type: 'Task 2 - Advantages/Disadvantages',
    difficulty: 'Band 6-7',
    wordCount: '250-280 words',
  },
  {
    title: 'Transport: Urban Traffic Solutions',
    type: 'Task 1 - Process Diagram',
    difficulty: 'Band 7-8',
    wordCount: '150-170 words',
  },
]

export default function WritingResources() {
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
                <PenTool className="h-8 w-8 text-primary" />
              </div>
              <h1 className="text-4xl md:text-5xl font-bold mb-4">
                IELTS Writing Resources
              </h1>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Achieve Band 7.0+ with sample essays, writing templates, and expert feedback tools.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Writing Criteria */}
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
                IELTS Writing Assessment Criteria
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Understand the four key areas examiners focus on when marking your essays.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {writingTips.map((tip, index) => (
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

        {/* Sample Topics */}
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
                Practice Writing Topics
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Free IELTS writing topics with band 7.0+ sample answers.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {sampleTopics.map((topic, index) => (
                <motion.div
                  key={topic.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Card className="h-full hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-semibold text-primary">
                          {topic.type}
                        </span>
                        <span className="text-xs text-muted-foreground">
                          {topic.difficulty}
                        </span>
                      </div>
                      <CardTitle className="text-lg">{topic.title}</CardTitle>
                      <CardDescription>{topic.wordCount}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm" className="flex-1">
                          <Download className="h-4 w-4 mr-2" />
                          Topic
                        </Button>
                        <Button size="sm" className="flex-1">
                          <Eye className="h-4 w-4 mr-2" />
                          Sample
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
              <PenTool className="h-12 w-12 text-primary mx-auto mb-4" />
              <h2 className="text-3xl font-bold mb-4">
                Get Your Essays Checked by AI
              </h2>
              <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
                Try our free AI-powered writing checker for instant feedback on grammar, vocabulary, coherence, and task achievement.
              </p>
              <Link href="/writing-checker">
                <Button size="lg">
                  Try Writing Checker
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
