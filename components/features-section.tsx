"use client"

import { motion } from "framer-motion"
import { GlassCard } from "./glass-card"
import {
  Terminal,
  Layers,
  Zap,
  GitBranch,
  Users,
  Command,
} from "lucide-react"

const features = [
  {
    icon: Terminal,
    title: "Terminal-First UX",
    description:
      "Command-line inspired interface with keyboard shortcuts for every action. Navigate, create, and manage issues without lifting your hands from the keyboard.",
  },
  {
    icon: Layers,
    title: "Glassmorphic Depth",
    description:
      "Frosted glass panels with translucent layering create visual hierarchy and depth. A modern aesthetic that feels both futuristic and functional.",
  },
  {
    icon: Zap,
    title: "Real-Time Sync",
    description:
      "Instant updates across your team. Every change is reflected live with zero latency, keeping everyone in sync during fast-paced sprints.",
  },
  {
    icon: GitBranch,
    title: "Cycle Management",
    description:
      "Time-boxed sprints with automatic issue tracking. Visualize progress, burn-down rates, and team velocity at a glance.",
  },
  {
    icon: Users,
    title: "Team Collaboration",
    description:
      "Built-in messaging, @mentions, and activity feeds. Stay aligned with your team without switching between tools.",
  },
  {
    icon: Command,
    title: "Command Palette",
    description:
      "Press / to open the universal command palette. Search issues, navigate projects, create tasks, and access every feature instantly.",
  },
]

export function FeaturesSection() {
  return (
    <section className="py-24 px-6 relative">
      {/* Section header */}
      <div className="text-center mb-16 max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-terminal-green/20 bg-terminal-green/5 mb-6"
        >
          <span className="text-[10px] text-terminal-green tracking-widest uppercase">
            Core Features
          </span>
        </motion.div>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-3xl md:text-4xl font-bold text-foreground tracking-tight text-balance"
        >
          Everything you need.
          <br />
          <span className="text-muted-foreground">Nothing you don&apos;t.</span>
        </motion.h2>
      </div>

      {/* Feature Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 max-w-5xl mx-auto">
        {features.map((feature, i) => {
          const Icon = feature.icon
          return (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <GlassCard hover className="h-full space-y-3">
                <div className="w-9 h-9 rounded-md bg-terminal-green/10 border border-terminal-green/20 flex items-center justify-center">
                  <Icon className="w-4.5 h-4.5 text-terminal-green" />
                </div>
                <h3 className="text-sm font-bold text-foreground">{feature.title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </GlassCard>
            </motion.div>
          )
        })}
      </div>
    </section>
  )
}
