"use client"

import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ArrowRight, Play, Sparkles, TrendingUp, Users, Award } from "lucide-react"
import { useEffect, useState } from "react"
import { useLanguage } from "@/components/language-provider"

export function HeroSection() {
  const [mounted, setMounted] = useState(false)
  const { t } = useLanguage()

  useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-20">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 right-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-float" />
        <div
          className="absolute bottom-20 left-10 w-96 h-96 bg-secondary/10 rounded-full blur-3xl animate-float"
          style={{ animationDelay: "1s" }}
        />
        <div
          className="absolute top-1/3 right-1/4 w-64 h-64 bg-accent/10 rounded-full blur-3xl animate-float"
          style={{ animationDelay: "2s" }}
        />

        {/* Grid Pattern */}
        <div
          className="absolute inset-0 opacity-[0.03] dark:opacity-[0.02]"
          style={{
            backgroundImage: `linear-gradient(var(--primary) 1px, transparent 1px), linear-gradient(90deg, var(--primary) 1px, transparent 1px)`,
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      <div className="container mx-auto px-6 py-16 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div className={`text-center lg:text-start ${mounted ? "animate-slide-up" : "opacity-0"}`}>
            <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 rounded-full px-4 py-2 mb-6">
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-sm text-primary font-medium">{t("hero.badge")}</span>
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
              <span className="text-foreground">{t("hero.welcome")}</span>
              <br />
              <span className="text-gradient-primary relative">
                Bidaya
                <svg
                  className="absolute -bottom-2 left-0 w-full h-3 text-accent"
                  viewBox="0 0 200 12"
                  preserveAspectRatio="none"
                >
                  <path d="M0,6 Q50,12 100,6 T200,6" fill="none" stroke="currentColor" strokeWidth="3" />
                </svg>
              </span>
            </h1>

            <h2 className="text-2xl md:text-3xl font-semibold text-foreground/80 mb-6 animate-slide-up stagger-2">
              {t("hero.tagline")}
            </h2>

            <p className="text-lg text-muted-foreground leading-relaxed mb-10 max-w-xl mx-auto lg:mx-0 animate-slide-up stagger-3">
              {t("hero.description")}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start animate-slide-up stagger-4">
              <Button
                asChild
                size="lg"
                className="bg-primary hover:bg-primary/90 text-primary-foreground gap-3 h-14 px-8 text-lg relative overflow-hidden group glow-primary-hover btn-shine"
              >
                <Link href="/contact">
                  <span className="relative z-10">{t("nav.getStarted")}</span>
                  <ArrowRight size={20} className="relative z-10 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="gap-3 h-14 px-8 text-lg border-border hover:border-primary hover:bg-primary/5 group bg-transparent"
              >
                <Link href="/services">
                  <span>{t("hero.ourServices")}</span>
                  <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <Play size={14} className="text-primary ms-0.5" />
                  </div>
                </Link>
              </Button>
            </div>

            {/* Stats */}
            <div className="flex items-center gap-8 mt-12 justify-center lg:justify-start animate-slide-up stagger-5">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary">100+</div>
                <div className="text-sm text-muted-foreground">{t("hero.clients")}</div>
              </div>
              <div className="w-px h-12 bg-border" />
              <div className="text-center">
                <div className="text-3xl font-bold text-primary">50+</div>
                <div className="text-sm text-muted-foreground">{t("hero.projects")}</div>
              </div>
              <div className="w-px h-12 bg-border" />
              <div className="text-center">
                <div className="text-3xl font-bold text-primary">5+</div>
                <div className="text-sm text-muted-foreground">{t("hero.years")}</div>
              </div>
            </div>
          </div>

          {/* Hero Image */}
          <div className={`relative ${mounted ? "animate-scale-in" : "opacity-0"}`}>
            <div className="relative">
              {/* Main Image */}
              <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl shadow-primary/20 animate-float">
                <Image
                  src="/images/hero-team.jpg"
                  alt="Bidaya Team - Professional digital marketing team collaborating"
                  width={600}
                  height={500}
                  className="w-full h-[400px] md:h-[500px] object-cover"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />

                {/* Stats Card */}
                <div className="absolute bottom-6 left-6 right-6 glass rounded-2xl p-4 animate-slide-up stagger-3">
                  <div className="flex items-center justify-between">
                    <div className="text-center flex-1">
                      <div className="flex items-center justify-center gap-2">
                        <TrendingUp className="w-5 h-5 text-accent" />
                        <span className="text-2xl font-bold text-foreground">150%</span>
                      </div>
                      <div className="text-xs text-foreground/70">{t("hero.growth")}</div>
                    </div>
                    <div className="w-px h-10 bg-border/50" />
                    <div className="text-center flex-1">
                      <div className="flex items-center justify-center gap-2">
                        <Users className="w-5 h-5 text-accent" />
                        <span className="text-2xl font-bold text-foreground">500+</span>
                      </div>
                      <div className="text-xs text-foreground/70">{t("hero.trainees")}</div>
                    </div>
                    <div className="w-px h-10 bg-border/50" />
                    <div className="text-center flex-1">
                      <div className="flex items-center justify-center gap-2">
                        <Award className="w-5 h-5 text-accent" />
                        <span className="text-2xl font-bold text-foreground">20+</span>
                      </div>
                      <div className="text-xs text-foreground/70">{t("hero.coursesCount")}</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Decorative Elements */}
              <div
                className="absolute -top-4 -right-4 w-24 h-24 bg-accent/30 rounded-2xl -z-10 animate-float"
                style={{ animationDelay: "0.5s" }}
              />
              <div
                className="absolute -bottom-4 -left-4 w-32 h-32 bg-primary/20 rounded-2xl -z-10 animate-float"
                style={{ animationDelay: "1s" }}
              />

              <div
                className="absolute -top-6 left-6 z-20 bg-card border border-border rounded-2xl p-4 shadow-xl animate-float"
                style={{ animationDelay: "0.7s" }}
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-accent/20 rounded-xl flex items-center justify-center">
                    <Sparkles className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <div className="font-bold text-foreground">{t("hero.excellence")}</div>
                    <div className="text-xs text-muted-foreground">{t("hero.solutions")}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-muted-foreground/30 rounded-full flex justify-center pt-2">
          <div className="w-1.5 h-3 bg-primary rounded-full animate-pulse" />
        </div>
      </div>
    </section>
  )
}
