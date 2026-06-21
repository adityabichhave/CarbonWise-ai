"use client"

import { Sparkles } from "lucide-react"
import { AICoachChat } from "@/features/ai-coach/components/AICoachChat"

export default function AICoachPage() {
  return (
    <div className="flex flex-col h-[calc(100vh-8rem)]">
      <header>
        <h1 className="text-3xl font-bold mb-2 flex items-center gap-2">
          <Sparkles className="w-8 h-8 text-primary" aria-hidden="true" />
          AI Sustainability Coach
        </h1>
        <p className="text-muted-foreground mb-8">Chat with Gemini AI for personalized, budget-friendly eco-tips.</p>
      </header>

      <AICoachChat />
    </div>
  )
}
