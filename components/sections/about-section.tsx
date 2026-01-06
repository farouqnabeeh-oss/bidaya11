"use client"

import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ArrowRight, Eye } from "lucide-react"
import { useEffect, useRef, useState } from "react"
import { useLanguage } from "@/components/language-provider"

export function AboutSection() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)
  const { language } = useLanguage()

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.2 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  const content = {
    en: {
      badge: "About Us",
      title: "About",
      description:
        'Be where the world is heading! Take your digital business to the top with the best digital marketing company in Palestine. "Bidaya" is a leading company that has exceeded expectations as a traditional advertising agency to become a source of progress and development in all digital fields.',
      motto: "Together we dream, build, lead, achieve",
      mottoSub: "Together we reach the success you deserve",
      ourVision: "Our Vision",
      ourVisionDesc:
        "To be the strategic partner of choice for businesses on their journey towards digital transformation and sustainable growth. We aim to empower companies and individuals with innovative marketing solutions and professional training programs that drive success.",
      yearsExp: "Years Experience",
      learnMore: "Learn More",
    },
    ar: {
      badge: "من نحن",
      title: "عن",
      description:
        'كن حيث يتجه العالم! ارتقِ بأعمالك الرقمية إلى القمة مع أفضل شركة تسويق رقمي في فلسطين. "بداية" هي شركة رائدة تجاوزت التوقعات كوكالة إعلانية تقليدية لتصبح مصدرًا للتقدم والتطور في جميع المجالات الرقمية.',
      motto: "معًا نحلم، نبني، نقود، ننجز",
      mottoSub: "معًا نصل للنجاح الذي تستحقه",
      ourVision: "رؤيتنا",
      ourVisionDesc:
        "أن نكون الشريك الاستراتيجي المفضل للشركات في رحلتها نحو التحول الرقمي والنمو المستدام. نهدف إلى تمكين الشركات والأفراد بحلول تسويقية مبتكرة وبرامج تدريبية احترافية تقود إلى النجاح.",
      yearsExp: "سنوات خبرة",
      learnMore: "اعرف المزيد",
    },
  }

  const t = content[language]

  return (
    <section ref={sectionRef} className="py-24 bg-muted/30 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-secondary/5 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <div className={`relative ${isVisible ? "animate-slide-in-left" : "opacity-0"}`}>
            <div className="relative">
              <div className="aspect-[4/5] max-w-lg mx-auto rounded-3xl overflow-hidden shadow-2xl shadow-primary/10">
                <Image
                  src="/images/about-team.jpg"
                  alt="About Bidaya - Our professional team working together"
                  width={500}
                  height={625}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent" />
              </div>

              {/* Experience Badge */}
              <div className="absolute -bottom-6 -right-6 bg-accent text-accent-foreground rounded-2xl p-6 shadow-xl animate-float">
                <div className="text-4xl font-bold">5+</div>
                <div className="text-sm opacity-80">{t.yearsExp}</div>
              </div>

              <div className="absolute -top-6 -left-6 w-24 h-24 border-4 border-primary/20 rounded-2xl -z-10" />
              <div className="absolute top-1/2 -left-12 w-24 h-24 bg-secondary/20 rounded-full blur-xl" />
            </div>
          </div>

          {/* Content */}
          <div className={isVisible ? "animate-slide-up" : "opacity-0"}>
            <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 rounded-full px-4 py-2 mb-6">
              <span className="text-sm text-primary font-medium">{t.badge}</span>
            </div>

            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6">
              {t.title} <span className="text-gradient-primary">Bidaya</span>
            </h2>

            <p className="text-lg text-muted-foreground leading-loose mb-6">{t.description}</p>

            <p className="text-xl font-semibold text-primary mb-8 border-s-4 border-primary ps-4">
              {t.motto}
              <br />
              <span className="text-foreground/70">{t.mottoSub}</span>
            </p>

            <div
              className={`p-6 rounded-2xl bg-card border border-border mb-8 ${isVisible ? "animate-slide-up" : "opacity-0"}`}
              style={{ animationDelay: "0.3s" }}
            >
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Eye className="w-7 h-7 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-foreground mb-2">{t.ourVision}</h3>
                  <p className="text-muted-foreground leading-relaxed">{t.ourVisionDesc}</p>
                </div>
              </div>
            </div>

            <Button asChild size="lg" className="bg-primary hover:bg-primary/90 gap-3 group btn-shine">
              <Link href="/about">
                <span>{t.learnMore}</span>
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
