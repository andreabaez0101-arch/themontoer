"use client"

import { useState, useEffect } from "react"
import {
  MessageSquare,
  Send,
  Clock,
  Globe,
  Shield,
  Zap,
} from "lucide-react"

const chatMessages = [
  { from: "system", text: "Welcome to DOPA // SCRIPTS support channel." },
  { from: "system", text: "To purchase scripts, contact via Discord." },
  { from: "dopa", text: "Hey! Thanks for stopping by." },
  { from: "dopa", text: "DM me on Discord for any purchases or questions." },
  { from: "dopa", text: "Discord: strangepeoples" },
  { from: "dopa", text: "I usually respond within a few hours." },
]

export function WinContact() {
  const [visibleMessages, setVisibleMessages] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setVisibleMessages((prev) => {
        if (prev >= chatMessages.length) {
          clearInterval(interval)
          return prev
        }
        return prev + 1
      })
    }, 600)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="flex flex-col h-full">
      {/* Chat header */}
      <div className="px-5 py-3 border-b border-border flex items-center gap-3 bg-secondary/50">
        <div className="relative">
          <div className="w-9 h-9 rounded-full bg-primary/15 flex items-center justify-center">
            <Shield className="w-4 h-4 text-primary" />
          </div>
          <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-success border-2 border-background" />
        </div>
        <div>
          <span className="text-sm font-semibold text-foreground">dopa</span>
          <span className="flex items-center gap-1 mt-0.5">
            <span className="text-[10px] text-success">Online</span>
            <span className="text-[10px] text-text-dim mx-1">-</span>
            <span className="text-[10px] text-text-dim">strangepeoples</span>
          </span>
        </div>
        <div className="ml-auto flex items-center gap-1.5">
          <Clock className="w-3.5 h-3.5 text-text-dim" />
          <span className="text-[10px] text-text-dim">Avg reply: 2-4h</span>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-5 flex flex-col gap-3">
        {chatMessages.slice(0, visibleMessages).map((msg, i) => (
          <div
            key={i}
            className={`flex ${msg.from === "system" ? "justify-center" : "justify-start"} animate-fade-up`}
            style={{ animationDelay: `${i * 50}ms` }}
          >
            {msg.from === "system" ? (
              <span className="text-[10px] text-text-dim bg-muted px-3 py-1 rounded-full">
                {msg.text}
              </span>
            ) : (
              <div className="flex items-end gap-2 max-w-[85%]">
                <div className="w-6 h-6 rounded-full bg-primary/15 flex items-center justify-center shrink-0">
                  <Zap className="w-3 h-3 text-primary" />
                </div>
                <div className="bg-secondary border border-border rounded-xl rounded-bl-sm px-3.5 py-2.5">
                  <p className="text-xs text-foreground leading-relaxed">{msg.text}</p>
                </div>
              </div>
            )}
          </div>
        ))}
        {visibleMessages < chatMessages.length && (
          <div className="flex items-center gap-2 pl-8">
            <div className="flex gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-text-dim animate-bounce" style={{ animationDelay: "0ms" }} />
              <span className="w-1.5 h-1.5 rounded-full bg-text-dim animate-bounce" style={{ animationDelay: "150ms" }} />
              <span className="w-1.5 h-1.5 rounded-full bg-text-dim animate-bounce" style={{ animationDelay: "300ms" }} />
            </div>
            <span className="text-[10px] text-text-dim">dopa is typing...</span>
          </div>
        )}
      </div>

      {/* Input (decorative) */}
      <div className="px-5 py-3 border-t border-border flex items-center gap-3">
        <div className="flex-1 rounded-lg bg-muted border border-border px-3 py-2.5 flex items-center gap-2">
          <Globe className="w-4 h-4 text-text-dim" />
          <span className="text-xs text-text-dim">Use Discord to send messages...</span>
        </div>
        <button className="w-9 h-9 rounded-lg bg-primary/15 flex items-center justify-center" aria-label="Send">
          <Send className="w-4 h-4 text-primary" />
        </button>
      </div>

      {/* Discord banner */}
      <div className="mx-5 mb-4 mt-1 rounded-xl bg-primary/8 border border-primary/15 p-3 flex items-center gap-3 animate-fade-up" style={{ animationDelay: "600ms" }}>
        <MessageSquare className="w-5 h-5 text-primary shrink-0" />
        <div>
          <span className="text-xs font-semibold text-primary">DM on Discord for purchases</span>
          <span className="text-[10px] text-text-dim block mt-0.5">
            Add strangepeoples and send a message
          </span>
        </div>
      </div>
    </div>
  )
}
