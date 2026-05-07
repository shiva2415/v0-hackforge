"use client"

import { useState, useRef, useCallback } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  MessageSquare,
  X,
  Send,
  Bot,
  Mic,
  MicOff,
  Volume2,
} from "lucide-react"
import { cn } from "@/lib/utils"

interface ChatMessage {
  role: "user" | "assistant"
  content: string
  timestamp: Date
}

async function speakText(text: string): Promise<void> {
  try {
    console.log("[v0] AIAgent: Requesting TTS for response")
    const response = await fetch("/api/tts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text }),
    })
    
    if (!response.ok) {
      console.error("[v0] AIAgent: TTS request failed:", response.status)
      return
    }
    
    const audioBlob = await response.blob()
    console.log("[v0] AIAgent: Received audio blob, size:", audioBlob.size)
    const audioUrl = URL.createObjectURL(audioBlob)
    const audio = new Audio(audioUrl)
    
    audio.play().then(() => {
      console.log("[v0] AIAgent: Audio playing")
    }).catch((err) => {
      console.error("[v0] AIAgent: Audio play error:", err)
    })
  } catch (err) {
    console.error("[v0] AIAgent: TTS error:", err)
  }
}

export function AIAgentWidget() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "assistant",
      content:
        "Hey! I'm LNRCMD's AI assistant, powered by ElevenLabs. Ask me anything about this project, its features, or how the Terminalcore meets Glassmorphism redesign works.",
      timestamp: new Date(),
    },
  ])
  const [inputValue, setInputValue] = useState("")
  const [isListening, setIsListening] = useState(false)
  const [isResponding, setIsResponding] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  const scrollToBottom = useCallback(() => {
    setTimeout(() => {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
    }, 100)
  }, [])

  const projectKnowledge: Record<string, string> = {
    about:
      "LNRCMD is a comprehensive reimagining of Linear.app, combining Terminalcore aesthetics — dark backgrounds, monospace fonts, terminal-green color palette, blinking cursors, and command-line inspired UI — with Glassmorphism elements like frosted glass panels, translucent layers, and backdrop blur effects.",
    features:
      "Key features include: a terminal-first UX with keyboard shortcuts, glassmorphic depth with frosted panels, real-time team sync, cycle/sprint management, built-in team collaboration with chat, and a universal command palette triggered by pressing the / key or Cmd+K.",
    tech:
      "Built with Next.js 16, React 19, Tailwind CSS v4, Framer Motion for animations, and ElevenLabs for voice AI features including text-to-speech narration, conversational AI, and terminal sound effects.",
    elevenlabs:
      "ElevenLabs integration powers three features: 1) A voice-guided tour that narrates each section using the TTS API, 2) This conversational AI agent for interactive Q&A, and 3) Terminal sound effects that enhance the hacker aesthetic with synthesized audio feedback.",
    hackathon:
      "This project was built for the ElevenLabs hackathon, showcasing how voice AI can enhance developer tools and project management interfaces. The goal is to demonstrate that AI-powered voice narration and conversational agents can make complex tools more accessible.",
    design:
      "The design system uses oklch color space for precise color control, with a terminal-green primary, dark background tones, and custom glassmorphism utility classes. The UI follows Linear's layout patterns with a sidebar nav, top bar, and content area.",
  }

  const generateResponse = useCallback(
    (userMessage: string): string => {
      const lower = userMessage.toLowerCase()

      if (lower.includes("about") || lower.includes("what is") || lower.includes("tell me")) {
        return projectKnowledge.about
      }
      if (lower.includes("feature") || lower.includes("what can") || lower.includes("do")) {
        return projectKnowledge.features
      }
      if (lower.includes("tech") || lower.includes("stack") || lower.includes("built with")) {
        return projectKnowledge.tech
      }
      if (lower.includes("elevenlabs") || lower.includes("eleven") || lower.includes("voice") || lower.includes("audio")) {
        return projectKnowledge.elevenlabs
      }
      if (lower.includes("hackathon") || lower.includes("why") || lower.includes("purpose")) {
        return projectKnowledge.hackathon
      }
      if (lower.includes("design") || lower.includes("style") || lower.includes("look") || lower.includes("aesthetic")) {
        return projectKnowledge.design
      }
      if (lower.includes("hello") || lower.includes("hi") || lower.includes("hey")) {
        return "Hey there, hacker! What would you like to know about LNRCMD? I can tell you about the features, tech stack, design system, ElevenLabs integration, or why we built this."
      }

      return `Great question! LNRCMD is a Linear.app redesign that merges Terminalcore with Glassmorphism. You can ask me about the features, tech stack, design system, ElevenLabs integration, or the hackathon. What interests you most?`
    },
    [projectKnowledge]
  )

  const handleSend = useCallback(() => {
    if (!inputValue.trim() || isResponding) return

    const userMsg: ChatMessage = {
      role: "user",
      content: inputValue.trim(),
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMsg])
    setInputValue("")
    setIsResponding(true)
    scrollToBottom()

    // Simulate AI response with typing delay
    setTimeout(async () => {
      const response = generateResponse(userMsg.content)
      const assistantMsg: ChatMessage = {
        role: "assistant",
        content: response,
        timestamp: new Date(),
      }
      setMessages((prev) => [...prev, assistantMsg])
      setIsResponding(false)
      scrollToBottom()
      
      // Speak the response using ElevenLabs TTS
      await speakText(response)
    }, 800 + Math.random() * 700)
  }, [inputValue, isResponding, generateResponse, scrollToBottom])

  const toggleListening = useCallback(() => {
    if (!("webkitSpeechRecognition" in window || "SpeechRecognition" in window)) {
      return
    }

    setIsListening((prev) => !prev)

    if (!isListening) {
      const SpeechRecognition =
        window.SpeechRecognition || window.webkitSpeechRecognition
      const recognition = new SpeechRecognition()
      recognition.continuous = false
      recognition.interimResults = false

      recognition.onresult = (event: SpeechRecognitionEvent) => {
        const transcript = event.results[0][0].transcript
        setInputValue(transcript)
        setIsListening(false)
      }

      recognition.onerror = () => {
        setIsListening(false)
      }

      recognition.onend = () => {
        setIsListening(false)
      }

      recognition.start()
    }
  }, [isListening])

  return (
    <>
      {/* Floating Agent Button */}
      <motion.button
        onClick={() => {
          setIsOpen(!isOpen)
          if (!isOpen) {
            setTimeout(() => inputRef.current?.focus(), 300)
          }
        }}
        className={cn(
          "fixed bottom-4 right-16 z-50 flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-mono transition-all duration-300",
          isOpen
            ? "bg-terminal-green text-primary-foreground shadow-[0_0_24px_var(--terminal-green-glow)]"
            : "glass-panel-strong text-terminal-green hover:shadow-[0_0_16px_var(--terminal-green-glow)]"
        )}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        {isOpen ? (
          <X className="w-4 h-4" />
        ) : (
          <Bot className="w-4 h-4" />
        )}
        <span>AI Agent</span>
      </motion.button>

      {/* Chat Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.25 }}
            className="fixed bottom-16 right-16 z-50 w-96 h-[480px] rounded-xl overflow-hidden shadow-[0_0_60px_var(--terminal-green-glow)] flex flex-col bg-[oklch(0.08_0.006_160/0.97)] backdrop-blur-2xl border border-glass-border"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-glass-border bg-[oklch(0.06_0.004_160/0.95)]">
              <div className="flex items-center gap-2.5">
                <div className="w-7 h-7 rounded-md bg-terminal-green/15 border border-terminal-green/30 flex items-center justify-center">
                  <Bot className="w-4 h-4 text-terminal-green" />
                </div>
                <div>
                  <h3 className="text-xs font-bold text-foreground tracking-wider">
                    LNRCMD Agent
                  </h3>
                  <div className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-terminal-green animate-glow-pulse" />
                    <span className="text-[10px] text-terminal-green">
                      Powered by ElevenLabs
                    </span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <button className="p-1.5 rounded-md text-muted-foreground hover:text-foreground hover:bg-secondary/40 transition-colors">
                  <Volume2 className="w-3.5 h-3.5" />
                </button>
                <button className="p-1.5 rounded-md text-muted-foreground hover:text-foreground hover:bg-secondary/40 transition-colors">
                  <MessageSquare className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto px-4 py-3 space-y-3 bg-[oklch(0.07_0.005_160/0.98)]">
              {messages.map((msg, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 }}
                  className={cn(
                    "flex gap-2.5",
                    msg.role === "user" ? "flex-row-reverse" : ""
                  )}
                >
                  {msg.role === "assistant" && (
                    <div className="w-6 h-6 rounded-md bg-terminal-green/15 border border-terminal-green/30 flex items-center justify-center shrink-0 mt-0.5">
                      <Bot className="w-3 h-3 text-terminal-green" />
                    </div>
                  )}
                  <div
                    className={cn(
                      "max-w-[80%] px-3 py-2 rounded-lg text-xs leading-relaxed",
                      msg.role === "user"
                        ? "bg-terminal-green/20 text-terminal-green border border-terminal-green/30 ml-auto"
                        : "bg-[oklch(0.12_0.008_160/0.95)] text-foreground border border-glass-border"
                    )}
                  >
                    {msg.content}
                  </div>
                </motion.div>
              ))}

              {isResponding && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex items-center gap-2.5"
                >
                  <div className="w-6 h-6 rounded-md bg-terminal-green/15 border border-terminal-green/30 flex items-center justify-center shrink-0">
                    <Bot className="w-3 h-3 text-terminal-green" />
                  </div>
                  <div className="px-3 py-2 rounded-lg bg-[oklch(0.12_0.008_160/0.95)] border border-glass-border">
                    <div className="flex items-center gap-1">
                      <span className="w-1 h-1 rounded-full bg-terminal-green animate-bounce [animation-delay:0ms]" />
                      <span className="w-1 h-1 rounded-full bg-terminal-green animate-bounce [animation-delay:150ms]" />
                      <span className="w-1 h-1 rounded-full bg-terminal-green animate-bounce [animation-delay:300ms]" />
                    </div>
                  </div>
                </motion.div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="border-t border-glass-border px-4 py-3 bg-[oklch(0.06_0.004_160/0.95)]">
              <div className="flex items-center gap-2 px-3 py-2 rounded-lg border border-glass-border bg-[oklch(0.1_0.006_160/0.9)] focus-within:border-terminal-green/40 transition-colors">
                <input
                  ref={inputRef}
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") handleSend()
                  }}
                  placeholder="Ask about LNRCMD..."
                  className="flex-1 bg-transparent text-xs text-foreground placeholder:text-muted-foreground outline-none font-mono"
                />
                <button
                  onClick={toggleListening}
                  className={cn(
                    "p-1.5 rounded-md transition-colors",
                    isListening
                      ? "text-terminal-green bg-terminal-green/15"
                      : "text-muted-foreground hover:text-foreground hover:bg-secondary/40"
                  )}
                >
                  {isListening ? (
                    <MicOff className="w-3.5 h-3.5" />
                  ) : (
                    <Mic className="w-3.5 h-3.5" />
                  )}
                </button>
                <button
                  onClick={handleSend}
                  disabled={!inputValue.trim() || isResponding}
                  className="p-1.5 rounded-md text-terminal-green hover:bg-terminal-green/15 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </div>
              <p className="text-[9px] text-muted-foreground/60 text-center mt-1.5">
                ElevenLabs Conversational AI
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

// Extend Window for SpeechRecognition
declare global {
  interface Window {
    SpeechRecognition: typeof SpeechRecognition
    webkitSpeechRecognition: typeof SpeechRecognition
  }
}
