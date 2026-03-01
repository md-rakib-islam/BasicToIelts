'use client'

import { motion } from 'framer-motion'
import { Users, TrendingUp, Award, BookOpen } from 'lucide-react'

const stats = [
  {
    icon: Users,
    value: '7,000+',
    label: 'Students Enrolled',
  },
  {
    icon: TrendingUp,
    value: '7.5',
    label: 'Average Band Score',
  },
  {
    icon: Award,
    value: '95%',
    label: 'Success Rate',
  },
  {
    icon: BookOpen,
    value: '50+',
    label: 'Expert Courses',
  },
]

export function Stats() {
  return (
    <section className="py-16 bg-muted/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="text-center"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
                <stat.icon className="h-8 w-8 text-primary" />
              </div>
              <div className="text-3xl font-bold mb-2">{stat.value}</div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
