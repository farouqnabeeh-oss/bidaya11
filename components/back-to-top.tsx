"use client"

import { useEffect, useState } from "react"
import { ArrowUp } from "lucide-react"

export function BackToTop() {
  const [isVisible, setIsVisible] = useState(false)
  const [scrollProgress, setScrollProgress] = useState(0)

  useEffect(() => {
    const toggleVisibility = () => {
      const scrolled = window.scrollY
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight
      const progress = (scrolled / maxScroll) * 100

      setScrollProgress(progress)
      setIsVisible(scrolled > 300)
    }

    window.addEventListener("scroll", toggleVisibility)
    return () => window.removeEventListener("scroll", toggleVisibility)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    })
  }

  return (
    <button
      onClick={scrollToTop}
      className={`fixed bottom-6 left-6 w-14 h-14 rounded-full flex items-center justify-center shadow-lg shadow-primary/20 z-50 transition-all duration-500 group ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"
      }`}
      aria-label="Back to top"
    >
      <svg className="absolute inset-0 w-full h-full -rotate-90">
        <circle cx="28" cy="28" r="26" stroke="currentColor" strokeWidth="2" fill="none" className="text-muted" />
        <circle
          cx="28"
          cy="28"
          r="26"
          stroke="currentColor"
          strokeWidth="2"
          fill="none"
          className="text-primary"
          strokeDasharray={`${2 * Math.PI * 26}`}
          strokeDashoffset={`${2 * Math.PI * 26 * (1 - scrollProgress / 100)}`}
          strokeLinecap="round"
        />
      </svg>
      <div className="absolute inset-1 bg-background rounded-full" />
      <ArrowUp
        size={20}
        className="relative z-10 text-primary group-hover:text-accent group-hover:-translate-y-1 transition-all"
      />
    </button>
  )
}
