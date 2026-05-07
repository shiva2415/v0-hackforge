"use client"

import { motion } from "framer-motion"
import { GlassCard } from "./glass-card"

const teamMembers = [
  {
    initials: "JD",
    name: "jane.dev",
    role: "Lead Engineer",
    status: "online" as const,
    issuesCompleted: 34,
    issuesOpen: 5,
  },
  {
    initials: "SK",
    name: "sam.k",
    role: "Frontend Dev",
    status: "online" as const,
    issuesCompleted: 28,
    issuesOpen: 3,
  },
  {
    initials: "AL",
    name: "alex.l",
    role: "Designer",
    status: "away" as const,
    issuesCompleted: 19,
    issuesOpen: 4,
  },
  {
    initials: "MK",
    name: "mike.k",
    role: "Backend Dev",
    status: "online" as const,
    issuesCompleted: 22,
    issuesOpen: 6,
  },
]

export function TeamPanel() {
  return (
    <GlassCard className="p-0 overflow-hidden">
      <div className="px-4 py-3 border-b border-glass-border">
        <h3 className="text-sm font-bold text-foreground">Team</h3>
        <p className="text-[10px] text-muted-foreground mt-0.5">4 members active</p>
      </div>

      <div className="divide-y divide-glass-border/50">
        {teamMembers.map((member, i) => (
          <motion.div
            key={member.name}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: i * 0.1 }}
            className="flex items-center gap-3 px-4 py-3 hover:bg-terminal-green/5 transition-colors"
          >
            {/* Avatar */}
            <div className="relative">
              <div className="w-8 h-8 rounded-full bg-terminal-green/15 border border-terminal-green/30 flex items-center justify-center">
                <span className="text-xs text-terminal-green font-bold">{member.initials}</span>
              </div>
              <span
                className={`absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full border-2 border-background ${
                  member.status === "online"
                    ? "bg-terminal-green"
                    : "bg-chart-4"
                }`}
              />
            </div>

            {/* Info */}
            <div className="flex-1 min-w-0">
              <p className="text-xs text-foreground font-medium">{member.name}</p>
              <p className="text-[10px] text-muted-foreground">{member.role}</p>
            </div>

            {/* Stats */}
            <div className="flex items-center gap-3 text-[10px]">
              <div className="text-right">
                <p className="text-terminal-green font-mono">{member.issuesCompleted}</p>
                <p className="text-muted-foreground">done</p>
              </div>
              <div className="text-right">
                <p className="text-foreground font-mono">{member.issuesOpen}</p>
                <p className="text-muted-foreground">open</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </GlassCard>
  )
}
