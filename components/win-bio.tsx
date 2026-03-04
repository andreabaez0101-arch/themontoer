"use client"

import { useState, useEffect, useRef } from "react"
import { Code2, Palette, Gamepad2, Terminal } from "lucide-react"

const fullBio =
  "FiveM developer & script maker with a passion for creating clean, high-quality resources. Specializing in custom scripts, UI systems, and beautiful frontend designs that stand out. Every line of code is crafted with precision and attention to detail."

const skills = [
  { name: "FiveM Development", level: 95, color: "bg-primary" },
  { name: "Script Making (Lua/JS)", level: 92, color: "bg-chart-5" },
  { name: "Frontend Design", level: 88, color: "bg-accent" },
  { name: "UI/UX Systems", level: 85, color: "bg-success" },
]

export function WinBio() {
  const [typedText, setTypedText] = useState("")
  const [showSkills, setShowSkills] = useState(false)
  const typingDone = useRef(false)

  useEffect(() => {
    let i = 0
    const interval = setInterval(() => {
      if (i <= fullBio.length) {
        setTypedText(fullBio.slice(0, i))
        i++
      } else {
        clearInterval(interval)
        typingDone.current = true
        setShowSkills(true)
      }
    }, 18)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="p-6 h-full overflow-y-auto">
      {/* Title cards */}
      <div className="grid grid-cols-4 gap-3 mb-6">
        {[
          { icon: Gamepad2, label: "FiveM Dev", desc: "Custom Resources" },
          { icon: Code2, label: "Script Maker", desc: "Lua & JavaScript" },
          { icon: Palette, label: "Frontend", desc: "Beautiful Designs" },
          { icon: Terminal, label: "Full Stack", desc: "End to End" },
        ].map((item, i) => (
          <div
            key={i}
            className="rounded-xl bg-secondary border border-border p-4 flex flex-col items-center text-center gap-2 animate-fade-up"
            style={{ animationDelay: `${i * 100}ms` }}
          >
            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
              <item.icon className="w-5 h-5 text-primary" />
            </div>
            <span className="text-xs font-semibold text-foreground">{item.label}</span>
            <span className="text-[10px] text-text-dim">{item.desc}</span>
          </div>
        ))}
      </div>

      {/* Bio text with typing effect */}
      <div className="rounded-xl bg-secondary border border-border p-5 mb-6">
        <div className="flex items-center gap-2 mb-3">
          <div className="w-2 h-2 rounded-full bg-success" />
          <span className="text-[10px] text-text-dim tracking-[0.12em] uppercase font-medium">
            Intelligence Report
          </span>
        </div>
        <p className="text-sm text-text-secondary leading-relaxed font-mono">
          {typedText}
          {!typingDone.current && (
            <span className="inline-block w-2 h-4 bg-primary ml-0.5 animate-blink" />
          )}
        </p>
      </div>

      {/* Skills */}
      {showSkills && (
        <div className="rounded-xl bg-secondary border border-border p-5">
          <div className="flex items-center gap-2 mb-4">
            <Code2 className="w-4 h-4 text-primary" />
            <span className="text-xs font-semibold text-foreground">Skill Assessment</span>
          </div>
          <div className="flex flex-col gap-4">
            {skills.map((skill, i) => (
              <div key={i} className="animate-fade-up" style={{ animationDelay: `${i * 120}ms` }}>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-xs text-text-secondary">{skill.name}</span>
                  <span className="text-xs font-mono text-text-dim">{skill.level}%</span>
                </div>
                <div className="h-2 rounded-full bg-muted overflow-hidden">
                  <div
                    className={`h-full rounded-full ${skill.color}`}
                    style={{
                      width: `${skill.level}%`,
                      animation: `bar-fill 1s cubic-bezier(0.16,1,0.3,1) ${i * 150}ms forwards`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
