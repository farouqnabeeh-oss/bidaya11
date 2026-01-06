"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { BackToTop } from "@/components/back-to-top"
import { WhatsAppButton } from "@/components/whatsapp-button"
import Image from "next/image"
import Link from "next/link"
import { Target, Eye, Award, Users, Lightbulb, TrendingUp } from "lucide-react"
import { useLanguage } from "@/components/language-provider"

export default function AboutPage() {
  const { language, t } = useLanguage()

  const values = [
    {
      icon: Target,
      title: t("aboutPage.vision"),
      description: t("aboutPage.visionDesc"),
    },
    {
      icon: Eye,
      title: t("aboutPage.mission"),
      description: t("aboutPage.missionDesc"),
    },
    {
      icon: Award,
      title: t("aboutPage.quality"),
      description: t("aboutPage.qualityDesc"),
    },
    {
      icon: Users,
      title: t("aboutPage.teamwork"),
      description: t("aboutPage.teamworkDesc"),
    },
    {
      icon: Lightbulb,
      title: t("aboutPage.innovation"),
      description: t("aboutPage.innovationDesc"),
    },
    {
      icon: TrendingUp,
      title: t("aboutPage.growth"),
      description: t("aboutPage.growthDesc"),
    },
  ]

  const team = [
    {
      name: language === "en" ? "Ahmed Mohamed" : "أحمد محمد",
      role: t("aboutPage.ceo"),
      image: "/images/team-1.jpg",
    },
    {
      name: language === "en" ? "Sarah Ahmed" : "سارة أحمد",
      role: t("aboutPage.marketingDirector"),
      image: "/images/team-2.jpg",
    },
    {
      name: language === "en" ? "Mohamed Ali" : "محمد علي",
      role: t("aboutPage.trainingDirector"),
      image: "/images/team-3.jpg",
    },
    {
      name: language === "en" ? "Fatima Hassan" : "فاطمة حسن",
      role: t("aboutPage.designDirector"),
      image: "/images/team-4.jpg",
    },
  ]

  return (
    <main className="overflow-hidden">
      <Header />

      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-muted/30 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary/10 rounded-full blur-3xl" />
        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 rounded-full px-4 py-2 mb-6">
              <span className="text-sm text-primary font-medium">{t("aboutPage.badge")}</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold text-foreground mb-4">
              <span className="text-gradient-primary">{t("aboutPage.title")}</span>
            </h1>
            <div className="w-32 h-1 bg-primary mx-auto rounded-full" />
          </div>
        </div>
      </section>

      {/* About Content */}
      <section className="py-24 bg-card">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Image */}
            <div className="relative">
              <div className="aspect-square max-w-lg mx-auto rounded-3xl overflow-hidden shadow-2xl">
                <Image
                  src="/images/about-main.jpg"
                  alt="About Bidaya"
                  width={500}
                  height={500}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-accent rounded-2xl -z-10" />
              <div className="absolute -top-6 -right-6 w-24 h-24 bg-primary/20 rounded-2xl -z-10" />
            </div>

            {/* Content */}
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-8">
                <span className="text-gradient-primary">{t("aboutPage.title")}</span>
              </h2>
              <p className="text-lg text-muted-foreground leading-loose mb-6">{t("aboutPage.description1")}</p>
              <p className="text-lg text-muted-foreground leading-loose mb-6">{t("aboutPage.description2")}</p>
              <div className="p-6 bg-primary/5 rounded-2xl border-s-4 border-primary">
                <p className="text-xl font-semibold text-primary">
                  {t("aboutPage.motto")}
                  <br />
                  <span className="text-foreground/70">{t("aboutPage.mottoSub")}</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 bg-muted/30">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              <span className="text-gradient-primary">{t("aboutPage.valuesTitle")}</span>
            </h2>
            <div className="w-32 h-1 bg-accent mx-auto rounded-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <div
                key={index}
                className="bg-card rounded-2xl p-8 hover:shadow-xl transition-all card-hover border border-border hover:border-primary/30"
              >
                <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-6">
                  <value.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-4">{value.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-24 bg-card">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              <span className="text-gradient-primary">{t("aboutPage.teamTitle")}</span>
            </h2>
            <div className="w-32 h-1 bg-primary mx-auto mb-6 rounded-full" />
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">{t("aboutPage.teamDesc")}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <div key={index} className="group text-center">
                <div className="relative mb-6 rounded-2xl overflow-hidden">
                  <Image
                    src={member.image || "/placeholder.svg"}
                    alt={member.name}
                    width={300}
                    height={300}
                    className="w-full aspect-square object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-primary/40 opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-2">{member.name}</h3>
                <p className="text-primary font-medium">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-primary">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-6">{t("aboutPage.cta")}</h2>
          <p className="text-xl text-primary-foreground/80 mb-10 max-w-2xl mx-auto">{t("aboutPage.ctaDesc")}</p>
          <Link
            href="/contact"
            className="inline-block bg-accent text-accent-foreground px-8 py-4 rounded-lg font-bold text-lg hover:bg-accent/90 transition-colors"
          >
            {t("aboutPage.ctaButton")}
          </Link>
        </div>
      </section>

      <Footer />
      <BackToTop />
      <WhatsAppButton />
    </main>
  )
}
