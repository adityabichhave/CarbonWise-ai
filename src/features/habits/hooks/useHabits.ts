import { useState, useCallback } from "react";

export interface Habit {
  id: number;
  title: string;
  streak: number;
  impact: string;
  completed: boolean;
}

const initialHabits: Habit[] = [
  { id: 1, title: "Use Reusable Water Bottle", streak: 12, impact: "0.5kg CO2", completed: true },
  { id: 2, title: "Cycle or Walk to Work", streak: 3, impact: "2.1kg CO2", completed: false },
  { id: 3, title: "Plant-based Meal", streak: 5, impact: "1.8kg CO2", completed: true },
  { id: 4, title: "Unplug Unused Electronics", streak: 1, impact: "0.2kg CO2", completed: false },
];

export function useHabits() {
  const [habits, setHabits] = useState<Habit[]>(initialHabits);

  const toggleHabit = useCallback((id: number) => {
    setHabits((prev) =>
      prev.map((habit) =>
        habit.id === id ? { ...habit, completed: !habit.completed } : habit
      )
    );
  }, []);

  return {
    habits,
    toggleHabit,
  };
}
