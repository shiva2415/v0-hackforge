"use client"

import { motion } from "framer-motion"
import { GlassCard } from "./glass-card"
import { StatusBadge } from "./status-badge"
import { PriorityIcon } from "./priority-icon"
import { Calendar, User } from "lucide-react"

type TaskStatus = "backlog" | "todo" | "in-progress" | "done" | "cancelled"
type TaskPriority = "urgent" | "high" | "medium" | "low" | "none"

interface Task {
  id: string
  title: string
  status: TaskStatus
  priority: TaskPriority
  assignee: string
  date: string
  project: string
  projectColor: string
}

const tasks: Task[] = [
  {
    id: "LNR-142",
    title: "Implement glassmorphism card component",
    status: "in-progress",
    priority: "high",
    assignee: "JD",
    date: "May 7",
    project: "Frontend Redesign",
    projectColor: "bg-terminal-green",
  },
  {
    id: "LNR-141",
    title: "Set up terminal theme color tokens",
    status: "done",
    priority: "urgent",
    assignee: "SK",
    date: "May 6",
    project: "Frontend Redesign",
    projectColor: "bg-terminal-green",
  },
  {
    id: "LNR-140",
    title: "Design command palette interaction flow",
    status: "in-progress",
    priority: "medium",
    assignee: "AL",
    date: "May 7",
    project: "Frontend Redesign",
    projectColor: "bg-terminal-green",
  },
  {
    id: "LNR-139",
    title: "Migrate REST endpoints to GraphQL",
    status: "todo",
    priority: "high",
    assignee: "JD",
    date: "May 8",
    project: "API v2 Migration",
    projectColor: "bg-chart-2",
  },
  {
    id: "LNR-138",
    title: "Add rate limiting to auth endpoints",
    status: "todo",
    priority: "urgent",
    assignee: "MK",
    date: "May 8",
    project: "Auth System",
    projectColor: "bg-chart-4",
  },
  {
    id: "LNR-137",
    title: "Write integration tests for OAuth flow",
    status: "backlog",
    priority: "medium",
    assignee: "SK",
    date: "May 10",
    project: "Auth System",
    projectColor: "bg-chart-4",
  },
  {
    id: "LNR-136",
    title: "Optimize bundle size with tree shaking",
    status: "backlog",
    priority: "low",
    assignee: "AL",
    date: "May 12",
    project: "Frontend Redesign",
    projectColor: "bg-terminal-green",
  },
]

export function TaskList() {
  return (
    <GlassCard className="p-0 overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-glass-border">
        <div className="flex items-center gap-3">
          <h3 className="text-sm font-bold text-foreground">Active Issues</h3>
          <span className="text-[10px] px-1.5 py-0.5 rounded bg-secondary text-muted-foreground">
            {tasks.length}
          </span>
        </div>
        <div className="flex items-center gap-2 text-[10px] text-muted-foreground">
          <button className="hover:text-foreground transition-colors px-2 py-1 rounded hover:bg-secondary/40">
            Filter
          </button>
          <button className="hover:text-foreground transition-colors px-2 py-1 rounded hover:bg-secondary/40">
            Sort
          </button>
        </div>
      </div>

      {/* Table header */}
      <div className="grid grid-cols-[80px_1fr_100px_80px_60px_60px] gap-2 px-4 py-2 border-b border-glass-border text-[10px] uppercase tracking-wider text-muted-foreground">
        <span>ID</span>
        <span>Title</span>
        <span>Status</span>
        <span>Project</span>
        <span>Assignee</span>
        <span className="text-right">Due</span>
      </div>

      {/* Task rows */}
      <div className="divide-y divide-glass-border/50">
        {tasks.map((task, i) => (
          <motion.div
            key={task.id}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.05 }}
            className="grid grid-cols-[80px_1fr_100px_80px_60px_60px] gap-2 px-4 py-2.5 items-center hover:bg-terminal-green/5 transition-colors cursor-pointer group"
          >
            <span className="text-xs text-muted-foreground font-mono">{task.id}</span>
            <div className="flex items-center gap-2 min-w-0">
              <PriorityIcon priority={task.priority} />
              <span className="text-xs text-foreground truncate group-hover:text-terminal-green transition-colors">
                {task.title}
              </span>
            </div>
            <StatusBadge status={task.status} />
            <div className="flex items-center gap-1.5">
              <span className={`w-2 h-2 rounded-sm ${task.projectColor}`} />
              <span className="text-[10px] text-muted-foreground truncate">{task.project.split(" ")[0]}</span>
            </div>
            <div className="flex items-center justify-center">
              <div className="w-5 h-5 rounded-full bg-terminal-green/15 border border-terminal-green/30 flex items-center justify-center">
                <span className="text-[8px] text-terminal-green font-bold">{task.assignee}</span>
              </div>
            </div>
            <div className="flex items-center justify-end gap-1 text-[10px] text-muted-foreground">
              <Calendar className="w-2.5 h-2.5" />
              {task.date}
            </div>
          </motion.div>
        ))}
      </div>
    </GlassCard>
  )
}
