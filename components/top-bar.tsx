"use client"

import { Bell, Plus, Command } from "lucide-react"

interface TopBarProps {
  title: string
  subtitle?: string
}

export function TopBar({ title, subtitle }: TopBarProps) {
  return (
    <header className="h-12 flex items-center justify-between px-6 border-b border-glass-border glass-panel sticky top-0 z-30">
      <div className="flex items-center gap-3">
        <div>
          <h2 className="text-sm font-bold text-foreground tracking-wide">{title}</h2>
          {subtitle && (
            <p className="text-[10px] text-muted-foreground">{subtitle}</p>
          )}
        </div>
      </div>

      <div className="flex items-center gap-2">
        <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs bg-terminal-green/10 text-terminal-green border border-terminal-green/20 hover:bg-terminal-green/20 transition-colors">
          <Plus className="w-3.5 h-3.5" />
          New Issue
        </button>

        <button className="p-2 rounded-md text-muted-foreground hover:text-foreground hover:bg-secondary/40 transition-colors relative">
          <Bell className="w-4 h-4" />
          <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-terminal-green" />
        </button>

        <button className="p-2 rounded-md text-muted-foreground hover:text-foreground hover:bg-secondary/40 transition-colors">
          <Command className="w-4 h-4" />
        </button>
      </div>
    </header>
  )
}
