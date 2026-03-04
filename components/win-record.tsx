"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import {
  AlertTriangle,
  Hash,
  MapPin,
  Calendar,
  Eye,
  Fingerprint,
  FileWarning,
} from "lucide-react"

export function WinRecord() {
  const [showStamp, setShowStamp] = useState(false)
  const [showContent, setShowContent] = useState(false)

  useEffect(() => {
    const t1 = setTimeout(() => setShowContent(true), 300)
    const t2 = setTimeout(() => setShowStamp(true), 1200)
    return () => {
      clearTimeout(t1)
      clearTimeout(t2)
    }
  }, [])

  return (
    <div className="p-6 h-full overflow-y-auto">
      {/* Header bar */}
      <div
        className={`flex items-center gap-3 mb-6 transition-all duration-500 ${
          showContent ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3"
        }`}
      >
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-accent/10 border border-accent/20">
          <AlertTriangle className="w-3.5 h-3.5 text-accent" />
          <span className="text-[11px] text-accent font-semibold tracking-wide uppercase">
            Classified Record
          </span>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-secondary border border-border">
          <Hash className="w-3.5 h-3.5 text-text-dim" />
          <span className="text-[11px] text-text-secondary font-mono">
            CASE-DPA-2025-0419
          </span>
        </div>
        <div className="ml-auto flex items-center gap-2 px-3 py-1.5 rounded-lg bg-primary/8 border border-primary/15">
          <Eye className="w-3.5 h-3.5 text-primary" />
          <span className="text-[11px] text-primary font-medium">LEVEL 5 ACCESS</span>
        </div>
      </div>

      {/* Main record card */}
      <div
        className={`relative rounded-xl bg-secondary border border-border p-6 transition-all duration-700 delay-100 ${
          showContent ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
        }`}
      >
        {/* CLASSIFIED stamp */}
        {showStamp && (
          <div className="absolute top-8 right-8 z-20 animate-stamp pointer-events-none">
            <div className="border-[3px] border-accent/70 rounded-md px-5 py-2">
              <span className="text-accent/80 text-2xl font-black tracking-[0.2em] uppercase">
                Classified
              </span>
            </div>
          </div>
        )}

        <div className="flex gap-6">
          {/* Mugshot */}
          <div className="shrink-0">
            <div className="w-[160px] h-[200px] rounded-lg overflow-hidden border border-border relative bg-background">
              <Image
                src="/images/mugshot.jpg"
                alt="Subject identification"
                fill
                className="object-cover"
                style={{
                  filter: "brightness(0.85) contrast(1.1) saturate(0.5)",
                }}
              />
              {/* Corner brackets */}
              <div className="absolute inset-0 pointer-events-none p-2">
                <div className="absolute top-2 left-2 w-5 h-5 border-t-2 border-l-2 border-primary/40 rounded-tl-sm" />
                <div className="absolute top-2 right-2 w-5 h-5 border-t-2 border-r-2 border-primary/40 rounded-tr-sm" />
                <div className="absolute bottom-2 left-2 w-5 h-5 border-b-2 border-l-2 border-primary/40 rounded-bl-sm" />
                <div className="absolute bottom-2 right-2 w-5 h-5 border-b-2 border-r-2 border-primary/40 rounded-br-sm" />
              </div>
              <div className="absolute bottom-0 left-0 right-0 bg-background/85 px-3 py-1.5 backdrop-blur-sm">
                <p className="text-[9px] text-text-dim tracking-[0.15em] text-center uppercase font-mono">
                  ID: DPA-0419
                </p>
              </div>
            </div>
          </div>

          {/* Info */}
          <div className="flex-1 min-w-0">
            {/* Name */}
            <h1 className="text-4xl font-black text-text-bright tracking-tight leading-none mb-1">
              DOPA
            </h1>
            <p className="text-sm text-primary font-semibold tracking-wide mb-4">
              SCRIPTS
            </p>

            {/* Divider */}
            <div className="h-px bg-border mb-4" />

            {/* Data grid */}
            <div className="grid grid-cols-3 gap-x-6 gap-y-3">
              <div>
                <span className="record-label flex items-center gap-1.5">
                  <Calendar className="w-3 h-3" /> Full Name
                </span>
                <p className="record-value mt-0.5">Dopa</p>
              </div>
              <div>
                <span className="record-label flex items-center gap-1.5">
                  <Hash className="w-3 h-3" /> Age
                </span>
                <p className="record-value mt-0.5">19</p>
              </div>
              <div>
                <span className="record-label flex items-center gap-1.5">
                  <MapPin className="w-3 h-3" /> Status
                </span>
                <p className="record-value mt-0.5">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-success animate-pulse-ring" />
                    Active
                  </span>
                </p>
              </div>
              <div>
                <span className="record-label flex items-center gap-1.5">
                  <Fingerprint className="w-3 h-3" /> Discord
                </span>
                <p className="record-value mt-0.5 text-primary">strangepeoples</p>
              </div>
              <div>
                <span className="record-label flex items-center gap-1.5">
                  <Eye className="w-3 h-3" /> Specialization
                </span>
                <p className="record-value mt-0.5">FiveM Dev</p>
              </div>
              <div>
                <span className="record-label flex items-center gap-1.5">
                  <FileWarning className="w-3 h-3" /> Threat Level
                </span>
                <p className="mt-0.5">
                  <span className="badge-status bg-accent/15 text-accent border border-accent/20">
                    HIGH
                  </span>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Charges section */}
        <div className="mt-6 pt-5 border-t border-border">
          <div className="flex items-center gap-2 mb-3">
            <FileWarning className="w-4 h-4 text-warning" />
            <span className="text-xs font-semibold text-warning tracking-wide uppercase">
              Known Activities
            </span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            {[
              "Creating illegal levels of clean code",
              "Distribution of premium FiveM scripts",
              "Crafting dangerously beautiful frontends",
              "Unauthorized mastery of Lua & JS",
            ].map((charge, i) => (
              <div
                key={i}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg bg-muted/50 border border-border transition-all duration-500 ${
                  showContent ? "opacity-100" : "opacity-0"
                }`}
                style={{ transitionDelay: `${800 + i * 150}ms` }}
              >
                <span className="text-[10px] text-text-dim font-mono w-5 shrink-0">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="text-xs text-text-secondary">{charge}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
