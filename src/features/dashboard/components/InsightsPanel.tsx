import React, { useMemo } from "react";
import { motion } from "framer-motion";
import { TrendingDown, AlertTriangle, Lightbulb } from "lucide-react";

export function InsightsPanel() {
  const insights = useMemo(() => [
    {
      id: 1,
      type: "success",
      icon: TrendingDown,
      title: "Transport Emissions Down",
      message: "Your public transport usage reduced your footprint by 15% this week! Keep it up.",
      impact: "-12kg CO₂ saved",
    },
    {
      id: 2,
      type: "recommendation",
      icon: Lightbulb,
      title: "Energy Saving Opportunity",
      message: "Consider switching to LED bulbs or unplugging idle devices. Small changes compound over time.",
      impact: "-5kg CO₂ projected savings",
    },
    {
      id: 3,
      type: "alert",
      icon: AlertTriangle,
      title: "High Meat Consumption",
      message: "Your red meat intake increased. Replacing just two meals with plant-based options equals planting a tree.",
      impact: "+8kg CO₂ impact",
    },
    {
      id: 4,
      type: "recommendation",
      icon: Lightbulb,
      title: "Actionable: Cold Water Wash",
      message: "Washing your laundry in cold water saves significant energy per load.",
      impact: "-3kg CO₂ / load savings",
    }
  ], []);

  return (
    <div className="space-y-4" role="region" aria-label="AI Sustainability Insights">
      {insights.map((insight, i) => {
        const Icon = insight.icon;
        const colorClass = 
          insight.type === 'success' ? 'text-emerald-500 bg-emerald-500/10 border-emerald-500/20' :
          insight.type === 'alert' ? 'text-amber-500 bg-amber-500/10 border-amber-500/20' :
          'text-primary bg-primary/10 border-primary/20';

        return (
          <motion.div 
            key={insight.id} 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 }}
            className={`p-4 rounded-xl border flex gap-4 ${colorClass}`}
          >
            <div className="shrink-0 mt-1">
              <Icon className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <h4 className="font-bold text-sm mb-1 text-foreground">{insight.title}</h4>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {insight.message}
              </p>
              <div className="mt-2 inline-flex items-center text-xs font-medium px-2 py-1 rounded-md bg-background/50">
                Impact: {insight.impact}
              </div>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
