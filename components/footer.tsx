"use client"

import Link from "next/link"
import Image from "next/image"
import { Facebook, Instagram, MessageCircle, Linkedin, MapPin, Phone, Mail } from "lucide-react"
import { useLanguage } from "@/components/language-provider"

const socialLinks = [
  { href: "https://www.facebook.com/profile.php?id=61580946015521", icon: Facebook, label: "Facebook" },
  { href: "https://www.instagram.com/bidaya_start", icon: Instagram, label: "Instagram" },
  { href: "https://api.whatsapp.com/send?phone=970598171005", icon: MessageCircle, label: "WhatsApp" },
  { href: "https://www.linkedin.com/company/bidaya-consulting", icon: Linkedin, label: "LinkedIn" },
]

export function Footer() {
  const { language, t } = useLanguage()

  const quickLinks = [
    { href: "/", label: t("nav.home") },
    { href: "/about", label: t("nav.about") },
    { href: "/services", label: t("nav.services") },
    { href: "/courses", label: t("nav.courses") },
    { href: "/contact", label: t("nav.contact") },
  ]

  const mainCourses = [
    {
      href: "/register?course=digital-marketing",
      label: language === "en" ? "Digital Marketing" : "التسويق الرقمي",
    },
    {
      href: "/register?course=project-management",
      label: language === "en" ? "Project Management" : "إدارة المشاريع",
    },
    {
      href: "/register?course=leadership",
      label: language === "en" ? "Leadership & Development" : "القيادة والتطوير",
    },
    {
      href: "/register?course=entrepreneurship",
      label: language === "en" ? "Entrepreneurship" : "ريادة الأعمال",
    },
  ]

  return (
    <footer className="bg-card border-t border-border">
      <div className="container mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* About Column */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <div className="relative w-14 h-14">
                <Image src="/images/image.png" alt="Bidaya Logo" fill className="object-contain" />
              </div>
              <div>
                <span className="text-xl font-bold text-foreground block">Bidaya</span>
                <span className="text-xs text-muted-foreground">Consulting & Training</span>
              </div>
            </div>
            <p className="text-muted-foreground leading-relaxed mb-6">{t("footer.description")}</p>
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-muted rounded-lg flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-all duration-300 hover:scale-110 group"
                  aria-label={social.label}
                >
                  <social.icon size={18} className="group-hover:scale-110 transition-transform" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold text-foreground mb-6 relative inline-block">
              {t("footer.quickLinks")}
              <span className="absolute -bottom-2 left-0 w-12 h-0.5 bg-primary" />
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href + link.label}>
                  <Link
                    href={link.href}
                    className="text-muted-foreground hover:text-primary transition-colors flex items-center gap-2 group"
                  >
                    <span className="w-0 h-0.5 bg-primary group-hover:w-3 transition-all duration-300" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Main Courses - Now links to register page */}
          <div>
            <h3 className="text-lg font-bold text-foreground mb-6 relative inline-block">
              {language === "en" ? "Main Courses" : "الدورات الرئيسية"}
              <span className="absolute -bottom-2 left-0 w-12 h-0.5 bg-primary" />
            </h3>
            <ul className="space-y-3">
              {mainCourses.map((course, index) => (
                <li key={index}>
                  <Link
                    href={course.href}
                    className="text-muted-foreground hover:text-primary transition-colors flex items-center gap-2 group"
                  >
                    <span className="w-0 h-0.5 bg-primary group-hover:w-3 transition-all duration-300" />
                    {course.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-bold text-foreground mb-6 relative inline-block">
              {t("footer.contactUs")}
              <span className="absolute -bottom-2 left-0 w-12 h-0.5 bg-primary" />
            </h3>
            <ul className="space-y-4">
              <li>
                <a
                  href="https://maps.google.com/?q=Gaza,Palestine"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 text-muted-foreground hover:text-primary transition-colors group"
                >
                  <MapPin size={20} className="text-primary shrink-0 mt-1 group-hover:scale-110 transition-transform" />
                  <span>{language === "en" ? "Gaza - Palestine" : "غزة - فلسطين"}</span>
                </a>
              </li>
              <li>
                <a
                  href="tel:+970598171005"
                  className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors group"
                >
                  <Phone size={20} className="text-primary shrink-0 group-hover:scale-110 transition-transform" />
                  <span dir="ltr">+970 598 171 005</span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:bidaya.start93@gmail.com"
                  className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors group"
                >
                  <Mail size={20} className="text-primary shrink-0 group-hover:scale-110 transition-transform" />
                  <span>bidaya.start93@gmail.com</span>
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-border bg-muted/30">
        <div className="container mx-auto px-6 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-muted-foreground text-sm">
              &copy; 2025 {t("footer.rights")} <span className="text-primary font-medium">Bidaya</span> Consulting &
              Training
            </p>
            <div className="flex items-center gap-6">
              <Link href="/privacy" className="text-muted-foreground hover:text-primary text-sm transition-colors">
                {t("footer.privacy")}
              </Link>
              <span className="text-border">|</span>
              <Link href="/terms" className="text-muted-foreground hover:text-primary text-sm transition-colors">
                {t("footer.terms")}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
