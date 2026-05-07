"use client"

import { useState, useEffect, useCallback } from "react"
import { HeroSection } from "@/components/hero-section"
import { SidebarNav } from "@/components/sidebar-nav"
import { DashboardView } from "@/components/dashboard-view"
import { FeaturesSection } from "@/components/features-section"
import { CommandPalette } from "@/components/command-palette"
import { Footer } from "@/components/footer"
import { VoiceTour } from "@/components/voice-tour"
import { AIAgentWidget } from "@/components/ai-agent-widget"
import { SFXToggle } from "@/components/terminal-sfx"
import { ElevenLabsBanner } from "@/components/elevenlabs-banner"

export default function Home() {
  const [view, setView] = useState<"landing" | "app">("landing")
  const [activeSection, setActiveSection] = useState("dashboard")
  const [commandOpen, setCommandOpen] = useState(false)

  const handleNavigate = useCallback(
    (section: string) => {
      if (section === "command") {
        setCommandOpen(true)
        return
      }
      setActiveSection(section)
      if (view === "landing") {
        setView("app")
      }
    },
    [view]
  )

  // Keyboard shortcut for command palette
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "/" && !e.metaKey && !e.ctrlKey) {
        const target = e.target as HTMLElement
        if (target.tagName !== "INPUT" && target.tagName !== "TEXTAREA") {
          e.preventDefault()
          setCommandOpen(true)
        }
      }
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault()
        setCommandOpen(true)
      }
    }
    document.addEventListener("keydown", handleKeyDown)
    return () => document.removeEventListener("keydown", handleKeyDown)
  }, [])

  if (view === "landing") {
    return (
      <div className="min-h-screen bg-background relative">
        <SFXToggle />
        <HeroSection />
        <ElevenLabsBanner />
        <FeaturesSection />

        {/* CTA to enter app */}
        <section className="py-24 px-6 text-center relative">
          <div className="absolute inset-0 grid-bg opacity-20" />
          <div className="relative z-10 max-w-xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground tracking-tight text-balance">
              Ready to ship?
            </h2>
            <p className="mt-4 text-sm text-muted-foreground leading-relaxed">
              Enter the dashboard and experience project tracking the way it was meant to be.
            </p>
            <button
              onClick={() => setView("app")}
              className="mt-8 px-8 py-3 rounded-md bg-terminal-green text-primary-foreground text-sm font-semibold hover:shadow-[0_0_24px_var(--terminal-green-glow)] transition-all duration-300"
            >
              Launch Dashboard
            </button>
          </div>
        </section>

        <Footer />
        <CommandPalette open={commandOpen} onClose={() => setCommandOpen(false)} />
        <VoiceTour />
        <AIAgentWidget />
      </div>
    )
  }

  return (
    <div className="flex min-h-screen bg-background">
      <SidebarNav activeSection={activeSection} onNavigate={handleNavigate} />
      <div className="ml-56 flex-1">
        <DashboardView activeSection={activeSection} />
      </div>
      <CommandPalette open={commandOpen} onClose={() => setCommandOpen(false)} />

      {/* Back to landing button */}
      <button
        onClick={() => setView("landing")}
        className="fixed bottom-4 right-4 z-40 px-3 py-1.5 rounded-md text-[10px] text-muted-foreground border border-glass-border bg-secondary/30 hover:text-terminal-green hover:border-terminal-green/30 transition-all"
      >
        Back to Landing
      </button>
    </div>
  )
}
