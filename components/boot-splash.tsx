"use client"

import { useState, useEffect } from "react"
import { Shield } from "lucide-react"

interface BootSplashProps {
  onComplete: () => void
}

export function BootSplash({ onComplete }: BootSplashProps) {
  const [progress, setProgress] = useState(0)
  const [statusText, setStatusText] = useState("Initializing system...")

  useEffect(() => {
    const steps = [
      { at: 15, text: "Loading kernel modules..." },
      { at: 35, text: "Mounting encrypted volumes..." },
      { at: 55, text: "Connecting to secure network..." },
      { at: 75, text: "Authenticating user credentials..." },
      { at: 90, text: "Starting desktop environment..." },
      { at: 100, text: "Welcome, Agent." },
    ]

    const interval = setInterval(() => {
      setProgress((prev) => {
        const next = prev + 1
        const step = steps.find((s) => s.at === next)
        if (step) setStatusText(step.text)
        if (next >= 100) {
          clearInterval(interval)
          setTimeout(onComplete, 600)
        }
        return Math.min(next, 100)
      })
    }, 30)

    return () => clearInterval(interval)
  }, [onComplete])

  return (
    <div className="fixed inset-0 z-[9999] bg-background flex flex-col items-center justify-center">
      {/* Logo */}
      <div className="flex flex-col items-center gap-5 mb-12">
        <div className="w-16 h-16 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center">
          <Shield className="w-8 h-8 text-primary" />
        </div>
        <div className="text-center">
          <h1 className="text-2xl font-bold text-text-bright tracking-tight">
            DOPA<span className="text-primary ml-1 font-light">//</span><span className="text-text-secondary font-light ml-1">SCRIPTS</span>
          </h1>
          <p className="text-xs text-text-dim mt-1.5 tracking-wider uppercase">
            Secure Access Terminal
          </p>
        </div>
      </div>

      {/* Progress */}
      <div className="w-72 flex flex-col gap-3">
        <div className="h-1.5 rounded-full bg-muted overflow-hidden">
          <div
            className="h-full rounded-full bg-primary transition-all duration-75"
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="flex items-center justify-between">
          <span className="text-[11px] text-text-dim font-mono">{statusText}</span>
          <span className="text-[11px] text-text-dim font-mono">{progress}%</span>
        </div>
      </div>
    </div>
  )
}
