"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, Megaphone, PenTool, Globe, BarChart3, Users, Lightbulb } from "lucide-react"
import { useEffect, useRef, useState } from "react"
import { useLanguage } from "@/components/language-provider"

export function ServicesSection() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)
  const { t, language } = useLanguage()

  const services = [
    {
      icon: Megaphone,
      title: t("services.digitalMarketing"),
      description: t("services.digitalMarketingDesc"),
      color: "from-blue-500/20 to-cyan-500/20",
      href: "/services#digital-marketing",
    },
    {
      icon: PenTool,
      title: t("services.brandIdentity"),
      description: t("services.brandIdentityDesc"),
      color: "from-purple-500/20 to-pink-500/20",
      href: "/services#brand-identity",
    },
    {
      icon: Globe,
      title: t("services.webDev"),
      description: t("services.webDevDesc"),
      color: "from-green-500/20 to-emerald-500/20",
      href: "/services#web-development",
    },
    {
      icon: BarChart3,
      title: t("services.adCampaigns"),
      description: t("services.adCampaignsDesc"),
      color: "from-orange-500/20 to-amber-500/20",
      href: "/services#ad-campaigns",
    },
    {
      icon: Users,
      title: t("services.socialMedia"),
      description: t("services.socialMediaDesc"),
      color: "from-rose-500/20 to-red-500/20",
      href: "/services#social-media",
    },
    {
      icon: Lightbulb,
      title: t("services.consulting"),
      description: t("services.consultingDesc"),
      color: "from-yellow-500/20 to-orange-500/20",
      href: "/services#consulting",
    },
  ]

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} className="py-24 bg-muted/30 relative overflow-hidden">
      <div className="absolute top-20 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-6 relative z-10">
        <div className={`text-center mb-16 ${isVisible ? "animate-slide-up" : "opacity-0"}`}>
          <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 rounded-full px-4 py-2 mb-6">
            <span className="text-sm text-primary font-medium">{t("services.badge")}</span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-4">
            <span className="text-gradient-primary">{language === "en" ? "Our Services" : "خدماتنا"}</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">{t("services.description")}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {services.map((service, index) => (
            <Link
              key={index}
              href={service.href}
              className={`group relative bg-card rounded-2xl p-8 border border-border hover:border-primary/30 transition-all duration-500 card-hover overflow-hidden ${
                isVisible ? "animate-slide-up" : "opacity-0"
              }`}
              style={{ animationDelay: `${0.1 + index * 0.1}s` }}
            >
              <div
                className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
              />

              <div className="relative z-10 w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                <service.icon className="w-8 h-8 text-primary group-hover:text-primary-foreground transition-colors" />
              </div>

              <h3 className="relative z-10 text-xl font-bold text-foreground mb-4 group-hover:text-foreground transition-colors">
                {service.title}
              </h3>

              <p className="relative z-10 text-muted-foreground leading-relaxed group-hover:text-foreground/80 transition-colors">
                {service.description}
              </p>

              <div className="relative z-10 mt-6 flex items-center gap-2 text-primary opacity-0 group-hover:opacity-100 transition-all duration-300 transform -translate-x-4 group-hover:translate-x-0">
                <span className="text-sm font-medium">{t("services.learnMore")}</span>
                <ArrowRight size={16} />
              </div>
            </Link>
          ))}
        </div>

        <div className={`text-center ${isVisible ? "animate-slide-up stagger-6" : "opacity-0"}`}>
          <Button asChild size="lg" className="bg-primary hover:bg-primary/90 gap-3 group h-14 px-8 btn-shine">
            <Link href="/services">
              <span>{t("services.allServices")}</span>
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
