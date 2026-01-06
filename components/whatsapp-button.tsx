"use client"

import { MessageCircle } from "lucide-react"
import { useState } from "react"

export function WhatsAppButton() {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <a
      href="https://api.whatsapp.com/send?phone=970598171005"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-24 left-6 z-50 group"
      aria-label="Contact via WhatsApp"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div
        className={`absolute bottom-full left-0 mb-3 bg-card text-foreground text-sm px-4 py-2 rounded-lg shadow-lg whitespace-nowrap transition-all duration-300 ${
          isHovered ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2 pointer-events-none"
        }`}
      >
        Chat with us on WhatsApp
        <div className="absolute top-full left-4 -mt-1 border-8 border-transparent border-t-card" />
      </div>

      <div className="relative">
        <div className="absolute inset-0 rounded-full bg-green-500 animate-ping opacity-20" />
        <div
          className="absolute inset-0 rounded-full bg-green-500 animate-pulse opacity-30"
          style={{ animationDelay: "0.5s" }}
        />
        <div className="relative w-14 h-14 bg-green-500 text-white rounded-full flex items-center justify-center shadow-lg shadow-green-500/30 hover:bg-green-600 hover:scale-110 hover:shadow-xl hover:shadow-green-500/40 transition-all duration-300">
          <MessageCircle size={26} className="group-hover:scale-110 transition-transform" />
        </div>
      </div>
    </a>
  )
}
