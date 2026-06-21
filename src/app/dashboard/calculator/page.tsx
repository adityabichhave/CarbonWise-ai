"use client"

import { Car, Home, ShoppingBag, Utensils, Zap } from "lucide-react"
import { CalculatorForm } from "@/features/calculator/components/CalculatorForm"

export default function CarbonCalculatorPage() {
  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <header>
        <h1 className="text-3xl font-bold mb-2">Smart Carbon Calculator</h1>
        <p className="text-muted-foreground">Accurately measure your environmental footprint across different categories.</p>
      </header>

      <nav aria-label="Calculator Steps" className="flex items-center justify-between mb-8">
        {[
          { id: 1, label: "Transport", icon: Car },
          { id: 2, label: "Energy", icon: Zap },
          { id: 3, label: "Food", icon: Utensils },
          { id: 4, label: "Shopping", icon: ShoppingBag },
        ].map((s) => (
          <div key={s.id} className="flex flex-col items-center gap-2">
            <div 
              className={`w-12 h-12 rounded-full flex items-center justify-center transition-colors ${s.id === 1 ? 'bg-primary text-primary-foreground' : 'bg-secondary text-muted-foreground'}`}
              aria-current={s.id === 1 ? "step" : undefined}
            >
              <s.icon className="w-5 h-5" aria-hidden="true" />
            </div>
            <span className={`text-xs font-medium ${s.id === 1 ? 'text-foreground' : 'text-muted-foreground'}`}>{s.label}</span>
          </div>
        ))}
      </nav>

      <CalculatorForm />
    </div>
  )
}
