"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { ArrowLeft, Leaf, Globe, ShieldCheck, Zap } from "lucide-react"

export default function About() {
  return (
    <main className="min-h-screen bg-background relative overflow-hidden">
      {/* Decorative blurred blobs */}
      <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-primary/20 blur-[120px] pointer-events-none" />

      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 glass border-b-0">
        <div className="container mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Link href="/" className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary hover:bg-primary/20 transition-colors">
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <span className="text-xl font-bold tracking-tight ml-2">Back to Home</span>
          </div>
        </div>
      </nav>

      {/* Content */}
      <section className="pt-40 pb-20 px-6 container mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="w-16 h-16 rounded-2xl bg-primary flex items-center justify-center text-primary-foreground shadow-lg shadow-primary/20 mb-8">
            <Leaf className="w-8 h-8" />
          </div>
          
          <h1 className="text-5xl font-bold tracking-tighter text-foreground mb-8">
            About CarbonWise AI
          </h1>
          
          <div className="space-y-8 text-lg text-muted-foreground leading-relaxed">
            <p>
              Millions of people want to live sustainably but struggle to understand their real environmental impact. CarbonWise AI was created to bridge this gap, making sustainability measurable, actionable, and rewarding.
            </p>
            
            <p>
              Our platform uses advanced AI to analyze your daily habits—from how you commute to what you eat—and provides personalized recommendations that fit your lifestyle and budget.
            </p>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 mt-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-card p-8 rounded-3xl"
          >
            <Globe className="w-8 h-8 text-blue-500 mb-4" />
            <h3 className="text-xl font-bold mb-3 text-foreground">Global Impact</h3>
            <p className="text-muted-foreground">Every small action counts. By joining our community, you contribute to a massive collective reduction in global carbon emissions.</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="glass-card p-8 rounded-3xl"
          >
            <Zap className="w-8 h-8 text-amber-500 mb-4" />
            <h3 className="text-xl font-bold mb-3 text-foreground">AI-Powered Insights</h3>
            <p className="text-muted-foreground">Our Gemini-powered coach learns from your habits to suggest the most effective and practical ways to reduce your footprint.</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="glass-card p-8 rounded-3xl md:col-span-2"
          >
            <ShieldCheck className="w-8 h-8 text-emerald-500 mb-4" />
            <h3 className="text-xl font-bold mb-3 text-foreground">Privacy First</h3>
            <p className="text-muted-foreground">Your data is yours. We use your inputs strictly to calculate your footprint and provide recommendations. Your detailed lifestyle data is never sold to third parties.</p>
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <Link 
            href="/register"
            className="inline-flex px-8 py-4 rounded-full bg-primary text-primary-foreground text-lg font-medium hover:bg-primary/90 transition-all shadow-xl shadow-primary/25 hover:-translate-y-1"
          >
            Start Your Journey Today
          </Link>
        </motion.div>
      </section>
    </main>
  )
}
