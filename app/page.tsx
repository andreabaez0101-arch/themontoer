"use client"

import { useState, useCallback, useEffect } from "react"
import Image from "next/image"
import {
  Shield,
  User,
  CreditCard,
  MessageSquare,
  Percent,
} from "lucide-react"
import { BootSplash } from "@/components/boot-splash"
import { DesktopIcons } from "@/components/desktop-icons"
import { OsWindow } from "@/components/os-window"
import { Taskbar } from "@/components/taskbar"
import { WinRecord } from "@/components/win-record"
import { WinBio } from "@/components/win-bio"
import { WinPayments } from "@/components/win-payments"
import { WinContact } from "@/components/win-contact"
import { WinDeals } from "@/components/win-deals"

interface WindowConfig {
  id: string
  title: string
  icon: React.ReactNode
  defaultPos: { x: number; y: number }
  defaultSize: { w: number; h: number }
  content: React.ReactNode
}

const windowConfigs: WindowConfig[] = [
  {
    id: "record",
    title: "Criminal Record - DOPA",
    icon: <Shield className="w-4 h-4" />,
    defaultPos: { x: 180, y: 50 },
    defaultSize: { w: 780, h: 560 },
    content: <WinRecord />,
  },
  {
    id: "bio",
    title: "Subject Intelligence Report",
    icon: <User className="w-4 h-4" />,
    defaultPos: { x: 240, y: 80 },
    defaultSize: { w: 660, h: 530 },
    content: <WinBio />,
  },
  {
    id: "payments",
    title: "Payment Channels",
    icon: <CreditCard className="w-4 h-4" />,
    defaultPos: { x: 300, y: 60 },
    defaultSize: { w: 560, h: 530 },
    content: <WinPayments />,
  },
  {
    id: "contact",
    title: "Secure Communication",
    icon: <MessageSquare className="w-4 h-4" />,
    defaultPos: { x: 350, y: 70 },
    defaultSize: { w: 500, h: 550 },
    content: <WinContact />,
  },
  {
    id: "deals",
    title: "Active Deals & Offers",
    icon: <Percent className="w-4 h-4" />,
    defaultPos: { x: 280, y: 55 },
    defaultSize: { w: 540, h: 540 },
    content: <WinDeals />,
  },
]

export default function DesktopPage() {
  const [booting, setBooting] = useState(true)
  const [openWindows, setOpenWindows] = useState<string[]>([])
  const [minimizedWindows, setMinimizedWindows] = useState<string[]>([])
  const [focusedWindow, setFocusedWindow] = useState<string | null>(null)
  const [windowOrder, setWindowOrder] = useState<string[]>([])

  // Auto-open criminal record after boot
  useEffect(() => {
    if (!booting) {
      const timer = setTimeout(() => {
        openWindow("record")
      }, 400)
      return () => clearTimeout(timer)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [booting])

  const openWindow = useCallback((id: string) => {
    setOpenWindows((prev) => (prev.includes(id) ? prev : [...prev, id]))
    setMinimizedWindows((prev) => prev.filter((w) => w !== id))
    setFocusedWindow(id)
    setWindowOrder((prev) => [...prev.filter((w) => w !== id), id])
  }, [])

  const closeWindow = useCallback(
    (id: string) => {
      setOpenWindows((prev) => prev.filter((w) => w !== id))
      setMinimizedWindows((prev) => prev.filter((w) => w !== id))
      setWindowOrder((prev) => {
        const next = prev.filter((w) => w !== id)
        if (focusedWindow === id) {
          setFocusedWindow(next[next.length - 1] || null)
        }
        return next
      })
    },
    [focusedWindow]
  )

  const minimizeWindow = useCallback(
    (id: string) => {
      setMinimizedWindows((prev) => [...prev, id])
      if (focusedWindow === id) {
        const remaining = windowOrder.filter(
          (w) => w !== id && !minimizedWindows.includes(w)
        )
        setFocusedWindow(remaining[remaining.length - 1] || null)
      }
    },
    [focusedWindow, windowOrder, minimizedWindows]
  )

  const focusWindow = useCallback((id: string) => {
    setFocusedWindow(id)
    setWindowOrder((prev) => [...prev.filter((w) => w !== id), id])
  }, [])

  const handleTaskbarClick = useCallback(
    (id: string) => {
      if (!openWindows.includes(id)) {
        openWindow(id)
      } else if (minimizedWindows.includes(id)) {
        setMinimizedWindows((prev) => prev.filter((w) => w !== id))
        focusWindow(id)
      } else if (focusedWindow === id) {
        minimizeWindow(id)
      } else {
        focusWindow(id)
      }
    },
    [openWindows, minimizedWindows, focusedWindow, openWindow, focusWindow, minimizeWindow]
  )

  // Disable copy/paste/select keyboard shortcuts
  useEffect(() => {
    const preventKeys = (e: KeyboardEvent) => {
      if (
        (e.ctrlKey && (e.key === "c" || e.key === "u" || e.key === "a" || e.key === "s")) ||
        (e.ctrlKey && e.shiftKey && (e.key === "i" || e.key === "j" || e.key === "I" || e.key === "J"))
      ) {
        e.preventDefault()
      }
    }
    const prevent = (e: Event) => e.preventDefault()
    document.addEventListener("keydown", preventKeys)
    document.addEventListener("copy", prevent)
    document.addEventListener("contextmenu", prevent)
    document.addEventListener("selectstart", prevent)
    document.addEventListener("dragstart", prevent)
    return () => {
      document.removeEventListener("keydown", preventKeys)
      document.removeEventListener("copy", prevent)
      document.removeEventListener("contextmenu", prevent)
      document.removeEventListener("selectstart", prevent)
      document.removeEventListener("dragstart", prevent)
    }
  }, [])

  if (booting) {
    return <BootSplash onComplete={() => setBooting(false)} />
  }

  return (
    <main className="h-screen h-dvh w-screen relative overflow-hidden no-copy">
      {/* Wallpaper */}
      <div className="absolute inset-0">
        <Image
          src="/images/wallpaper.jpg"
          alt=""
          fill
          className="object-cover"
          priority
          quality={90}
        />
        <div className="absolute inset-0 bg-background/25" />
      </div>

      {/* Desktop Icons */}
      <DesktopIcons onOpen={openWindow} />

      {/* Windows */}
      {openWindows.map((id) => {
        const config = windowConfigs.find((w) => w.id === id)
        if (!config) return null
        return (
          <OsWindow
            key={id}
            id={id}
            title={config.title}
            icon={config.icon}
            defaultPos={config.defaultPos}
            defaultSize={config.defaultSize}
            focused={focusedWindow === id}
            minimized={minimizedWindows.includes(id)}
            onFocus={() => focusWindow(id)}
            onClose={() => closeWindow(id)}
            onMinimize={() => minimizeWindow(id)}
            zIndex={100 + windowOrder.indexOf(id)}
          >
            {config.content}
          </OsWindow>
        )
      })}

      {/* Taskbar */}
      <Taskbar
        openWindows={openWindows}
        focusedWindow={focusedWindow}
        onClickApp={handleTaskbarClick}
      />
    </main>
  )
}
