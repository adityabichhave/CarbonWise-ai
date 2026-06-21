"use client"

import { useMemo, useState } from "react"
import { motion } from "framer-motion"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, PieChart, Pie, Cell } from "recharts"
import { Leaf, TrendingDown, Award, Droplets, Target, Lightbulb } from "lucide-react"
import { InsightsPanel } from "@/features/dashboard/components/InsightsPanel"

export default function DashboardOverview() {
  const chartData = useMemo(() => [
    { name: "Mon", emissions: 12.5 },
    { name: "Tue", emissions: 10.2 },
    { name: "Wed", emissions: 14.1 },
    { name: "Thu", emissions: 8.4 },
    { name: "Fri", emissions: 9.2 },
    { name: "Sat", emissions: 6.5 },
    { name: "Sun", emissions: 5.1 },
  ], [])

  const categoryData = useMemo(() => [
    { name: "Transport", value: 35, color: "hsl(var(--primary))" },
    { name: "Energy", value: 40, color: "hsl(var(--amber-500))" },
    { name: "Food", value: 15, color: "hsl(var(--emerald-500))" },
    { name: "Shopping", value: 10, color: "hsl(var(--blue-500))" },
  ], [])

  const [whatIfScenario, setWhatIfScenario] = useState<string>("none")
  const projectedReduction = useMemo(() => {
    switch(whatIfScenario) {
      case "ev": return { pct: 25, val: "2,500kg", action: "Switching to an EV eliminates tailpipe emissions." };
      case "vegan": return { pct: 15, val: "1,200kg", action: "Eating plant-based 3 days a week significantly cuts methane footprint." };
      case "solar": return { pct: 30, val: "3,000kg", action: "Solar panels offset grid reliance entirely." };
      case "flight": return { pct: 10, val: "900kg", action: "Skipping one round-trip domestic flight this year." };
      case "thrift": return { pct: 5, val: "400kg", action: "Buying second-hand clothes reduces textile waste." };
      default: return { pct: 0, val: "0kg", action: "" };
    }
  }, [whatIfScenario]);

  const stats = useMemo(() => [
    { label: "Total Emissions", value: "66.0 kg", change: "-12%", icon: Leaf, color: "text-primary", bg: "bg-primary/10", isPositive: true },
    { label: "Carbon Saved", value: "24.5 kg", change: "+18%", icon: TrendingDown, color: "text-emerald-500", bg: "bg-emerald-500/10", isPositive: true },
    { label: "Trees Equivalent", value: "3.2", change: "+0.5", icon: Award, color: "text-amber-500", bg: "bg-amber-500/10", isPositive: true },
    { label: "Water Saved", value: "450 L", change: "+5%", icon: Droplets, color: "text-blue-500", bg: "bg-blue-500/10", isPositive: true },
  ], [])

  return (
    <div className="space-y-8">
      <header className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
        <div>
          <h1 className="text-3xl font-bold mb-2">Welcome back, Aditya</h1>
          <p className="text-muted-foreground">Here is your environmental impact overview and AI insights.</p>
        </div>
        <div className="text-right flex flex-col items-end gap-2">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-semibold shadow-sm" aria-label="Current Level: Forest Guardian">
            <Award className="w-4 h-4" aria-hidden="true" />
            Level: Forest Guardian
          </div>
          <div className="text-xs text-muted-foreground flex items-center gap-1">
            <Target className="w-3 h-3" />
            Weekly Goal: Reduce by 5kg (On Track!)
          </div>
        </div>
      </header>

      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6" aria-label="Key Statistics">
        {stats.map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="glass-card p-6"
          >
            <div className="flex items-center gap-4 mb-4">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${stat.bg} ${stat.color}`}>
                <stat.icon className="w-5 h-5" aria-hidden="true" />
              </div>
              <span className="text-sm font-medium text-muted-foreground">{stat.label}</span>
            </div>
            <div className="flex items-end justify-between">
              <h2 className="text-3xl font-bold">{stat.value}</h2>
              <span className={`text-sm font-medium ${stat.isPositive ? 'text-emerald-500' : 'text-destructive'}`}>
                {stat.change} this week
              </span>
            </div>
          </motion.div>
        ))}
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="lg:col-span-2 glass-card p-6 flex flex-col"
          aria-label="Emissions Trend Chart"
        >
          <header className="mb-6">
            <h3 className="text-lg font-bold">Emissions Trend</h3>
            <p className="text-sm text-muted-foreground">Your daily carbon footprint over the last 7 days.</p>
          </header>
          
          <div className="flex-1 min-h-[300px] w-full" aria-hidden="true">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorEmissions" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: 'hsl(var(--muted-foreground))' }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: 'hsl(var(--muted-foreground))' }} />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'hsl(var(--card))', borderRadius: '12px', border: '1px solid hsl(var(--border))' }}
                  itemStyle={{ color: 'hsl(var(--foreground))' }}
                />
                <Area type="monotone" dataKey="emissions" stroke="hsl(var(--primary))" strokeWidth={3} fillOpacity={1} fill="url(#colorEmissions)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.section>

        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="glass-card p-6"
        >
          <header className="mb-6">
            <h3 className="text-lg font-bold">AI Action Plan</h3>
            <p className="text-sm text-muted-foreground">Personalized recommendations.</p>
          </header>
          <InsightsPanel />
        </motion.section>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="glass-card p-6"
          aria-label="Category Breakdown"
        >
          <header className="mb-6">
            <h3 className="text-lg font-bold">Emissions by Category</h3>
            <p className="text-sm text-muted-foreground">See where your footprint is highest.</p>
          </header>
          <div className="h-[250px] w-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: 'hsl(var(--card))', borderRadius: '12px', border: '1px solid hsl(var(--border))' }}
                  itemStyle={{ color: 'hsl(var(--foreground))' }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex flex-col justify-center gap-2 ml-4">
              {categoryData.map((category) => (
                <div key={category.name} className="flex items-center gap-2 text-sm">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: category.color }} />
                  <span>{category.name} ({category.value}%)</span>
                </div>
              ))}
            </div>
          </div>
        </motion.section>

        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="glass-card p-6 flex flex-col"
        >
          <header className="mb-6">
            <h3 className="text-lg font-bold flex items-center gap-2"><Lightbulb className="w-5 h-5 text-amber-500" /> "What If" Simulator</h3>
            <p className="text-sm text-muted-foreground">Project your carbon savings instantly.</p>
          </header>
          
          <div className="space-y-4 flex-1">
            <select 
              className="w-full p-4 rounded-xl bg-background/50 border border-border focus:border-primary outline-none transition-colors text-sm font-medium"
              value={whatIfScenario}
              onChange={(e) => setWhatIfScenario(e.target.value)}
              aria-label="Select a what-if scenario"
            >
              <option value="none">Select a lifestyle change...</option>
              <option value="ev">Switch to an Electric Vehicle</option>
              <option value="vegan">Eat plant-based 3 days a week</option>
              <option value="solar">Install residential Solar Panels</option>
              <option value="flight">Skip 1 domestic flight this year</option>
              <option value="thrift">Buy 50% second-hand clothing</option>
            </select>

            {whatIfScenario !== "none" && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="p-6 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-center mt-4"
              >
                <div className="text-sm text-emerald-600 dark:text-emerald-400 font-medium mb-1">Estimated Annual CO₂ Savings</div>
                <div className="text-4xl font-bold text-emerald-500">-{projectedReduction.val}</div>
                <div className="text-sm font-medium text-emerald-600/80 mt-1">({projectedReduction.pct}% of total footprint)</div>
                <p className="text-sm text-muted-foreground mt-4 leading-relaxed">{projectedReduction.action} This change alone would elevate your eco-score.</p>
              </motion.div>
            )}
          </div>
        </motion.section>
      </div>
    </div>
  )
}
