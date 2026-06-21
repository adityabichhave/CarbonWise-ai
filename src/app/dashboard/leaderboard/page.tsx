"use client"

import { Trophy } from "lucide-react"
import { LeaderboardList } from "@/features/dashboard/components/LeaderboardList"

export default function LeaderboardPage() {
  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <header className="text-center py-8">
        <Trophy className="w-16 h-16 text-amber-500 mx-auto mb-4" aria-hidden="true" />
        <h1 className="text-4xl font-bold mb-4">Global Impact Leaderboard</h1>
        <p className="text-muted-foreground text-lg">See how your sustainability efforts compare with the community.</p>
      </header>

      <LeaderboardList />
    </div>
  )
}
