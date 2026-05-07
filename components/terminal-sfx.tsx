"use client"

import {
  createContext,
  useContext,
  useCallback,
  useRef,
  useState,
  useEffect,
} from "react"
import { Volume2, VolumeX } from "lucide-react"
import { cn } from "@/lib/utils"

interface SFXContextType {
  playKeystroke: () => void
  playBeep: () => void
  playSuccess: () => void
  playError: () => void
  playClick: () => void
  playWhoosh: () => void
  enabled: boolean
  setEnabled: (v: boolean) => void
}

const SFXContext = createContext<SFXContextType | null>(null)

export function useSFX() {
  const ctx = useContext(SFXContext)
  if (!ctx) {
    // Return no-op fallback when outside provider
    return {
      playKeystroke: () => {},
      playBeep: () => {},
      playSuccess: () => {},
      playError: () => {},
      playClick: () => {},
      playWhoosh: () => {},
      enabled: false,
      setEnabled: () => {},
    }
  }
  return ctx
}

export function SFXProvider({ children }: { children: React.ReactNode }) {
  const [enabled, setEnabled] = useState(true)
  const audioContextRef = useRef<AudioContext | null>(null)

  const getAudioContext = useCallback(() => {
    if (!audioContextRef.current) {
      audioContextRef.current = new AudioContext()
    }
    if (audioContextRef.current.state === "suspended") {
      audioContextRef.current.resume()
    }
    return audioContextRef.current
  }, [])

  const playTone = useCallback(
    (
      frequency: number,
      duration: number,
      type: OscillatorType = "square",
      volume: number = 0.05
    ) => {
      if (!enabled) return
      try {
        const ctx = getAudioContext()
        const oscillator = ctx.createOscillator()
        const gainNode = ctx.createGain()

        oscillator.type = type
        oscillator.frequency.setValueAtTime(frequency, ctx.currentTime)

        gainNode.gain.setValueAtTime(volume, ctx.currentTime)
        gainNode.gain.exponentialRampToValueAtTime(
          0.001,
          ctx.currentTime + duration
        )

        oscillator.connect(gainNode)
        gainNode.connect(ctx.destination)

        oscillator.start(ctx.currentTime)
        oscillator.stop(ctx.currentTime + duration)
      } catch {
        // Audio context may not be available
      }
    },
    [enabled, getAudioContext]
  )

  const playKeystroke = useCallback(() => {
    playTone(800 + Math.random() * 400, 0.03, "square", 0.03)
  }, [playTone])

  const playBeep = useCallback(() => {
    playTone(1200, 0.08, "sine", 0.04)
  }, [playTone])

  const playSuccess = useCallback(() => {
    if (!enabled) return
    try {
      const ctx = getAudioContext()
      const now = ctx.currentTime

      // Two-tone ascending beep
      ;[660, 880].forEach((freq, i) => {
        const osc = ctx.createOscillator()
        const gain = ctx.createGain()
        osc.type = "sine"
        osc.frequency.setValueAtTime(freq, now + i * 0.1)
        gain.gain.setValueAtTime(0.04, now + i * 0.1)
        gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.1 + 0.15)
        osc.connect(gain)
        gain.connect(ctx.destination)
        osc.start(now + i * 0.1)
        osc.stop(now + i * 0.1 + 0.15)
      })
    } catch {
      // Audio context may not be available
    }
  }, [enabled, getAudioContext])

  const playError = useCallback(() => {
    if (!enabled) return
    try {
      const ctx = getAudioContext()
      const now = ctx.currentTime

      // Two-tone descending
      ;[440, 330].forEach((freq, i) => {
        const osc = ctx.createOscillator()
        const gain = ctx.createGain()
        osc.type = "sawtooth"
        osc.frequency.setValueAtTime(freq, now + i * 0.12)
        gain.gain.setValueAtTime(0.03, now + i * 0.12)
        gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.12 + 0.15)
        osc.connect(gain)
        gain.connect(ctx.destination)
        osc.start(now + i * 0.12)
        osc.stop(now + i * 0.12 + 0.15)
      })
    } catch {
      // Audio context may not be available
    }
  }, [enabled, getAudioContext])

  const playClick = useCallback(() => {
    playTone(1000, 0.02, "square", 0.025)
  }, [playTone])

  const playWhoosh = useCallback(() => {
    if (!enabled) return
    try {
      const ctx = getAudioContext()
      const now = ctx.currentTime

      // White noise burst
      const bufferSize = ctx.sampleRate * 0.1
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate)
      const data = buffer.getChannelData(0)

      for (let i = 0; i < bufferSize; i++) {
        data[i] = (Math.random() * 2 - 1) * (1 - i / bufferSize)
      }

      const source = ctx.createBufferSource()
      const gain = ctx.createGain()
      const filter = ctx.createBiquadFilter()

      source.buffer = buffer
      filter.type = "highpass"
      filter.frequency.setValueAtTime(2000, now)
      filter.frequency.exponentialRampToValueAtTime(8000, now + 0.1)

      gain.gain.setValueAtTime(0.03, now)
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1)

      source.connect(filter)
      filter.connect(gain)
      gain.connect(ctx.destination)

      source.start(now)
    } catch {
      // Audio context may not be available
    }
  }, [enabled, getAudioContext])

  // Cleanup
  useEffect(() => {
    return () => {
      audioContextRef.current?.close()
    }
  }, [])

  return (
    <SFXContext.Provider
      value={{
        playKeystroke,
        playBeep,
        playSuccess,
        playError,
        playClick,
        playWhoosh,
        enabled,
        setEnabled,
      }}
    >
      {children}
    </SFXContext.Provider>
  )
}

export function SFXToggle() {
  const { enabled, setEnabled, playBeep } = useSFX()

  return (
    <button
      onClick={() => {
        setEnabled(!enabled)
        if (!enabled) playBeep()
      }}
      className={cn(
        "fixed top-4 right-4 z-50 flex items-center gap-2 px-3 py-1.5 rounded-md text-[10px] font-mono transition-all duration-300",
        enabled
          ? "glass-panel-strong text-terminal-green border border-terminal-green/20"
          : "glass-panel text-muted-foreground border border-glass-border"
      )}
    >
      {enabled ? (
        <Volume2 className="w-3.5 h-3.5" />
      ) : (
        <VolumeX className="w-3.5 h-3.5" />
      )}
      <span>SFX {enabled ? "ON" : "OFF"}</span>
    </button>
  )
}
