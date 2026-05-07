import { cn } from "@/lib/utils"

type Priority = "urgent" | "high" | "medium" | "low" | "none"

const priorityConfig: Record<Priority, { label: string; bars: number; color: string }> = {
  urgent: { label: "Urgent", bars: 4, color: "bg-destructive" },
  high: { label: "High", bars: 3, color: "bg-chart-2" },
  medium: { label: "Medium", bars: 2, color: "bg-terminal-green" },
  low: { label: "Low", bars: 1, color: "bg-muted-foreground" },
  none: { label: "No priority", bars: 0, color: "bg-muted-foreground" },
}

export function PriorityIcon({ priority }: { priority: Priority }) {
  const config = priorityConfig[priority]
  return (
    <div className="flex items-end gap-px h-3.5" title={config.label}>
      {[1, 2, 3, 4].map((bar) => (
        <div
          key={bar}
          className={cn(
            "w-1 rounded-[1px] transition-colors",
            bar <= config.bars ? config.color : "bg-muted/40"
          )}
          style={{ height: `${(bar / 4) * 100}%` }}
        />
      ))}
    </div>
  )
}
