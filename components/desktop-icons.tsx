"use client"

import {
  Shield,
  User,
  CreditCard,
  MessageSquare,
  Percent,
} from "lucide-react"

const icons = [
  { id: "record", icon: Shield, label: "Criminal\nRecord", color: "text-accent" },
  { id: "bio", icon: User, label: "Subject\nBio", color: "text-primary" },
  { id: "payments", icon: CreditCard, label: "Payment\nMethods", color: "text-success" },
  { id: "contact", icon: MessageSquare, label: "Contact\nDiscord", color: "text-chart-5" },
  { id: "deals", icon: Percent, label: "Active\nDeals", color: "text-warning" },
]

interface DesktopIconsProps {
  onOpen: (id: string) => void
}

export function DesktopIcons({ onOpen }: DesktopIconsProps) {
  return (
    <div className="absolute top-6 left-6 flex flex-col gap-2 z-10">
      {icons.map((item, i) => {
        const Icon = item.icon
        return (
          <div
            key={item.id}
            className="desktop-icon animate-fade-up"
            style={{ animationDelay: `${600 + i * 80}ms` }}
            onDoubleClick={() => onOpen(item.id)}
          >
            <div className="w-12 h-12 rounded-xl glass flex items-center justify-center">
              <Icon className={`w-6 h-6 ${item.color}`} />
            </div>
            <span className="text-[10px] text-center text-foreground/80 leading-tight whitespace-pre-line font-medium drop-shadow-lg">
              {item.label}
            </span>
          </div>
        )
      })}
    </div>
  )
}
