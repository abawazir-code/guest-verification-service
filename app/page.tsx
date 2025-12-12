"use client"

import { useState } from "react"
import { GuestApp } from "@/components/guest-app"
import { HostApp } from "@/components/host-app"
import { Smartphone, Users, Home } from "lucide-react"

export default function Page() {
  const [activeApp, setActiveApp] = useState<"guest" | "host">("guest")

  return (
    <div className="min-h-screen bg-muted/30 flex flex-col items-center justify-center p-4">
      {/* App Switcher */}
      <div className="mb-6 flex gap-2">
        <button
          onClick={() => setActiveApp("guest")}
          className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all ${
            activeApp === "guest"
              ? "bg-primary text-primary-foreground"
              : "bg-white text-muted-foreground hover:bg-muted"
          }`}
        >
          <Users className="w-4 h-4" />
          Guest App
        </button>
        <button
          onClick={() => setActiveApp("host")}
          className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all ${
            activeApp === "host"
              ? "bg-primary text-primary-foreground"
              : "bg-white text-muted-foreground hover:bg-muted"
          }`}
        >
          <Home className="w-4 h-4" />
          Host App
        </button>
      </div>

      {/* Mobile Phone Frame */}
      <div className="relative">
        <div className="w-[375px] h-[812px] bg-black rounded-[50px] p-3 shadow-2xl">
          {/* Phone Notch */}
          <div className="absolute top-3 left-1/2 -translate-x-1/2 w-32 h-7 bg-black rounded-b-2xl z-20" />

          {/* Screen */}
          <div className="w-full h-full bg-white rounded-[38px] overflow-hidden relative">
            {/* Status Bar */}
            <div className="h-12 bg-white flex items-end justify-between px-8 pb-1 text-xs font-medium">
              <span>9:41</span>
              <div className="flex items-center gap-1">
                <div className="w-4 h-2 border border-foreground rounded-sm relative">
                  <div className="absolute inset-0.5 bg-foreground rounded-xs" style={{ width: "60%" }} />
                </div>
              </div>
            </div>

            {/* App Content */}
            <div className="h-[calc(100%-48px)] overflow-hidden">
              {activeApp === "guest" ? <GuestApp /> : <HostApp />}
            </div>
          </div>
        </div>

        {/* Phone Reflection */}
        <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-white/10 rounded-[50px] pointer-events-none" />
      </div>

      <p className="mt-6 text-sm text-muted-foreground flex items-center gap-2">
        <Smartphone className="w-4 h-4" />
        Switch between Guest and Host apps above
      </p>
    </div>
  )
}
