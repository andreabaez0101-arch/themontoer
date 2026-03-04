"use client"

import { useRef, useState, useCallback, useEffect } from "react"
import { X, Minus, Square } from "lucide-react"

interface OsWindowProps {
  id: string
  title: string
  icon: React.ReactNode
  children: React.ReactNode
  defaultPos: { x: number; y: number }
  defaultSize: { w: number; h: number }
  focused: boolean
  minimized: boolean
  onFocus: () => void
  onClose: () => void
  onMinimize: () => void
  zIndex: number
}

export function OsWindow({
  title,
  icon,
  children,
  defaultPos,
  defaultSize,
  focused,
  minimized,
  onFocus,
  onClose,
  onMinimize,
  zIndex,
}: OsWindowProps) {
  const windowRef = useRef<HTMLDivElement>(null)
  const [pos, setPos] = useState(defaultPos)
  const [isDragging, setIsDragging] = useState(false)
  const dragOffset = useRef({ x: 0, y: 0 })
  const [isClosing, setIsClosing] = useState(false)
  const [isMinimizing, setIsMinimizing] = useState(false)
  const [hasOpened, setHasOpened] = useState(false)

  useEffect(() => {
    setHasOpened(true)
  }, [])

  const handleMouseDown = useCallback(
    (e: React.MouseEvent) => {
      onFocus()
      if ((e.target as HTMLElement).closest(".window-btn-area")) return
      setIsDragging(true)
      dragOffset.current = {
        x: e.clientX - pos.x,
        y: e.clientY - pos.y,
      }
    },
    [onFocus, pos]
  )

  useEffect(() => {
    if (!isDragging) return
    const handleMove = (e: MouseEvent) => {
      setPos({
        x: Math.max(0, Math.min(window.innerWidth - 200, e.clientX - dragOffset.current.x)),
        y: Math.max(0, Math.min(window.innerHeight - 100, e.clientY - dragOffset.current.y)),
      })
    }
    const handleUp = () => setIsDragging(false)
    window.addEventListener("mousemove", handleMove)
    window.addEventListener("mouseup", handleUp)
    return () => {
      window.removeEventListener("mousemove", handleMove)
      window.removeEventListener("mouseup", handleUp)
    }
  }, [isDragging])

  const handleClose = () => {
    setIsClosing(true)
    setTimeout(onClose, 200)
  }

  const handleMinimize = () => {
    setIsMinimizing(true)
    setTimeout(() => {
      onMinimize()
      setIsMinimizing(false)
    }, 250)
  }

  if (minimized && !isMinimizing) return null

  return (
    <div
      ref={windowRef}
      className={`os-window ${focused ? "focused" : ""} absolute ${
        hasOpened && !isClosing && !isMinimizing ? "animate-window-open" : ""
      } ${isClosing ? "animate-window-close" : ""} ${
        isMinimizing ? "animate-window-minimize" : ""
      }`}
      style={{
        left: pos.x,
        top: pos.y,
        width: defaultSize.w,
        height: defaultSize.h,
        zIndex,
      }}
      onMouseDown={onFocus}
    >
      {/* Glass background */}
      <div className="absolute inset-0 glass-strong rounded-xl" />

      {/* Title bar */}
      <div
        className="window-titlebar relative z-10"
        onMouseDown={handleMouseDown}
      >
        <div className="flex items-center gap-2 window-btn-area">
          <button onClick={handleClose} className="window-dot red" aria-label="Close window" />
          <button onClick={handleMinimize} className="window-dot yellow" aria-label="Minimize window" />
          <div className="window-dot green" />
        </div>
        <div className="flex items-center gap-2 ml-3 text-text-secondary">
          {icon}
          <span className="text-xs font-medium tracking-wide">{title}</span>
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 overflow-y-auto" style={{ height: `calc(100% - 46px)` }}>
        {children}
      </div>
    </div>
  )
}
