import { Terminal } from "lucide-react"

export function Footer() {
  return (
    <footer className="border-t border-glass-border py-12 px-6">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-2.5">
          <div className="w-6 h-6 rounded bg-terminal-green/20 flex items-center justify-center border border-terminal-green/40">
            <Terminal className="w-3.5 h-3.5 text-terminal-green" />
          </div>
          <span className="text-xs text-muted-foreground font-mono">
            LNRCMD v2.0.1 — Linear, reimagined.
          </span>
        </div>
        <div className="flex items-center gap-6 text-[10px] text-muted-foreground">
          <span className="hover:text-terminal-green transition-colors cursor-pointer">Built with v0</span>
          <span className="text-glass-border">|</span>
          <span className="hover:text-terminal-green transition-colors cursor-pointer">#ElevenHacks</span>
          <span className="text-glass-border">|</span>
          <span className="hover:text-terminal-green transition-colors cursor-pointer">@v0 @elevenlabsio</span>
        </div>
      </div>
    </footer>
  )
}
