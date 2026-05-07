"use client"

import { useState } from "react"
import {
  LayoutDashboard,
  ListTodo,
  Users,
  MessageSquare,
  Settings,
  Search,
  ChevronDown,
  Folder,
  Zap,
  GitBranch,
  BarChart3,
  Terminal,
} from "lucide-react"
import { cn } from "@/lib/utils"

const mainNavItems = [
  { icon: LayoutDashboard, label: "Dashboard", id: "dashboard" },
  { icon: ListTodo, label: "My Issues", id: "issues" },
  { icon: BarChart3, label: "Projects", id: "projects" },
  { icon: Users, label: "Team", id: "team" },
  { icon: MessageSquare, label: "Messages", id: "messages" },
  { icon: GitBranch, label: "Cycles", id: "cycles" },
]

const projectItems = [
  { label: "Frontend Redesign", color: "bg-terminal-green" },
  { label: "API v2 Migration", color: "bg-chart-2" },
  { label: "Auth System", color: "bg-chart-4" },
]

interface SidebarNavProps {
  activeSection: string
  onNavigate: (section: string) => void
}

export function SidebarNav({ activeSection, onNavigate }: SidebarNavProps) {
  const [projectsOpen, setProjectsOpen] = useState(true)

  return (
    <aside className="glass-panel-strong w-56 flex flex-col h-screen fixed left-0 top-0 z-40">
      {/* Logo area */}
      <div className="flex items-center gap-2.5 px-4 py-4 border-b border-glass-border">
        <div className="w-7 h-7 rounded bg-terminal-green/20 flex items-center justify-center border border-terminal-green/40">
          <Terminal className="w-4 h-4 text-terminal-green" />
        </div>
        <div>
          <h1 className="text-sm font-bold text-foreground tracking-wider">LNRCMD</h1>
          <p className="text-[10px] text-muted-foreground">v2.0.1</p>
        </div>
      </div>

      {/* Search */}
      <button
        onClick={() => onNavigate("command")}
        className="mx-3 mt-3 flex items-center gap-2 px-3 py-2 rounded-md text-xs text-muted-foreground border border-glass-border bg-secondary/30 hover:border-terminal-green/30 hover:text-foreground transition-colors"
      >
        <Search className="w-3.5 h-3.5" />
        <span className="flex-1 text-left">Search...</span>
        <kbd className="text-[10px] px-1.5 py-0.5 rounded border border-glass-border bg-secondary/50 text-muted-foreground">
          {"/"}</kbd>
      </button>

      {/* Main Nav */}
      <nav className="flex-1 px-2 py-3 space-y-0.5 overflow-y-auto">
        {mainNavItems.map((item) => {
          const Icon = item.icon
          const isActive = activeSection === item.id
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={cn(
                "w-full flex items-center gap-2.5 px-3 py-2 rounded-md text-xs transition-all duration-200",
                isActive
                  ? "bg-terminal-green/10 text-terminal-green border border-terminal-green/20"
                  : "text-muted-foreground hover:text-foreground hover:bg-secondary/40 border border-transparent"
              )}
            >
              <Icon className="w-4 h-4" />
              <span>{item.label}</span>
              {item.id === "issues" && (
                <span className="ml-auto text-[10px] px-1.5 py-0.5 rounded bg-terminal-green/15 text-terminal-green border border-terminal-green/20">
                  12
                </span>
              )}
            </button>
          )
        })}

        {/* Projects Section */}
        <div className="pt-4">
          <button
            onClick={() => setProjectsOpen(!projectsOpen)}
            className="w-full flex items-center gap-1.5 px-3 py-1.5 text-[10px] uppercase tracking-widest text-muted-foreground hover:text-foreground transition-colors"
          >
            <ChevronDown
              className={cn(
                "w-3 h-3 transition-transform duration-200",
                !projectsOpen && "-rotate-90"
              )}
            />
            Projects
          </button>
          {projectsOpen && (
            <div className="mt-1 space-y-0.5">
              {projectItems.map((project) => (
                <button
                  key={project.label}
                  className="w-full flex items-center gap-2.5 px-3 py-1.5 rounded-md text-xs text-muted-foreground hover:text-foreground hover:bg-secondary/40 transition-colors"
                >
                  <span className={cn("w-2 h-2 rounded-sm", project.color)} />
                  <span className="truncate">{project.label}</span>
                </button>
              ))}
              <button className="w-full flex items-center gap-2.5 px-3 py-1.5 rounded-md text-xs text-muted-foreground/50 hover:text-muted-foreground transition-colors">
                <Folder className="w-3.5 h-3.5" />
                <span>Add project...</span>
              </button>
            </div>
          )}
        </div>
      </nav>

      {/* Bottom section */}
      <div className="border-t border-glass-border px-3 py-3 space-y-2">
        <button className="w-full flex items-center gap-2.5 px-3 py-2 rounded-md text-xs text-muted-foreground hover:text-foreground hover:bg-secondary/40 transition-colors">
          <Zap className="w-4 h-4" />
          <span>Quick Actions</span>
        </button>
        <button className="w-full flex items-center gap-2.5 px-3 py-2 rounded-md text-xs text-muted-foreground hover:text-foreground hover:bg-secondary/40 transition-colors">
          <Settings className="w-4 h-4" />
          <span>Settings</span>
        </button>

        {/* User */}
        <div className="flex items-center gap-2.5 px-3 py-2 rounded-md bg-secondary/20 border border-glass-border">
          <div className="w-6 h-6 rounded-full bg-terminal-green/20 border border-terminal-green/40 flex items-center justify-center">
            <span className="text-[10px] text-terminal-green font-bold">JD</span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs text-foreground truncate">jane.dev</p>
            <p className="text-[10px] text-muted-foreground">Online</p>
          </div>
          <div className="w-1.5 h-1.5 rounded-full bg-terminal-green animate-glow-pulse" />
        </div>
      </div>
    </aside>
  )
}
