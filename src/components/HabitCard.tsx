import React from 'react'

export interface HabitCardProps {
  title: string
  streak: number
  impact: string
  completed: boolean
  onToggle: () => void
}

export function HabitCard({ title, streak, impact, completed, onToggle }: HabitCardProps) {
  return (
    <div 
      className={`p-6 border-2 rounded-xl transition-colors ${completed ? 'border-primary bg-primary/5' : 'border-border'}`}
      data-testid="habit-card"
    >
      <div className="flex justify-between items-center mb-4">
        <h3 className="font-bold text-lg">{title}</h3>
        <button 
          onClick={onToggle}
          className={`px-4 py-2 rounded-lg font-medium transition-colors ${completed ? 'bg-primary text-white' : 'bg-secondary text-secondary-foreground'}`}
        >
          {completed ? 'Completed' : 'Mark Complete'}
        </button>
      </div>
      <div className="flex gap-4 text-sm">
        <span className="font-medium text-amber-500">🔥 {streak} Day Streak</span>
        <span className="font-medium text-emerald-500">🍃 Saves {impact}</span>
      </div>
    </div>
  )
}
