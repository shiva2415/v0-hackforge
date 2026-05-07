"use client"

import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import { ArrowRight, Terminal } from "lucide-react"
import { TerminalCursor } from "./terminal-cursor"

const terminalLines = [
  "$ lnrcmd init --project hackathon",
  "> Initializing project workspace...",
  "> Loading modules: [tasks, cycles, teams]",
  "> Connecting to collaboration server...",
  "> Ready. Ship faster.",
]

export function HeroSection() {
  const [displayedLines, setDisplayedLines] = useState<string[]>([])
  const [currentLine, setCurrentLine] = useState(0)
  const [currentChar, setCurrentChar] = useState(0)
  const [showDashboard, setShowDashboard] = useState(false)

  useEffect(() => {
    if (currentLine >= terminalLines.length) {
      const timeout = setTimeout(() => setShowDashboard(true), 600)
      return () => clearTimeout(timeout)
    }

    const line = terminalLines[currentLine]
    if (currentChar < line.length) {
      const speed = line.startsWith("$") ? 40 : 20
      const timeout = setTimeout(() => {
        setDisplayedLines((prev) => {
          const updated = [...prev]
          updated[currentLine] = line.slice(0, currentChar + 1)
          return updated
        })
        setCurrentChar((c) => c + 1)
      }, speed)
      return () => clearTimeout(timeout)
    } else {
      const timeout = setTimeout(() => {
        setCurrentLine((l) => l + 1)
        setCurrentChar(0)
      }, 300)
      return () => clearTimeout(timeout)
    }
  }, [currentLine, currentChar])

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-6 overflow-hidden">
      {/* Grid Background */}
      <div className="absolute inset-0 grid-bg opacity-30" />

      {/* Radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-terminal-green/5 blur-[120px]" />

      {/* Scanline */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="w-full h-px bg-terminal-green/10 animate-scanline" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative z-10 text-center max-w-3xl mx-auto"
      >
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-terminal-green/20 bg-terminal-green/5 mb-8"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-terminal-green animate-glow-pulse" />
          <span className="text-xs text-terminal-green tracking-wider">REDESIGNED FOR HACKERS</span>
        </motion.div>

        {/* Title */}
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-foreground tracking-tight leading-tight text-balance">
          <span className="text-terminal-green">Linear</span>
          {", "}reimagined
          <br />
          <span className="text-muted-foreground">through the terminal.</span>
        </h1>

        <p className="mt-6 text-base md:text-lg text-muted-foreground max-w-xl mx-auto leading-relaxed text-pretty">
          Project tracking that feels like home. Terminalcore aesthetics meet glassmorphism
          in a redesign built for developers who ship.
        </p>

        {/* CTA Buttons */}
        <div className="mt-8 flex items-center justify-center gap-4 flex-wrap">
          <button className="flex items-center gap-2 px-6 py-3 rounded-md bg-terminal-green text-primary-foreground text-sm font-semibold hover:shadow-[0_0_24px_var(--terminal-green-glow)] transition-all duration-300">
            Enter Dashboard
            <ArrowRight className="w-4 h-4" />
          </button>
          <button className="flex items-center gap-2 px-6 py-3 rounded-md border border-glass-border text-foreground text-sm hover:border-terminal-green/40 hover:bg-terminal-green/5 transition-all duration-300">
            <Terminal className="w-4 h-4" />
            View Demo
          </button>
        </div>
      </motion.div>

      {/* Terminal Preview */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: showDashboard ? 1 : 0.7, y: showDashboard ? 0 : 40 }}
        transition={{ duration: 0.8, delay: 0.5 }}
        className="relative z-10 mt-16 w-full max-w-2xl"
      >
        <div className="glass-panel-strong rounded-lg overflow-hidden shadow-[0_0_60px_var(--terminal-green-glow)]">
          {/* Terminal header */}
          <div className="flex items-center gap-2 px-4 py-2.5 border-b border-glass-border">
            <div className="flex items-center gap-1.5">
              <div className="w-2.5 h-2.5 rounded-full bg-destructive/60" />
              <div className="w-2.5 h-2.5 rounded-full bg-chart-4/60" />
              <div className="w-2.5 h-2.5 rounded-full bg-terminal-green/60" />
            </div>
            <span className="flex-1 text-center text-[10px] text-muted-foreground tracking-wider">
              lnrcmd@workspace ~ /hackathon
            </span>
          </div>

          {/* Terminal body */}
          <div className="p-4 font-mono text-sm space-y-1 min-h-[140px]">
            {displayedLines.map((line, i) => (
              <div
                key={i}
                className={
                  line.startsWith("$")
                    ? "text-terminal-green"
                    : line.startsWith(">")
                    ? "text-muted-foreground"
                    : "text-foreground"
                }
              >
                {line}
              </div>
            ))}
            {currentLine < terminalLines.length && (
              <div className="flex items-center">
                <span className="text-terminal-green">
                  {displayedLines[currentLine] || ""}
                </span>
                <TerminalCursor />
              </div>
            )}
            {showDashboard && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="pt-2 text-terminal-green flex items-center gap-1"
              >
                <span className="text-muted-foreground">{">"}</span>
                <span>All systems operational.</span>
                <TerminalCursor />
              </motion.div>
            )}
          </div>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3 }}
        className="absolute bottom-8 flex flex-col items-center gap-2 text-muted-foreground"
      >
        <span className="text-[10px] tracking-widest uppercase">Scroll to explore</span>
        <div className="w-px h-8 bg-terminal-green/30" />
      </motion.div>
    </section>
  )
}
