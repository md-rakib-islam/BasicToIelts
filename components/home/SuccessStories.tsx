'use client'

import { motion } from 'framer-motion'
import { Card, CardContent } from '@/components/ui/card'
import { TrendingUp, Award, CheckCircle } from 'lucide-react'

const results = [
  {
    metric: '7000+',
    label: 'Students Enrolled',
    description: 'Learners from 50+ countries trust our platform',
  },
  {
    metric: '92%',
    label: 'Success Rate',
    description: 'Students achieving Band 7.0 or higher',
  },
  {
    metric: '4.8/5',
    label: 'Average Rating',
    description: 'Based on 2,500+ student reviews',
  },
]

const achievements = [
  'Band 8.5 in Academic IELTS achieved by 250+ students',
  'Average score improvement of 1.5 bands in 8 weeks',
  '500+ students scored Band 9.0 in individual modules',
  'Featured in top IELTS preparation platforms worldwide',
]

export function SuccessStories() {
  return (
    <section className="py-20 bg-gradient-to-b from-primary/5 to-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Our Success Stories
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Join thousands of successful students who achieved their dreams
          </p>
        </motion.div>

        {/* Results Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {results.map((result, index) => (
            <motion.div
              key={result.label}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="text-center p-6 hover:shadow-lg transition-shadow">
                <CardContent className="pt-6">
                  <div className="text-4xl md:text-5xl font-bold text-primary mb-2">
                    {result.metric}
                  </div>
                  <div className="text-lg font-semibold mb-2">{result.label}</div>
                  <p className="text-sm text-muted-foreground">{result.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Achievements */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="bg-background rounded-2xl p-8 md:p-12 shadow-sm"
        >
          <div className="flex items-center justify-center mb-8">
            <Award className="h-12 w-12 text-primary" />
          </div>
          <h3 className="text-2xl md:text-3xl font-bold text-center mb-8">
            Key Achievements
          </h3>
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {achievements.map((achievement, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex items-start space-x-3"
              >
                <CheckCircle className="h-6 w-6 text-primary flex-shrink-0 mt-0.5" />
                <p className="text-muted-foreground">{achievement}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
