'use client'

import { motion } from 'framer-motion'
import { Shield, Zap, Users, TrendingUp, Award, Clock } from 'lucide-react'

const features = [
  {
    icon: Shield,
    title: 'Secure Lockdown Browser',
    description: 'Practice mock tests with our advanced lockdown system that simulates real exam conditions across all devices.',
  },
  {
    icon: Zap,
    title: 'AI-Powered Feedback',
    description: 'Get instant feedback on your writing with our advanced AI checker that analyzes grammar, vocabulary, and coherence.',
  },
  {
    icon: Users,
    title: 'Expert Instructors',
    description: 'Learn from certified IELTS trainers with 10+ years of experience helping students achieve Band 7.0+.',
  },
  {
    icon: TrendingUp,
    title: 'Track Your Progress',
    description: 'Monitor your improvement with detailed analytics and performance charts for all four IELTS skills.',
  },
  {
    icon: Award,
    title: 'Proven Success Rate',
    description: '7000+ students achieved their target band score using our comprehensive preparation materials.',
  },
  {
    icon: Clock,
    title: 'Flexible Learning',
    description: 'Study at your own pace with 24/7 access to all courses, mock tests, and resources on any device.',
  },
]

export function Features() {
  return (
    <section className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Why Choose Basic to IELTS?
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Everything you need to succeed in IELTS, all in one platform
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-background p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <feature.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
