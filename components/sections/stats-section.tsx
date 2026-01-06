"use client"

import { useEffect, useRef, useState } from "react"
import { Users, Briefcase, GraduationCap, Clock } from "lucide-react"
import { useLanguage } from "@/components/language-provider"

function AnimatedCounter({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0)
  const [isVisible, setIsVisible] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isVisible) {
          setIsVisible(true)
        }
      },
      { threshold: 0.5 },
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => observer.disconnect()
  }, [isVisible])

  useEffect(() => {
    if (!isVisible) return

    const duration = 2000
    const steps = 60
    const increment = target / steps
    let current = 0

    const timer = setInterval(() => {
      current += increment
      if (current >= target) {
        setCount(target)
        clearInterval(timer)
      } else {
        setCount(Math.floor(current))
      }
    }, duration / steps)

    return () => clearInterval(timer)
  }, [isVisible, target])

  return (
    <div ref={ref} className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground">
      {count}
      {suffix}
    </div>
  )
}

export function StatsSection() {
  const { language } = useLanguage()

  const stats = [
    {
      number: 100,
      suffix: "+",
      label: language === "en" ? "Happy Clients" : "عميل سعيد",
      icon: Users,
    },
    {
      number: 50,
      suffix: "+",
      label: language === "en" ? "Projects Completed" : "مشروع مكتمل",
      icon: Briefcase,
    },
    {
      number: 20,
      suffix: "+",
      label: language === "en" ? "Training Courses" : "دورة تدريبية",
      icon: GraduationCap,
    },
    {
      number: 5,
      suffix: "+",
      label: language === "en" ? "Years Experience" : "سنوات خبرة",
      icon: Clock,
    },
  ]

  return (
    <section className="py-20 bg-primary relative overflow-hidden">
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, currentColor 1px, transparent 0)`,
          backgroundSize: "40px 40px",
        }}
      />

      <div className="absolute top-0 left-1/4 w-64 h-64 bg-secondary/20 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-accent/20 rounded-full blur-3xl" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          {stats.map((stat, index) => (
            <div key={index} className="text-center group" style={{ animationDelay: `${index * 0.1}s` }}>
              <div className="w-16 h-16 mx-auto mb-4 bg-primary-foreground/10 rounded-2xl flex items-center justify-center group-hover:bg-primary-foreground/20 group-hover:scale-110 transition-all duration-300">
                <stat.icon className="w-8 h-8 text-primary-foreground" />
              </div>

              <AnimatedCounter target={stat.number} suffix={stat.suffix} />

              <div className="text-primary-foreground/70 mt-2 font-medium">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
