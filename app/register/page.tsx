"use client"

import type React from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { BackToTop } from "@/components/back-to-top"
import { WhatsAppButton } from "@/components/whatsapp-button"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useState, Suspense } from "react"
import { useSearchParams } from "next/navigation"
import { CheckCircle, GraduationCap, User, Phone, BookOpen, Send } from "lucide-react"
import Image from "next/image"
import { useLanguage } from "@/components/language-provider"

const courses = [
  { id: "digital-marketing", name: "Comprehensive Digital Marketing", nameAr: "التسويق الرقمي الشامل" },
  { id: "project-management", name: "Professional Project Management", nameAr: "إدارة المشاريع الاحترافية" },
  { id: "personal-development", name: "Personal Development & Leadership", nameAr: "التطوير الشخصي والقيادة" },
  { id: "entrepreneurship", name: "Entrepreneurship & Business Building", nameAr: "ريادة الأعمال وبناء المشاريع" },
  { id: "social-media", name: "Social Media Management", nameAr: "إدارة وسائل التواصل الاجتماعي" },
  { id: "graphic-design", name: "Graphic Design for Beginners", nameAr: "التصميم الجرافيكي للمبتدئين" },
  { id: "content-writing", name: "Creative Content Writing", nameAr: "كتابة المحتوى الإبداعي" },
  { id: "data-analytics", name: "Data Analytics for Marketers", nameAr: "تحليل البيانات للمسوقين" },
  { id: "trading", name: "Trading & Investment", nameAr: "التداول والاستثمار" },
]

const locations = [
  { id: "khan-younis", name: "Khan Younis", nameAr: "خانيونس" },
  { id: "nuseirat", name: "Nuseirat", nameAr: "النصيرات" },
  { id: "gaza", name: "Gaza", nameAr: "غزة" },
  { id: "bureij", name: "Bureij", nameAr: "البريج" },
  { id: "maghazi", name: "Maghazi", nameAr: "المغازي" },
  { id: "deir-al-balah", name: "Deir al-Balah", nameAr: "دير البلح" },
  { id: "zawayda", name: "Zawayda", nameAr: "زوايدة" },
]

function RegistrationForm() {
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const searchParams = useSearchParams()
  const courseParam = searchParams.get("course")
  const { language, t } = useLanguage()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    await new Promise((resolve) => setTimeout(resolve, 1500))
    setIsLoading(false)
    setIsSubmitted(true)
  }

  if (isSubmitted) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <div className="w-24 h-24 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mb-6 animate-bounce-slow">
          <CheckCircle className="w-12 h-12 text-green-600" />
        </div>
        <h3 className="text-2xl font-bold text-foreground mb-3">{t("register.successTitle")}</h3>
        <p className="text-muted-foreground mb-6">{t("register.successDesc")}</p>
        <Button onClick={() => setIsSubmitted(false)} variant="outline" className="border-border hover:bg-muted">
          {t("register.registerAnother")}
        </Button>
      </div>
    )
  }

  return (
    <>
      <h2 className="text-2xl font-bold text-foreground mb-2">{t("register.formTitle")}</h2>
      <div className="w-24 h-1 bg-primary mb-8 rounded-full" />

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Personal Information */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-foreground flex items-center gap-2">
            <User className="w-5 h-5 text-primary" />
            {t("register.personal")}
          </h3>

          <div className="grid grid-cols-1 gap-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">{t("register.fullName")} *</label>
              <Input
                type="text"
                placeholder={t("register.fullNamePlaceholder")}
                required
                className="w-full h-12 bg-card border-border"
                dir={language === "ar" ? "rtl" : "ltr"}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">{t("register.email")}</label>
              <Input
                type="email"
                placeholder="example@email.com"
                className="w-full h-12 bg-card border-border"
                dir="ltr"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">{t("register.phone")} *</label>
              <Input
                type="tel"
                placeholder="+970 xxx xxx xxx"
                required
                className="w-full h-12 bg-card border-border"
                dir="ltr"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">{t("register.address")} *</label>
              <Select required>
                <SelectTrigger className="w-full h-12 bg-card border-border">
                  <SelectValue placeholder={t("register.selectAddress")} />
                </SelectTrigger>
                <SelectContent>
                  {locations.map((location) => (
                    <SelectItem key={location.id} value={location.id}>
                      {language === "en" ? location.name : location.nameAr}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        {/* Course Selection */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-foreground flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-primary" />
            {t("register.courseSelection")}
          </h3>

          <div>
            <label className="block text-sm font-medium text-foreground mb-2">{t("register.selectCourse")} *</label>
            <Select defaultValue={courseParam || undefined} required>
              <SelectTrigger className="w-full h-12 bg-card border-border">
                <SelectValue placeholder={t("register.chooseCourse")} />
              </SelectTrigger>
              <SelectContent>
                {courses.map((course) => (
                  <SelectItem key={course.id} value={course.id}>
                    {language === "en" ? course.name : course.nameAr}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-2">{t("register.experienceLevel")} *</label>
            <Select required>
              <SelectTrigger className="w-full h-12 bg-card border-border">
                <SelectValue placeholder={t("register.selectLevel")} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="beginner">{t("register.beginner")}</SelectItem>
                <SelectItem value="intermediate">{t("register.intermediate")}</SelectItem>
                <SelectItem value="advanced">{t("register.advanced")}</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-2">{t("register.notes")}</label>
            <Textarea
              placeholder={t("register.notesPlaceholder")}
              className="w-full min-h-[120px] bg-card border-border resize-none"
              dir={language === "ar" ? "rtl" : "ltr"}
            />
          </div>
        </div>

        <Button
          type="submit"
          className="w-full h-14 bg-primary hover:bg-primary/90 text-primary-foreground gap-2 btn-shine text-lg"
          disabled={isLoading}
        >
          {isLoading ? (
            <>{t("register.submitting")}</>
          ) : (
            <>
              {t("register.submit")}
              <Send size={20} />
            </>
          )}
        </Button>
      </form>
    </>
  )
}

export default function RegisterPage() {
  const { t, language } = useLanguage()

  return (
    <main className="overflow-hidden">
      <Header />

      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-muted/30 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center">
            <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 rounded-full px-4 py-2 mb-6">
              <GraduationCap className="w-4 h-4 text-primary" />
              <span className="text-sm text-primary font-medium">{t("register.badge")}</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-4">
              {language === "en" ? "Register Now" : "سجل الآن"}
            </h1>
            <div className="w-32 h-1 bg-primary mx-auto mb-6 rounded-full" />
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">{t("register.description")}</p>
          </div>
        </div>
      </section>

      {/* Registration Form */}
      <section className="py-24 bg-card">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Form - wrapped in Suspense */}
            <div className="bg-muted/50 rounded-2xl p-8 shadow-lg border border-border order-2 lg:order-1">
              <Suspense fallback={<div className="py-16 text-center text-muted-foreground">{t("common.loading")}</div>}>
                <RegistrationForm />
              </Suspense>
            </div>

            {/* Info Panel */}
            <div className="space-y-6 order-1 lg:order-2">
              <div className="relative rounded-2xl overflow-hidden h-64">
                <Image src="/images/registration-hero.jpg" alt="Course Registration" fill className="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 text-white">
                  <h3 className="text-2xl font-bold mb-2">{t("register.startJourney")}</h3>
                  <p className="text-white/90">{t("register.joinProfessionals")}</p>
                </div>
              </div>

              <div className="bg-muted/50 rounded-2xl p-6 border border-border">
                <h3 className="text-xl font-bold text-foreground mb-4">{t("register.whyChoose")}</h3>
                <ul className="space-y-3">
                  {[
                    t("register.benefit1"),
                    t("register.benefit2"),
                    t("register.benefit3"),
                    t("register.benefit4"),
                    t("register.benefit5"),
                  ].map((item, index) => (
                    <li key={index} className="flex items-center gap-3 text-muted-foreground">
                      <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-primary/10 rounded-2xl p-6 border border-primary/20">
                <h3 className="text-lg font-bold text-foreground mb-3">{t("register.needHelp")}</h3>
                <p className="text-muted-foreground mb-4">{t("register.helpDesc")}</p>
                <div className="flex flex-col gap-2">
                  <a
                    href="https://api.whatsapp.com/send?phone=970598171005"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-primary hover:underline"
                  >
                    <Phone className="w-4 h-4" />
                    <span dir="ltr">+970 598 171 005</span>
                  </a>
                  <a
                    href="mailto:bidaya.start93@gmail.com"
                    className="flex items-center gap-2 text-primary hover:underline"
                  >
                    bidaya.start93@gmail.com
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <BackToTop />
      <WhatsAppButton />
    </main>
  )
}
