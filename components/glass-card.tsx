import { cn } from "@/lib/utils"

interface GlassCardProps {
  children: React.ReactNode
  className?: string
  hover?: boolean
}

export function GlassCard({ children, className, hover = false }: GlassCardProps) {
  return (
    <div
      className={cn(
        "glass-panel rounded-lg p-4 relative overflow-hidden",
        hover && "transition-all duration-300 hover:border-terminal-green/40 hover:shadow-[0_0_20px_var(--terminal-green-glow)]",
        className
      )}
    >
      {/* Top highlight line */}
      <div className="absolute inset-x-0 top-0 h-px bg-glass-highlight" />
      {children}
    </div>
  )
}
