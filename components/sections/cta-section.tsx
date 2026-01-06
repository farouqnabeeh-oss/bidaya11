"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, Sparkles, Phone, Mail } from "lucide-react"
import { useEffect, useRef, useState } from "react"
import { useLanguage } from "@/components/language-provider"

export function CTASection() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)
  const { t } = useLanguage()

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.3 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} className="py-24 bg-primary relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-10 right-10 w-64 h-64 bg-primary-foreground/5 rounded-full blur-3xl animate-float" />
        <div
          className="absolute bottom-10 left-10 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-float"
          style={{ animationDelay: "1s" }}
        />

        <div className="absolute top-1/4 right-1/4 w-4 h-4 bg-primary-foreground/20 rounded-full animate-pulse" />
        <div
          className="absolute bottom-1/3 left-1/3 w-6 h-6 bg-accent/30 rounded-full animate-pulse"
          style={{ animationDelay: "0.5s" }}
        />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className={`max-w-4xl mx-auto text-center ${isVisible ? "animate-slide-up" : "opacity-0"}`}>
          <div className="inline-flex items-center gap-2 bg-primary-foreground/10 border border-primary-foreground/20 rounded-full px-4 py-2 mb-8">
            <Sparkles className="w-4 h-4 text-primary-foreground" />
            <span className="text-sm text-primary-foreground font-medium">{t("cta.badge")}</span>
          </div>

          <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold text-primary-foreground mb-6">{t("cta.title")}</h2>

          <p className="text-xl text-primary-foreground/80 mb-12 max-w-2xl mx-auto leading-relaxed">
            {t("cta.description")}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button
              asChild
              size="lg"
              className="bg-accent text-accent-foreground hover:bg-accent/90 gap-3 h-14 px-8 text-lg group btn-shine"
            >
              <Link href="/register">
                <span>{t("cta.getStarted")}</span>
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 gap-3 h-14 px-8 text-lg bg-transparent"
            >
              <Link href="/services">
                <span>{t("cta.ourServices")}</span>
              </Link>
            </Button>
          </div>

          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <a
              href="tel:+970598171005"
              className="flex items-center gap-3 bg-primary-foreground/10 rounded-xl px-6 py-4 hover:bg-primary-foreground/20 transition-colors group"
            >
              <div className="w-10 h-10 bg-primary-foreground/20 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                <Phone className="w-5 h-5 text-primary-foreground" />
              </div>
              <div className="text-start">
                <div className="text-xs text-primary-foreground/60">{t("cta.callUs")}</div>
                <div className="text-primary-foreground font-medium" dir="ltr">
                  +970 598 171 005
                </div>
              </div>
            </a>
            <a
              href="mailto:bidaya.start93@gmail.com"
              className="flex items-center gap-3 bg-primary-foreground/10 rounded-xl px-6 py-4 hover:bg-primary-foreground/20 transition-colors group"
            >
              <div className="w-10 h-10 bg-primary-foreground/20 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                <Mail className="w-5 h-5 text-primary-foreground" />
              </div>
              <div className="text-start">
                <div className="text-xs text-primary-foreground/60">{t("cta.emailUs")}</div>
                <div className="text-primary-foreground font-medium">bidaya.start93@gmail.com</div>
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
