"use client"

import { useEffect, useState, useCallback } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  Search,
  LayoutDashboard,
  ListTodo,
  Users,
  Settings,
  Plus,
  ArrowRight,
  Hash,
} from "lucide-react"

const commands = [
  { icon: Plus, label: "Create new issue", shortcut: "C" },
  { icon: LayoutDashboard, label: "Go to Dashboard", shortcut: "G D" },
  { icon: ListTodo, label: "Go to My Issues", shortcut: "G I" },
  { icon: Users, label: "Go to Team", shortcut: "G T" },
  { icon: Hash, label: "Open #general", shortcut: "G M" },
  { icon: Settings, label: "Open Settings", shortcut: "G S" },
]

interface CommandPaletteProps {
  open: boolean
  onClose: () => void
}

export function CommandPalette({ open, onClose }: CommandPaletteProps) {
  const [query, setQuery] = useState("")

  const filteredCommands = commands.filter((cmd) =>
    cmd.label.toLowerCase().includes(query.toLowerCase())
  )

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose()
    },
    [onClose]
  )

  useEffect(() => {
    if (open) {
      document.addEventListener("keydown", handleKeyDown)
      return () => document.removeEventListener("keydown", handleKeyDown)
    }
  }, [open, handleKeyDown])

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-background/60 backdrop-blur-sm z-50"
          />

          {/* Palette */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed top-[20%] left-1/2 -translate-x-1/2 w-full max-w-lg z-50"
          >
            <div className="glass-panel-strong rounded-xl overflow-hidden shadow-[0_0_60px_var(--terminal-green-glow)]">
              {/* Search input */}
              <div className="flex items-center gap-3 px-4 py-3 border-b border-glass-border">
                <Search className="w-4 h-4 text-muted-foreground" />
                <input
                  type="text"
                  autoFocus
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Type a command or search..."
                  className="flex-1 bg-transparent text-sm text-foreground placeholder:text-muted-foreground outline-none font-mono"
                />
                <kbd className="text-[10px] px-1.5 py-0.5 rounded border border-glass-border bg-secondary/50 text-muted-foreground">
                  ESC
                </kbd>
              </div>

              {/* Commands */}
              <div className="py-2 max-h-64 overflow-y-auto">
                <p className="px-4 py-1.5 text-[10px] text-muted-foreground uppercase tracking-widest">
                  Commands
                </p>
                {filteredCommands.map((cmd) => {
                  const Icon = cmd.icon
                  return (
                    <button
                      key={cmd.label}
                      onClick={onClose}
                      className="w-full flex items-center gap-3 px-4 py-2.5 text-xs text-foreground hover:bg-terminal-green/10 hover:text-terminal-green transition-colors"
                    >
                      <Icon className="w-4 h-4 text-muted-foreground" />
                      <span className="flex-1 text-left">{cmd.label}</span>
                      <div className="flex items-center gap-1">
                        {cmd.shortcut.split(" ").map((key) => (
                          <kbd
                            key={key}
                            className="text-[10px] px-1.5 py-0.5 rounded border border-glass-border bg-secondary/50 text-muted-foreground min-w-[20px] text-center"
                          >
                            {key}
                          </kbd>
                        ))}
                      </div>
                      <ArrowRight className="w-3 h-3 text-muted-foreground/50" />
                    </button>
                  )
                })}
                {filteredCommands.length === 0 && (
                  <p className="px-4 py-6 text-xs text-muted-foreground text-center">
                    No commands found for &quot;{query}&quot;
                  </p>
                )}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
