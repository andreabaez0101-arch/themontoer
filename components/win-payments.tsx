"use client"

import {
  DollarSign,
  Wallet,
  Bitcoin,
  ShoppingCart,
  CheckCircle2,
  ArrowRight,
} from "lucide-react"

const methods = [
  {
    name: "CashApp",
    icon: DollarSign,
    status: "Active",
    color: "text-success",
    bg: "bg-success/10",
    border: "border-success/20",
  },
  {
    name: "Zelle",
    icon: Wallet,
    status: "Active",
    color: "text-primary",
    bg: "bg-primary/10",
    border: "border-primary/20",
  },
  {
    name: "Crypto",
    icon: Bitcoin,
    status: "Active",
    color: "text-warning",
    bg: "bg-warning/10",
    border: "border-warning/20",
  },
  {
    name: "Tebex",
    icon: ShoppingCart,
    status: "Active",
    color: "text-accent",
    bg: "bg-accent/10",
    border: "border-accent/20",
  },
]

export function WinPayments() {
  return (
    <div className="p-6 h-full overflow-y-auto">
      {/* Header info */}
      <div className="rounded-xl bg-secondary border border-border p-4 mb-5 flex items-center gap-3 animate-fade-up">
        <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
          <Wallet className="w-5 h-5 text-primary" />
        </div>
        <div>
          <h3 className="text-sm font-semibold text-foreground">Payment Methods</h3>
          <p className="text-xs text-text-dim mt-0.5">
            All transactions processed securely through verified channels
          </p>
        </div>
      </div>

      {/* Methods grid */}
      <div className="grid grid-cols-2 gap-3 mb-5">
        {methods.map((m, i) => (
          <div
            key={i}
            className={`rounded-xl bg-secondary border ${m.border} p-4 flex items-center gap-4 animate-fade-up cursor-default transition-all hover:scale-[1.02] hover:shadow-lg`}
            style={{ animationDelay: `${i * 100 + 100}ms` }}
          >
            <div className={`w-11 h-11 rounded-xl ${m.bg} flex items-center justify-center shrink-0`}>
              <m.icon className={`w-5 h-5 ${m.color}`} />
            </div>
            <div className="flex-1 min-w-0">
              <span className="text-sm font-semibold text-foreground block">{m.name}</span>
              <span className="flex items-center gap-1 mt-0.5">
                <CheckCircle2 className="w-3 h-3 text-success" />
                <span className="text-[11px] text-success">{m.status}</span>
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* How to purchase */}
      <div className="rounded-xl bg-secondary border border-border p-5 animate-fade-up" style={{ animationDelay: "500ms" }}>
        <h4 className="text-xs font-semibold text-foreground uppercase tracking-wide mb-3 flex items-center gap-2">
          <ArrowRight className="w-3.5 h-3.5 text-primary" />
          How to Purchase
        </h4>
        <div className="flex flex-col gap-2.5">
          {[
            "Open Discord and find user: strangepeoples",
            "Send a DM describing what you need",
            "Agree on pricing and choose a payment method",
            "Receive your script after payment confirmation",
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
    </div>
  )
}
