'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { GraduationCap, BookOpen, FileText } from 'lucide-react'
import { motion } from 'framer-motion'

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-primary/10 to-background py-20 md:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Achieve Your Dream
              <span className="text-primary"> IELTS Band Score</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8">
              Complete preparation platform with expert courses, realistic mock tests, and AI-powered writing checker. Join thousands of successful students.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/courses">
                <Button size="lg" className="gap-2">
                  <GraduationCap className="h-5 w-5" />
                  Explore Courses
                </Button>
              </Link>
              <Link href="/mock-test">
                <Button size="lg" variant="outline" className="gap-2">
                  <FileText className="h-5 w-5" />
                  Take Mock Test
                </Button>
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="relative"
          >
            <div className="aspect-square rounded-2xl bg-gradient-to-br from-primary/20 to-primary/5 p-8 flex items-center justify-center">
              <div className="grid grid-cols-2 gap-4 w-full">
                <div className="bg-background rounded-lg p-6 shadow-lg">
                  <BookOpen className="h-8 w-8 text-primary mb-2" />
                  <h3 className="font-semibold">5+ Courses</h3>
                  <p className="text-sm text-muted-foreground">Expert-led training</p>
                </div>
                <div className="bg-background rounded-lg p-6 shadow-lg">
                  <FileText className="h-8 w-8 text-primary mb-2" />
                  <h3 className="font-semibold">Mock Tests</h3>
                  <p className="text-sm text-muted-foreground">Real exam experience</p>
                </div>
                <div className="bg-background rounded-lg p-6 shadow-lg col-span-2">
                  <GraduationCap className="h-8 w-8 text-primary mb-2" />
                  <h3 className="font-semibold">7000+ Students</h3>
                  <p className="text-sm text-muted-foreground">Achieved their target scores</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
