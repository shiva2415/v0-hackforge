"use client"

import { GlassCard } from "./glass-card"

const cycleData = [
  { label: "Done", count: 24, percentage: 48, color: "bg-terminal-green" },
  { label: "In Progress", count: 12, percentage: 24, color: "bg-chart-2" },
  { label: "Todo", count: 8, percentage: 16, color: "bg-foreground" },
  { label: "Backlog", count: 6, percentage: 12, color: "bg-muted-foreground" },
]

export function CycleProgress() {
  return (
    <GlassCard className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-sm font-bold text-foreground">Cycle 7 — Sprint</h3>
          <p className="text-[10px] text-muted-foreground mt-0.5">May 1 — May 14, 2026</p>
        </div>
        <span className="text-xs text-terminal-green font-mono">48%</span>
      </div>

      {/* Progress bar */}
      <div className="flex h-2 rounded-full overflow-hidden bg-secondary/30">
        {cycleData.map((item) => (
          <div
            key={item.label}
            className={`${item.color} transition-all duration-500`}
            style={{ width: `${item.percentage}%` }}
          />
        ))}
      </div>

      {/* Legend */}
      <div className="grid grid-cols-2 gap-2">
        {cycleData.map((item) => (
          <div key={item.label} className="flex items-center gap-2">
            <span className={`w-2 h-2 rounded-sm ${item.color}`} />
            <span className="text-[10px] text-muted-foreground">{item.label}</span>
            <span className="text-[10px] text-foreground font-mono ml-auto">{item.count}</span>
          </div>
        ))}
      </div>
    </GlassCard>
  )
}
