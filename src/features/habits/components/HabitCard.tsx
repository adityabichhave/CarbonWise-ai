import React, { memo } from 'react';
import { CheckCircle2, Circle, Flame, Leaf, Info } from "lucide-react";
import { Button } from "@/components/ui/Button";

export interface HabitCardProps {
  id: number;
  title: string;
  streak: number;
  impact: string;
  completed: boolean;
  onToggle: (id: number) => void;
}

export const HabitCard = memo(({ id, title, streak, impact, completed, onToggle }: HabitCardProps) => {
  return (
    <div 
      className={`p-6 border-2 rounded-xl transition-colors ${completed ? 'border-primary/50 bg-primary/5' : 'border-transparent glass-card'}`}
      data-testid={`habit-card-${id}`}
      role="article"
      aria-label={`Habit: ${title}`}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <button 
            onClick={() => onToggle(id)}
            aria-label={completed ? `Mark ${title} as incomplete` : `Mark ${title} as complete`}
            className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors focus:outline-none focus:ring-2 focus:ring-primary ${completed ? 'text-primary' : 'text-muted-foreground hover:text-primary'}`}
          >
            {completed ? <CheckCircle2 className="w-8 h-8" aria-hidden="true" /> : <Circle className="w-8 h-8" aria-hidden="true" />}
          </button>
          <h3 className="font-bold text-lg">{title}</h3>
        </div>
      </div>
      
      <div className="flex flex-wrap items-center gap-4 mt-6">
        <div className="flex items-center gap-1.5 text-sm font-medium text-amber-500 bg-amber-500/10 px-3 py-1.5 rounded-full">
          <Flame className="w-4 h-4" aria-hidden="true" />
          <span aria-label={`${streak} day streak`}>{streak} Day Streak</span>
        </div>
        <div className="flex items-center gap-1.5 text-sm font-medium text-emerald-500 bg-emerald-500/10 px-3 py-1.5 rounded-full">
          <Leaf className="w-4 h-4" aria-hidden="true" />
          <span aria-label={`Saves ${impact}`}>Saves {impact}</span>
        </div>
      </div>
      
      {completed && (
        <div className="mt-4 p-3 bg-emerald-500/5 border border-emerald-500/10 rounded-lg flex items-start gap-2">
          <Info className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
          <p className="text-xs text-muted-foreground leading-relaxed">
            <strong className="text-emerald-600 dark:text-emerald-400 font-medium">Smart Impact:</strong> Maintaining this habit for a year offsets the equivalent of driving a standard car for ~{parseInt(impact) * 365} miles.
          </p>
        </div>
      )}
    </div>
  );
});

HabitCard.displayName = "HabitCard";
