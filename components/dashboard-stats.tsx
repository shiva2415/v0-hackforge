"use client"

import { motion } from "framer-motion"
import { TrendingUp, TrendingDown, CheckCircle2, Clock, AlertCircle, Layers } from "lucide-react"
import { GlassCard } from "./glass-card"

const stats = [
  {
    label: "Open Issues",
    value: "47",
    change: "-12%",
    trending: "down" as const,
    icon: AlertCircle,
    accent: "text-chart-2",
  },
  {
    label: "Completed",
    value: "128",
    change: "+23%",
    trending: "up" as const,
    icon: CheckCircle2,
    accent: "text-terminal-green",
  },
  {
    label: "In Progress",
    value: "18",
    change: "+5%",
    trending: "up" as const,
    icon: Clock,
    accent: "text-chart-4",
  },
  {
    label: "Active Cycles",
    value: "3",
    change: "0%",
    trending: "up" as const,
    icon: Layers,
    accent: "text-foreground",
  },
]

export function DashboardStats() {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
      {stats.map((stat, i) => {
        const Icon = stat.icon
        return (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <GlassCard hover className="flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <Icon className={`w-4 h-4 ${stat.accent}`} />
                <div className={`flex items-center gap-1 text-[10px] ${
                  stat.trending === "up" ? "text-terminal-green" : "text-chart-2"
                }`}>
                  {stat.trending === "up" ? (
                    <TrendingUp className="w-3 h-3" />
                  ) : (
                    <TrendingDown className="w-3 h-3" />
                  )}
                  {stat.change}
                </div>
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                <p className="text-[10px] text-muted-foreground uppercase tracking-wider mt-0.5">
                  {stat.label}
                </p>
              </div>
            </GlassCard>
          </motion.div>
        )
      })}
    </div>
  )
}
