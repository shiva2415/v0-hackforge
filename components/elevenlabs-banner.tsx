"use client"

import { motion } from "framer-motion"
import { Volume2, Mic, Sparkles } from "lucide-react"
import { GlassCard } from "./glass-card"

export function ElevenLabsBanner() {
  return (
    <section className="py-16 px-6 relative overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-10" />
      
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="max-w-4xl mx-auto"
      >
        <GlassCard className="p-8 md:p-12 relative overflow-hidden">
          {/* Gradient accent */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-terminal-green via-emerald-400 to-teal-500" />
          
          <div className="flex flex-col md:flex-row items-center gap-8">
            {/* Logo and branding */}
            <div className="flex-shrink-0">
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-terminal-green/20 to-emerald-500/10 border border-terminal-green/30 flex items-center justify-center">
                <svg
                  viewBox="0 0 32 32"
                  className="w-10 h-10 text-terminal-green"
                  fill="currentColor"
                >
                  <path d="M8 4h4v24H8V4zm12 0h4v24h-4V4z" />
                </svg>
              </div>
            </div>
            
            {/* Content */}
            <div className="flex-1 text-center md:text-left">
              <div className="flex items-center justify-center md:justify-start gap-2 mb-3">
                <span className="text-xs font-mono uppercase tracking-wider text-terminal-green">
                  Powered by
                </span>
                <span className="px-2 py-0.5 rounded bg-terminal-green/10 border border-terminal-green/20 text-xs font-mono text-terminal-green">
                  ElevenLabs
                </span>
              </div>
              
              <h3 className="text-xl md:text-2xl font-bold text-foreground mb-3">
                Voice-First Project Management
              </h3>
              
              <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                Experience the future of productivity with AI-powered voice interactions. 
                Get guided tours, ask questions naturally, and navigate your projects with voice commands.
              </p>
              
              {/* Feature pills */}
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-3">
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-background/50 border border-border text-xs text-muted-foreground">
                  <Volume2 className="w-3.5 h-3.5 text-terminal-green" />
                  <span>Voice-Guided Tours</span>
                </div>
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-background/50 border border-border text-xs text-muted-foreground">
                  <Mic className="w-3.5 h-3.5 text-terminal-green" />
                  <span>AI Conversations</span>
                </div>
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-background/50 border border-border text-xs text-muted-foreground">
                  <Sparkles className="w-3.5 h-3.5 text-terminal-green" />
                  <span>Terminal SFX</span>
                </div>
              </div>
            </div>
          </div>
        </GlassCard>
      </motion.div>
    </section>
  )
}
