import { cn } from "@/lib/utils"

type Status = "backlog" | "todo" | "in-progress" | "done" | "cancelled"

const statusConfig: Record<Status, { label: string; colorClass: string; dotClass: string }> = {
  backlog: {
    label: "Backlog",
    colorClass: "text-muted-foreground border-muted-foreground/30",
    dotClass: "bg-muted-foreground",
  },
  todo: {
    label: "Todo",
    colorClass: "text-foreground border-foreground/30",
    dotClass: "bg-foreground",
  },
  "in-progress": {
    label: "In Progress",
    colorClass: "text-chart-2 border-chart-2/30",
    dotClass: "bg-chart-2",
  },
  done: {
    label: "Done",
    colorClass: "text-terminal-green border-terminal-green/30",
    dotClass: "bg-terminal-green",
  },
  cancelled: {
    label: "Cancelled",
    colorClass: "text-destructive border-destructive/30",
    dotClass: "bg-destructive",
  },
}

export function StatusBadge({ status }: { status: Status }) {
  const config = statusConfig[status]
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-xs font-mono border",
        config.colorClass
      )}
    >
      <span className={cn("w-1.5 h-1.5 rounded-full", config.dotClass)} />
      {config.label}
    </span>
  )
}
