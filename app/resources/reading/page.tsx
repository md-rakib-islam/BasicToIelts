'use client'

import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Eye, BookOpen, Target, TrendingUp, Download, Play } from 'lucide-react'
import { motion } from 'framer-motion'
import Link from 'next/link'

const readingTips = [
  {
    title: 'Skimming Techniques',
    description: 'Learn to quickly identify main ideas and key information in passages.',
    icon: Eye,
  },
  {
    title: 'Time Management',
    description: 'Master the art of allocating time wisely across all three reading sections.',
    icon: Target,
  },
  {
    title: 'Vocabulary Building',
    description: 'Expand your academic vocabulary with context-based learning strategies.',
    icon: BookOpen,
  },
  {
    title: 'Practice Materials',
    description: 'Access free reading passages similar to actual IELTS exam format.',
    icon: Download,
  },
]

const samplePassages = [
  {
    title: 'The Impact of Climate Change on Arctic Wildlife',
    type: 'Academic',
    difficulty: 'Band 7-8',
    questions: 13,
  },
  {
    title: 'The Evolution of Urban Planning',
    type: 'Academic',
    difficulty: 'Band 6-7',
    questions: 13,
  },
  {
    title: 'Workplace Communication in the Digital Age',
    type: 'General Training',
    difficulty: 'Band 7-8',
    questions: 14,
  },
]

export default function ReadingResources() {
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
                <Eye className="h-8 w-8 text-primary" />
              </div>
              <h1 className="text-4xl md:text-5xl font-bold mb-4">
                IELTS Reading Resources
              </h1>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Master IELTS Reading with our comprehensive free resources, practice materials, and expert tips.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Reading Tips */}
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
                Essential Reading Strategies
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Learn proven techniques to improve your reading speed and comprehension.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {readingTips.map((tip, index) => (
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

        {/* Sample Passages */}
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
                Free Practice Passages
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Download free IELTS reading passages and test your skills.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {samplePassages.map((passage, index) => (
                <motion.div
                  key={passage.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Card className="h-full hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-semibold text-primary">
                          {passage.type}
                        </span>
                        <span className="text-xs text-muted-foreground">
                          {passage.difficulty}
                        </span>
                      </div>
                      <CardTitle className="text-lg">{passage.title}</CardTitle>
                      <CardDescription>
                        {passage.questions} questions • 20 minutes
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
                          Start
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="bg-gradient-to-r from-primary/10 to-primary/5 rounded-2xl p-8 md:p-12"
            >
              <TrendingUp className="h-12 w-12 text-primary mx-auto mb-4" />
              <h2 className="text-3xl font-bold mb-4">
                Want More Structured Practice?
              </h2>
              <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
                Join our comprehensive IELTS Reading course with expert guidance, detailed feedback, and proven strategies to achieve Band 7.0+.
              </p>
              <Link href="/courses">
                <Button size="lg">
                  Explore Courses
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
