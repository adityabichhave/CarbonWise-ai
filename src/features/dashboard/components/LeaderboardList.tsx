import React from "react";
import { motion } from "framer-motion";
import { Medal, Crown } from "lucide-react";

const leaders = [
  { rank: 1, name: "Sarah J.", score: 9850, level: "Planet Hero", avatar: "SJ" },
  { rank: 2, name: "Aditya K.", score: 8420, level: "Forest Guardian", avatar: "AK", isUser: true },
  { rank: 3, name: "Michael T.", score: 8100, level: "Forest Guardian", avatar: "MT" },
  { rank: 4, name: "Emma R.", score: 7650, level: "Tree", avatar: "ER" },
  { rank: 5, name: "David L.", score: 6200, level: "Sapling", avatar: "DL" },
];

export function LeaderboardList() {
  return (
    <div className="glass-card overflow-hidden" role="table" aria-label="Leaderboard Ranking">
      <div className="p-6 bg-secondary/50 border-b border-border/50 grid grid-cols-12 gap-4 text-sm font-medium text-muted-foreground" role="row">
        <div className="col-span-2 text-center" role="columnheader">Rank</div>
        <div className="col-span-5" role="columnheader">Eco Warrior</div>
        <div className="col-span-3" role="columnheader">Level</div>
        <div className="col-span-2 text-right" role="columnheader">Score</div>
      </div>
      
      <div className="divide-y divide-border/50" role="rowgroup">
        {leaders.map((user, i) => (
          <motion.div
            key={user.rank}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 }}
            className={`p-6 grid grid-cols-12 gap-4 items-center transition-colors hover:bg-secondary/30 ${user.isUser ? 'bg-primary/5' : ''}`}
            role="row"
            aria-current={user.isUser ? "true" : "false"}
          >
            <div className="col-span-2 flex justify-center" role="cell">
              {user.rank === 1 ? <Crown className="w-6 h-6 text-amber-500" aria-label="Rank 1" /> : 
               user.rank === 2 ? <Medal className="w-6 h-6 text-slate-400" aria-label="Rank 2" /> : 
               user.rank === 3 ? <Medal className="w-6 h-6 text-amber-700" aria-label="Rank 3" /> : 
               <span className="text-lg font-bold text-muted-foreground" aria-label={`Rank ${user.rank}`}>#{user.rank}</span>}
            </div>
            
            <div className="col-span-5 flex items-center gap-4" role="cell">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm ${user.isUser ? 'bg-primary text-primary-foreground' : 'bg-secondary text-foreground'}`} aria-hidden="true">
                {user.avatar}
              </div>
              <span className={`font-bold ${user.isUser ? 'text-primary' : ''}`}>
                {user.name} {user.isUser && <span className="sr-only">(You)</span>}
              </span>
            </div>
            
            <div className="col-span-3" role="cell">
              <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                {user.level}
              </span>
            </div>
            
            <div className="col-span-2 text-right font-mono font-bold text-lg" role="cell">
              {user.score.toLocaleString()}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
