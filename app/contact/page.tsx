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
import { useState } from "react"
import { Phone, Mail, MapPin, Clock, MessageCircle, Video, Facebook, Instagram, Send, CheckCircle } from "lucide-react"
import { useLanguage } from "@/components/language-provider"

export default function ContactPage() {
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const { t, language } = useLanguage()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    await new Promise((resolve) => setTimeout(resolve, 1500))
    setIsLoading(false)
    setIsSubmitted(true)
    setTimeout(() => setIsSubmitted(false), 5000)
  }

  const contactInfo = [
    { icon: Phone, title: t("contact.info.phone"), value: "+970 598 171 005", href: "tel:+970598171005" },
    {
      icon: Mail,
      title: t("contact.info.email"),
      value: "bidaya.start93@gmail.com",
      href: "mailto:bidaya.start93@gmail.com",
    },
    { icon: Clock, title: t("contact.info.hours"), value: t("contact.info.hoursValue"), href: null },
    { icon: MapPin, title: t("contact.info.location"), value: t("contact.info.address"), href: null },
  ]

  const socialLinks = [
    {
      icon: Facebook,
      label: "Facebook",
      href: "https://www.facebook.com/profile.php?id=61580946015521",
      color: "hover:bg-blue-600 hover:text-white",
    },
    {
      icon: Instagram,
      label: "Instagram",
      href: "https://www.instagram.com/bidaya_start",
      color: "hover:bg-gradient-to-r hover:from-purple-500 hover:to-pink-500 hover:text-white",
    },
    {
      icon: MessageCircle,
      label: "WhatsApp",
      href: "https://api.whatsapp.com/send?phone=970598171005",
      color: "hover:bg-green-500 hover:text-white",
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
          <div className="text-center">
            <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 rounded-full px-4 py-2 mb-6">
              <span className="text-sm text-primary font-medium">{t("contact.badge")}</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold text-foreground mb-4">
              {language === "en" ? "Contact Us" : "تواصل معنا"}
            </h1>
            <div className="w-32 h-1 bg-primary mx-auto mb-6 rounded-full" />
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">{t("contact.description")}</p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-24 bg-card">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className="bg-muted/50 rounded-2xl p-8 shadow-lg border border-border">
              <h2 className="text-2xl font-bold text-foreground mb-2">{t("contact.form.title")}</h2>
              <div className="w-24 h-1 bg-primary mb-8 rounded-full" />

              {isSubmitted ? (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <div className="w-20 h-20 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mb-6">
                    <CheckCircle className="w-10 h-10 text-green-600" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-2">{t("contact.form.success")}</h3>
                  <p className="text-muted-foreground">{t("contact.form.successDesc")}</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">{t("contact.form.name")} *</label>
                    <Input
                      type="text"
                      placeholder={t("contact.form.namePlaceholder")}
                      required
                      className="w-full h-12 bg-card border-border"
                      dir={language === "ar" ? "rtl" : "ltr"}
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">{t("contact.form.email")}</label>
                    <Input
                      type="email"
                      placeholder={t("contact.form.emailPlaceholder")}
                      className="w-full h-12 bg-card border-border"
                      dir="ltr"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">{t("contact.form.phone")}</label>
                    <Input
                      type="tel"
                      placeholder={t("contact.form.phonePlaceholder")}
                      className="w-full h-12 bg-card border-border"
                      dir="ltr"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      {t("contact.form.subject")} *
                    </label>
                    <Select required>
                      <SelectTrigger className="w-full h-12 bg-card border-border">
                        <SelectValue placeholder={t("contact.form.subjectPlaceholder")} />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="consulting">{t("contact.form.subjectConsulting")}</SelectItem>
                        <SelectItem value="course">{t("contact.form.subjectCourse")}</SelectItem>
                        <SelectItem value="service">{t("contact.form.subjectService")}</SelectItem>
                        <SelectItem value="partnership">{t("contact.form.subjectPartnership")}</SelectItem>
                        <SelectItem value="other">{t("contact.form.subjectOther")}</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      {t("contact.form.message")} *
                    </label>
                    <Textarea
                      placeholder={t("contact.form.messagePlaceholder")}
                      required
                      className="w-full bg-card border-border min-h-[150px] resize-none"
                      dir={language === "ar" ? "rtl" : "ltr"}
                    />
                  </div>

                  <Button
                    type="submit"
                    className="w-full h-14 bg-primary hover:bg-primary/90 text-primary-foreground gap-2 btn-shine text-lg"
                    disabled={isLoading}
                  >
                    {isLoading ? (
                      <>{t("contact.form.sending")}</>
                    ) : (
                      <>
                        {t("contact.form.send")} <Send size={18} />
                      </>
                    )}
                  </Button>
                </form>
              )}
            </div>

            {/* Contact Info */}
            <div className="space-y-6">
              <div className="bg-muted/50 rounded-2xl p-8 shadow-lg border border-border h-fit">
                <h3 className="text-xl font-bold text-foreground mb-6">{t("contact.info.title")}</h3>
                <div className="space-y-6">
                  {contactInfo.map((info, index) => (
                    <div key={index} className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                        <info.icon className="w-5 h-5 text-primary" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-medium text-foreground mb-1">{info.title}</h4>
                        {info.href ? (
                          <a
                            href={info.href}
                            className="text-muted-foreground hover:text-primary transition-colors block"
                            dir="ltr"
                          >
                            {info.value}
                          </a>
                        ) : (
                          <p className="text-muted-foreground">{info.value}</p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-8 pt-6 border-t border-border">
                  <h4 className="font-medium text-foreground mb-4">{t("contact.info.followUs")}</h4>
                  <div className="flex gap-3">
                    {socialLinks.map((social, index) => (
                      <a
                        key={index}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`w-12 h-12 bg-card border border-border rounded-full flex items-center justify-center transition-all duration-300 text-foreground ${social.color}`}
                        aria-label={social.label}
                      >
                        <social.icon size={20} />
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              <div className="bg-muted/50 rounded-2xl p-8 shadow-lg border border-border">
                <h3 className="text-xl font-bold text-foreground mb-6">{t("contact.support.title")}</h3>
                <p className="text-muted-foreground mb-6">{t("contact.support.desc")}</p>
                <div className="space-y-4">
                  <a
                    href="https://api.whatsapp.com/send?phone=970598171005"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 p-4 rounded-xl bg-card border border-border hover:border-green-500 transition-colors group"
                  >
                    <div className="w-12 h-12 bg-green-100 dark:bg-green-900/30 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform flex-shrink-0">
                      <MessageCircle className="w-5 h-5 text-green-600" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-medium text-foreground">{t("contact.support.whatsapp")}</h4>
                      <p className="text-muted-foreground text-sm" dir="ltr">
                        +970 598 171 005
                      </p>
                    </div>
                  </a>
                  <div className="flex items-center gap-4 p-4 rounded-xl bg-card border border-border">
                    <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Video className="w-5 h-5 text-blue-600" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-medium text-foreground">{t("contact.support.zoom")}</h4>
                      <p className="text-muted-foreground text-sm">{t("contact.support.zoomDesc")}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-6">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-foreground mb-2">{t("contact.map.title")}</h2>
            <p className="text-muted-foreground">{t("contact.info.address")}</p>
          </div>
          <div className="rounded-2xl overflow-hidden shadow-lg h-[400px]">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m10!1m8!1m3!1d599.6225528928546!2d34.39115005654137!3d31.44845333240424!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2s!4v1767009098470!5m2!1sen!2s"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Bidaya Consulting & Training Location"
            />
          </div>
        </div>
      </section>

      <Footer />
      <BackToTop />
      <WhatsAppButton />
    </main>
  )
}
