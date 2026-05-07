"use client"

import { useState, useRef, useCallback, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Volume2, VolumeX, Play, Pause, SkipForward, SkipBack, Mic } from "lucide-react"
import { cn } from "@/lib/utils"

interface TourStop {
  id: string
  title: string
  narration: string
}

const tourStops: TourStop[] = [
  {
    id: "welcome",
    title: "Welcome",
    narration:
      "Welcome to LNRCMD, a complete reimagining of Linear dot app. This project fuses Terminalcore aesthetics with Glassmorphism design to create a project tracking experience built for developers who ship.",
  },
  {
    id: "features",
    title: "Core Features",
    narration:
      "Our platform features a terminal-first user experience with keyboard shortcuts for every action, frosted glass panels with translucent layering for visual depth, real-time sync across your team, cycle management with automatic issue tracking, and a universal command palette accessible by pressing the forward slash key.",
  },
  {
    id: "dashboard",
    title: "Dashboard",
    narration:
      "The dashboard gives you an at-a-glance overview of your entire project. Track open issues, completed tasks, team velocity, and active sprints. Every metric updates in real-time, keeping everyone aligned during fast-paced hackathons.",
  },
  {
    id: "collaboration",
    title: "Collaboration",
    narration:
      "Built-in messaging, at-mentions, and activity feeds keep your team in sync. The integrated chat panel means you never have to switch between tools. Stay focused, stay shipping.",
  },
]

export function VoiceTour() {
  const [isOpen, setIsOpen] = useState(false)
  const [currentStop, setCurrentStop] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [progress, setProgress] = useState(0)
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const progressIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const clearProgressInterval = useCallback(() => {
    if (progressIntervalRef.current) {
      clearInterval(progressIntervalRef.current)
      progressIntervalRef.current = null
    }
  }, [])

  const playNarration = useCallback(
    async (stopIndex: number) => {
      const stop = tourStops[stopIndex]
      if (!stop) return

      // Stop current audio
      if (audioRef.current) {
        audioRef.current.pause()
        audioRef.current = null
      }
      clearProgressInterval()
      setIsLoading(true)
      setProgress(0)

      try {
        console.log("[v0] VoiceTour: Fetching TTS for stop:", stop.title)
        const response = await fetch("/api/tts", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ text: stop.narration }),
        })

        console.log("[v0] VoiceTour: TTS response status:", response.status)
        if (!response.ok) {
          const errText = await response.text()
          console.error("[v0] VoiceTour: TTS error response:", errText)
          throw new Error("TTS request failed")
        }

        const audioBlob = await response.blob()
        console.log("[v0] VoiceTour: Received audio blob, size:", audioBlob.size, "type:", audioBlob.type)
        const audioUrl = URL.createObjectURL(audioBlob)
        console.log("[v0] VoiceTour: Created audio URL:", audioUrl)
        const audio = new Audio(audioUrl)
        audioRef.current = audio

        audio.addEventListener("ended", () => {
          setIsPlaying(false)
          setProgress(100)
          clearProgressInterval()
          // Auto-advance to next stop
          if (stopIndex < tourStops.length - 1) {
            setTimeout(() => {
              setCurrentStop(stopIndex + 1)
              playNarration(stopIndex + 1)
            }, 1500)
          }
        })

        audio.addEventListener("canplaythrough", () => {
          console.log("[v0] VoiceTour: Audio can play through, duration:", audio.duration)
          setIsLoading(false)
          setIsPlaying(true)
          audio.play().then(() => {
            console.log("[v0] VoiceTour: Audio playing successfully")
          }).catch((err) => {
            console.error("[v0] VoiceTour: Audio play error:", err)
          })

          // Track progress
          progressIntervalRef.current = setInterval(() => {
            if (audio.duration > 0) {
              setProgress((audio.currentTime / audio.duration) * 100)
            }
          }, 100)
        })

        audio.addEventListener("error", () => {
          setIsLoading(false)
          setIsPlaying(false)
        })
      } catch {
        setIsLoading(false)
        setIsPlaying(false)
      }
    },
    [clearProgressInterval]
  )

  const togglePlayPause = useCallback(() => {
    if (isPlaying && audioRef.current) {
      audioRef.current.pause()
      clearProgressInterval()
      setIsPlaying(false)
    } else if (audioRef.current && audioRef.current.src) {
      audioRef.current.play()
      setIsPlaying(true)
      progressIntervalRef.current = setInterval(() => {
        if (audioRef.current && audioRef.current.duration > 0) {
          setProgress(
            (audioRef.current.currentTime / audioRef.current.duration) * 100
          )
        }
      }, 100)
    } else {
      playNarration(currentStop)
    }
  }, [isPlaying, currentStop, playNarration, clearProgressInterval])

  const goToStop = useCallback(
    (index: number) => {
      if (index >= 0 && index < tourStops.length) {
        setCurrentStop(index)
        if (isPlaying || audioRef.current) {
          playNarration(index)
        }
      }
    },
    [isPlaying, playNarration]
  )

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause()
        audioRef.current = null
      }
      clearProgressInterval()
    }
  }, [clearProgressInterval])

  return (
    <>
      {/* Floating Tour Button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          "fixed bottom-4 left-4 z-50 flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-mono transition-all duration-300",
          isOpen
            ? "bg-terminal-green text-primary-foreground shadow-[0_0_24px_var(--terminal-green-glow)]"
            : "glass-panel-strong text-terminal-green hover:shadow-[0_0_16px_var(--terminal-green-glow)]"
        )}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        {isPlaying ? (
          <Volume2 className="w-4 h-4 animate-pulse" />
        ) : (
          <Mic className="w-4 h-4" />
        )}
        <span>Voice Tour</span>
        {isPlaying && (
          <span className="w-1.5 h-1.5 rounded-full bg-current animate-glow-pulse" />
        )}
      </motion.button>

      {/* Tour Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, x: -20 }}
            animate={{ opacity: 1, y: 0, x: 0 }}
            exit={{ opacity: 0, y: 20, x: -20 }}
            transition={{ duration: 0.25 }}
            className="fixed bottom-16 left-4 z-50 w-80 glass-panel-strong rounded-xl overflow-hidden shadow-[0_0_40px_var(--terminal-green-glow)]"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-glass-border">
              <div className="flex items-center gap-2">
                <Volume2 className="w-3.5 h-3.5 text-terminal-green" />
                <h3 className="text-xs font-bold text-foreground tracking-wider">
                  GUIDED TOUR
                </h3>
              </div>
              <span className="text-[10px] text-muted-foreground">
                {currentStop + 1}/{tourStops.length}
              </span>
            </div>

            {/* Current stop info */}
            <div className="px-4 py-3">
              <p className="text-xs text-terminal-green font-medium mb-1">
                {tourStops[currentStop].title}
              </p>
              <p className="text-[11px] text-muted-foreground leading-relaxed line-clamp-3">
                {tourStops[currentStop].narration}
              </p>
            </div>

            {/* Progress bar */}
            <div className="px-4">
              <div className="w-full h-0.5 bg-secondary/40 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-terminal-green rounded-full"
                  style={{ width: `${progress}%` }}
                  transition={{ duration: 0.1 }}
                />
              </div>
            </div>

            {/* Controls */}
            <div className="flex items-center justify-center gap-3 px-4 py-3">
              <button
                onClick={() => goToStop(currentStop - 1)}
                disabled={currentStop === 0}
                className="p-1.5 rounded-md text-muted-foreground hover:text-foreground hover:bg-secondary/40 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
              >
                <SkipBack className="w-4 h-4" />
              </button>

              <button
                onClick={togglePlayPause}
                disabled={isLoading}
                className={cn(
                  "p-2.5 rounded-lg transition-all duration-300",
                  isPlaying
                    ? "bg-terminal-green text-primary-foreground shadow-[0_0_16px_var(--terminal-green-glow)]"
                    : "bg-terminal-green/15 text-terminal-green border border-terminal-green/30 hover:bg-terminal-green/25"
                )}
              >
                {isLoading ? (
                  <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                ) : isPlaying ? (
                  <Pause className="w-4 h-4" />
                ) : (
                  <Play className="w-4 h-4" />
                )}
              </button>

              <button
                onClick={() => goToStop(currentStop + 1)}
                disabled={currentStop === tourStops.length - 1}
                className="p-1.5 rounded-md text-muted-foreground hover:text-foreground hover:bg-secondary/40 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
              >
                <SkipForward className="w-4 h-4" />
              </button>
            </div>

            {/* Stop dots */}
            <div className="flex items-center justify-center gap-1.5 px-4 pb-3">
              {tourStops.map((_, i) => (
                <button
                  key={i}
                  onClick={() => goToStop(i)}
                  className={cn(
                    "w-1.5 h-1.5 rounded-full transition-all duration-300",
                    i === currentStop
                      ? "bg-terminal-green w-4"
                      : i < currentStop
                      ? "bg-terminal-green/40"
                      : "bg-secondary"
                  )}
                />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
