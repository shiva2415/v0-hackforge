"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { GlassCard } from "./glass-card"
import { Send, Hash } from "lucide-react"

const messages = [
  {
    user: "jane.dev",
    initials: "JD",
    message: "Just pushed the glassmorphism card component. Check it out!",
    time: "10:42 AM",
  },
  {
    user: "sam.k",
    initials: "SK",
    message: "Looks amazing. The blur effect on the borders is chef's kiss.",
    time: "10:44 AM",
  },
  {
    user: "alex.l",
    initials: "AL",
    message: "Should we add a scanline animation to the hero section? Could look really clean.",
    time: "10:47 AM",
  },
  {
    user: "jane.dev",
    initials: "JD",
    message: "Yes! I was thinking a subtle one. Let me prototype it.",
    time: "10:48 AM",
  },
  {
    user: "mike.k",
    initials: "MK",
    message: "The API rate limiter is ready for review. PR #47.",
    time: "10:52 AM",
  },
]

export function ChatPanel() {
  const [inputValue, setInputValue] = useState("")

  return (
    <GlassCard className="p-0 overflow-hidden flex flex-col h-[400px]">
      {/* Header */}
      <div className="flex items-center gap-2 px-4 py-3 border-b border-glass-border">
        <Hash className="w-3.5 h-3.5 text-muted-foreground" />
        <h3 className="text-sm font-bold text-foreground">general</h3>
        <span className="text-[10px] text-muted-foreground">5 messages</span>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-3 space-y-4">
        {messages.map((msg, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            className="flex items-start gap-2.5"
          >
            <div className="w-6 h-6 rounded-full bg-terminal-green/15 border border-terminal-green/30 flex items-center justify-center shrink-0 mt-0.5">
              <span className="text-[8px] text-terminal-green font-bold">{msg.initials}</span>
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-baseline gap-2">
                <span className="text-xs text-terminal-green font-medium">{msg.user}</span>
                <span className="text-[10px] text-muted-foreground">{msg.time}</span>
              </div>
              <p className="text-xs text-foreground leading-relaxed mt-0.5">{msg.message}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Input */}
      <div className="border-t border-glass-border px-4 py-3">
        <div className="flex items-center gap-2 px-3 py-2 rounded-md border border-glass-border bg-secondary/20 focus-within:border-terminal-green/40 transition-colors">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Type a message..."
            className="flex-1 bg-transparent text-xs text-foreground placeholder:text-muted-foreground outline-none"
          />
          <button className="p-1 text-muted-foreground hover:text-terminal-green transition-colors">
            <Send className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </GlassCard>
  )
}
