"use client"

import { useState, useEffect } from "react"
import {
  Shield,
  User,
  CreditCard,
  MessageSquare,
  Percent,
  Wifi,
  Battery,
  Volume2,
} from "lucide-react"

interface TaskbarProps {
  openWindows: string[]
  focusedWindow: string | null
  onClickApp: (id: string) => void
}

const apps = [
  { id: "record", icon: Shield, label: "Criminal Record" },
  { id: "bio", icon: User, label: "Subject Bio" },
  { id: "payments", icon: CreditCard, label: "Payments" },
  { id: "contact", icon: MessageSquare, label: "Contact" },
  { id: "deals", icon: Percent, label: "Deals" },
]

export function Taskbar({ openWindows, focusedWindow, onClickApp }: TaskbarProps) {
  const [time, setTime] = useState("")
  const [date, setDate] = useState("")

  useEffect(() => {
    const update = () => {
      const now = new Date()
      setTime(
        now.toLocaleTimeString("en-US", {
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        })
      )
      setDate(
        now.toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
          year: "numeric",
        })
      )
    }
    update()
    const interval = setInterval(update, 1000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="taskbar fixed bottom-0 left-0 right-0 h-[58px] z-[9000] flex items-center px-4">
      {/* Left: Logo */}
      <div className="flex items-center gap-2 mr-6 pl-2">
        <div className="w-8 h-8 rounded-lg bg-primary/15 flex items-center justify-center">
          <Shield className="w-4 h-4 text-primary" />
        </div>
      </div>

      {/* Center: Apps */}
      <div className="flex-1 flex items-center justify-center gap-1">
        {apps.map((app) => {
          const isOpen = openWindows.includes(app.id)
          const isFocused = focusedWindow === app.id
          const Icon = app.icon
          return (
            <button
              key={app.id}
              onClick={() => onClickApp(app.id)}
              className={`taskbar-item ${isOpen && isFocused ? "active" : ""}`}
              title={app.label}
              aria-label={app.label}
            >
              <Icon className="w-5 h-5" />
              {isOpen && !isFocused && (
                <span className="absolute bottom-2 left-1/2 -translate-x-1/2 w-[5px] h-[5px] rounded-full bg-text-secondary" />
              )}
            </button>
          )
        })}
      </div>

      {/* Right: System tray */}
      <div className="flex items-center gap-3 pr-2 text-text-dim">
        <Wifi className="w-[15px] h-[15px]" />
        <Volume2 className="w-[15px] h-[15px]" />
        <Battery className="w-[15px] h-[15px]" />
        <div className="h-5 w-px bg-border ml-1 mr-1" />
        <div className="text-right">
          <div className="text-[11px] text-text-secondary font-medium leading-tight">{time}</div>
          <div className="text-[10px] text-text-dim leading-tight">{date}</div>
        </div>
      </div>
    </div>
  )
}
