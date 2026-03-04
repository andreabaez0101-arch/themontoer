"use client"

import { useState, useEffect } from "react"
import {
  Percent,
  Youtube,
  Tag,
  Clock,
  ArrowRight,
  Sparkles,
  Gift,
} from "lucide-react"

export function WinDeals() {
  const [countdown, setCountdown] = useState({ h: 23, m: 59, s: 59 })

  useEffect(() => {
    const interval = setInterval(() => {
      setCountdown((prev) => {
        let { h, m, s } = prev
        s--
        if (s < 0) { s = 59; m-- }
        if (m < 0) { m = 59; h-- }
        if (h < 0) { h = 23; m = 59; s = 59 }
        return { h, m, s }
      })
    }, 1000)
    return () => clearInterval(interval)
  }, [])

  const pad = (n: number) => String(n).padStart(2, "0")

  return (
    <div className="p-6 h-full overflow-y-auto">
      {/* Big deal banner */}
      <div className="relative rounded-xl overflow-hidden mb-5 animate-fade-up">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-accent/10" />
        <div className="relative border border-primary/20 rounded-xl p-6">
          <div className="flex items-start gap-4">
            <div className="w-16 h-16 rounded-2xl bg-primary/15 flex items-center justify-center shrink-0">
              <Percent className="w-8 h-8 text-primary" />
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <Youtube className="w-4 h-4 text-accent" />
                <span className="text-[10px] text-accent font-semibold uppercase tracking-wider">
                  YouTube Exclusive
                </span>
              </div>
              <h3 className="text-2xl font-bold text-text-bright mb-1">20% OFF</h3>
              <p className="text-xs text-text-secondary">
                All purchases from visitors coming through YouTube get an automatic 20% discount on every order.
              </p>
            </div>
          </div>

          {/* Timer */}
          <div className="flex items-center gap-3 mt-5 pt-4 border-t border-border/50">
            <Clock className="w-4 h-4 text-text-dim" />
            <span className="text-[10px] text-text-dim uppercase tracking-wider">Resets daily in</span>
            <div className="flex gap-2 ml-auto">
              {[
                { label: "HRS", val: pad(countdown.h) },
                { label: "MIN", val: pad(countdown.m) },
                { label: "SEC", val: pad(countdown.s) },
              ].map((t, i) => (
                <div
                  key={i}
                  className="w-12 h-12 rounded-lg bg-background/60 border border-border flex flex-col items-center justify-center"
                >
                  <span className="text-base font-bold text-text-bright font-mono leading-none">
                    {t.val}
                  </span>
                  <span className="text-[7px] text-text-dim tracking-wider mt-0.5">{t.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* How to redeem */}
      <div className="rounded-xl bg-secondary border border-border p-5 mb-5 animate-fade-up" style={{ animationDelay: "150ms" }}>
        <h4 className="text-xs font-semibold text-foreground uppercase tracking-wide mb-3 flex items-center gap-2">
          <Gift className="w-3.5 h-3.5 text-primary" />
          How to Redeem
        </h4>
        <div className="flex flex-col gap-3">
          {[
            "Mention you came from YouTube in your Discord DM",
            "Send the video link or channel name as proof",
            "Discount is applied to your total order",
          ].map((step, i) => (
            <div key={i} className="flex items-start gap-3">
              <span className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                <span className="text-[11px] text-primary font-semibold">{i + 1}</span>
              </span>
              <span className="text-xs text-text-secondary leading-relaxed">{step}</span>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div
        className="rounded-xl bg-primary/8 border border-primary/15 p-4 flex items-center gap-3 animate-fade-up"
        style={{ animationDelay: "300ms" }}
      >
        <Sparkles className="w-5 h-5 text-primary shrink-0" />
        <div className="flex-1">
          <span className="text-xs font-semibold text-primary">Ready to save?</span>
          <span className="text-[10px] text-text-dim block mt-0.5">
            DM strangepeoples on Discord to get started
          </span>
        </div>
        <ArrowRight className="w-4 h-4 text-primary" />
      </div>
    </div>
  )
}
