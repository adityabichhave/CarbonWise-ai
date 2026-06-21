"use client"

import { motion } from "framer-motion"
import { useHabits } from "@/features/habits/hooks/useHabits"
import { HabitCard } from "@/features/habits/components/HabitCard"

export default function HabitTrackerPage() {
  const { habits, toggleHabit } = useHabits()

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <header>
        <h1 className="text-3xl font-bold mb-2">Daily Habit Tracker</h1>
        <p className="text-muted-foreground">Small actions build into massive impact. Maintain your streaks!</p>
      </header>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-6" aria-label="Habits List">
        {habits.map((habit, i) => (
          <motion.div
            key={habit.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <HabitCard {...habit} onToggle={toggleHabit} />
          </motion.div>
        ))}
      </section>
    </div>
  )
}
