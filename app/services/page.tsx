"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { BackToTop } from "@/components/back-to-top"
import { WhatsAppButton } from "@/components/whatsapp-button"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import {
  Megaphone,
  PenTool,
  Globe,
  BarChart3,
  Users,
  Lightbulb,
  Video,
  Search,
  Mail,
  ArrowRight,
  CheckCircle,
} from "lucide-react"
import { useLanguage } from "@/components/language-provider"

export default function ServicesPage() {
  const { language, t } = useLanguage()

  const services = [
    {
      icon: Megaphone,
      title: t("services.digitalMarketing"),
      description: t("services.digitalMarketingDesc"),
      features:
        language === "en"
          ? ["Campaign Management", "Market Analysis", "Growth Strategies", "Performance Measurement"]
          : ["إدارة الحملات", "تحليل السوق", "استراتيجيات النمو", "قياس الأداء"],
      image: "/images/service-marketing.jpg",
    },
    {
      icon: PenTool,
      title: t("services.brandIdentity"),
      description: t("services.brandIdentityDesc"),
      features:
        language === "en"
          ? ["Logo Design", "Complete Visual Identity", "Print Design", "UI/UX Design"]
          : ["تصميم الشعار", "الهوية البصرية الكاملة", "تصميم المطبوعات", "تصميم واجهات المستخدم"],
      image: "/images/service-design.jpg",
    },
    {
      icon: Globe,
      title: t("services.webDev"),
      description: t("services.webDevDesc"),
      features:
        language === "en"
          ? ["Corporate Websites", "E-commerce Stores", "Web Applications", "Maintenance & Support"]
          : ["مواقع الشركات", "متاجر إلكترونية", "تطبيقات ويب", "الصيانة والدعم"],
      image: "/images/service-web.jpg",
    },
    {
      icon: Users,
      title: t("services.socialMedia"),
      description: t("services.socialMediaDesc"),
      features:
        language === "en"
          ? ["Content Creation", "Post Scheduling", "Audience Engagement", "Performance Reports"]
          : ["إنشاء المحتوى", "جدولة المنشورات", "التفاعل مع الجمهور", "تقارير الأداء"],
      image: "/images/service-social.jpg",
    },
    {
      icon: Video,
      title: t("services.visualContent"),
      description: t("services.visualContentDesc"),
      features:
        language === "en"
          ? ["Product Photography", "Video Production", "Motion Graphics", "Editing & Montage"]
          : ["تصوير المنتجات", "إنتاج الفيديو", "الموشن جرافيك", "المونتاج والتحرير"],
      image: "/images/service-video.jpg",
    },
    {
      icon: Search,
      title: t("services.seo"),
      description: t("services.seoDesc"),
      features:
        language === "en"
          ? ["Keyword Analysis", "Content Optimization", "Link Building", "Technical SEO"]
          : ["تحليل الكلمات المفتاحية", "تحسين المحتوى", "بناء الروابط", "SEO التقني"],
      image: "/images/service-seo.jpg",
    },
    {
      icon: BarChart3,
      title: t("services.adCampaigns"),
      description: t("services.adCampaignsDesc"),
      features:
        language === "en"
          ? ["Google Ads", "Facebook Ads", "Instagram Ads", "Conversion Optimization"]
          : ["إعلانات جوجل", "إعلانات فيسبوك", "إعلانات انستغرام", "تحسين التحويلات"],
      image: "/images/service-ads.jpg",
    },
    {
      icon: Lightbulb,
      title: t("services.consulting"),
      description: t("services.consultingDesc"),
      features:
        language === "en"
          ? ["Strategic Consulting", "Business Analysis", "Development Plans", "Feasibility Studies"]
          : ["الاستشارات الاستراتيجية", "تحليل الأعمال", "خطط التطوير", "دراسات الجدوى"],
      image: "/images/service-consulting.jpg",
    },
    {
      icon: Mail,
      title: t("services.emailMarketing"),
      description: t("services.emailMarketingDesc"),
      features:
        language === "en"
          ? ["Newsletter Design", "Campaign Automation", "Audience Segmentation", "Performance Analysis"]
          : ["تصميم النشرات", "أتمتة الحملات", "تقسيم الجمهور", "تحليل الأداء"],
      image: "/images/service-email.jpg",
    },
  ]

  return (
    <main className="overflow-hidden">
      <Header />

      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-muted/30 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 rounded-full px-4 py-2 mb-6">
              <span className="text-sm text-primary font-medium">{t("servicesPage.badge")}</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold text-foreground mb-4">
              <span className="text-gradient-primary">{t("servicesPage.title")}</span>
            </h1>
            <div className="w-32 h-1 bg-primary mx-auto mb-6 rounded-full" />
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">{t("servicesPage.description")}</p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 bg-card">
        <div className="container mx-auto px-6">
          <div className="space-y-24">
            {services.map((service, index) => (
              <div
                key={index}
                className={`grid lg:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? "lg:flex-row-reverse" : ""}`}
              >
                {/* Image */}
                <div className={`relative ${index % 2 === 1 ? "lg:order-2" : ""}`}>
                  <div className="aspect-video rounded-2xl overflow-hidden shadow-xl">
                    <Image
                      src={service.image || "/placeholder.svg"}
                      alt={service.title}
                      width={600}
                      height={400}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div
                    className={`absolute -bottom-4 ${index % 2 === 1 ? "-right-4" : "-left-4"} w-24 h-24 bg-accent rounded-2xl -z-10`}
                  />
                </div>

                {/* Content */}
                <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center">
                      <service.icon className="w-7 h-7 text-primary" />
                    </div>
                    <h2 className="text-3xl font-bold text-foreground">{service.title}</h2>
                  </div>

                  <p className="text-lg text-muted-foreground leading-relaxed mb-6">{service.description}</p>

                  <ul className="space-y-3 mb-8">
                    {service.features.map((feature, fIndex) => (
                      <li key={fIndex} className="flex items-center gap-3">
                        <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
                        <span className="text-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <Button asChild className="bg-primary hover:bg-primary/90 gap-2 btn-shine">
                    <Link href="/contact">
                      {t("servicesPage.requestService")}
                      <ArrowRight size={18} />
                    </Link>
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-accent">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-accent-foreground mb-6">{t("servicesPage.ctaTitle")}</h2>
          <p className="text-xl text-accent-foreground/80 mb-10 max-w-2xl mx-auto">{t("servicesPage.ctaDesc")}</p>
          <Button asChild size="lg" variant="secondary" className="gap-2">
            <Link href="/contact">
              {t("servicesPage.ctaButton")}
              <ArrowRight size={18} />
            </Link>
          </Button>
        </div>
      </section>

      <Footer />
      <BackToTop />
      <WhatsAppButton />
    </main>
  )
}
