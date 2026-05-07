"use client"

import { motion } from "framer-motion"
import { GlassCard } from "./glass-card"
import { GitBranch, CheckCircle2, MessageSquare, AlertCircle, Plus } from "lucide-react"

const activities = [
  {
    icon: CheckCircle2,
    iconColor: "text-terminal-green",
    user: "jane.dev",
    action: "completed",
    target: "Set up terminal theme color tokens",
    time: "2m ago",
  },
  {
    icon: MessageSquare,
    iconColor: "text-chart-2",
    user: "sam.k",
    action: "commented on",
    target: "Design command palette interaction flow",
    time: "8m ago",
  },
  {
    icon: GitBranch,
    iconColor: "text-chart-4",
    user: "alex.l",
    action: "created branch",
    target: "feat/glassmorphism-cards",
    time: "15m ago",
  },
  {
    icon: AlertCircle,
    iconColor: "text-destructive",
    user: "mike.k",
    action: "flagged",
    target: "Add rate limiting to auth endpoints",
    time: "23m ago",
  },
  {
    icon: Plus,
    iconColor: "text-foreground",
    user: "jane.dev",
    action: "created",
    target: "Optimize bundle size with tree shaking",
    time: "1h ago",
  },
]

export function ActivityFeed() {
  return (
    <GlassCard className="p-0 overflow-hidden">
      <div className="px-4 py-3 border-b border-glass-border">
        <h3 className="text-sm font-bold text-foreground">Activity</h3>
      </div>
      <div className="divide-y divide-glass-border/50">
        {activities.map((activity, i) => {
          const Icon = activity.icon
          return (
            <motion.div
              key={i}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: i * 0.1 }}
              className="flex items-start gap-3 px-4 py-3 hover:bg-terminal-green/5 transition-colors"
            >
              <div className="mt-0.5">
                <Icon className={`w-3.5 h-3.5 ${activity.iconColor}`} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs leading-relaxed">
                  <span className="text-terminal-green font-medium">{activity.user}</span>
                  <span className="text-muted-foreground"> {activity.action} </span>
                  <span className="text-foreground">{activity.target}</span>
                </p>
                <p className="text-[10px] text-muted-foreground mt-0.5">{activity.time}</p>
              </div>
            </motion.div>
          )
        })}
      </div>
    </GlassCard>
  )
}
