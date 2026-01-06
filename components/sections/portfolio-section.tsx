"use client"

import Image from "next/image"
import { useEffect, useRef, useState } from "react"
import { useLanguage } from "@/components/language-provider"

const portfolioItems = [
  {
    id: 1,
    image: "/images/portfolio-1.jpg",
    titleEn: "Marketing Campaign",
    titleAr: "حملة تسويقية",
    categoryEn: "Digital Marketing",
    categoryAr: "التسويق الرقمي",
  },
  {
    id: 2,
    image: "/images/portfolio-2.jpg",
    titleEn: "Brand Identity",
    titleAr: "الهوية البصرية",
    categoryEn: "Design",
    categoryAr: "تصميم",
  },
  {
    id: 3,
    image: "/images/portfolio-3.jpg",
    titleEn: "E-commerce Website",
    titleAr: "موقع تجارة إلكترونية",
    categoryEn: "Development",
    categoryAr: "تطوير",
  },
  {
    id: 4,
    image: "/images/portfolio-4.jpg",
    titleEn: "Content Production",
    titleAr: "إنتاج المحتوى",
    categoryEn: "Content",
    categoryAr: "محتوى",
  },
  {
    id: 5,
    image: "/images/portfolio-5.jpg",
    titleEn: "Digital Advertising",
    titleAr: "إعلانات رقمية",
    categoryEn: "Ads",
    categoryAr: "إعلانات",
  },
  {
    id: 6,
    image: "/images/portfolio-6.jpg",
    titleEn: "SEO Optimization",
    titleAr: "تحسين محركات البحث",
    categoryEn: "SEO",
    categoryAr: "سيو",
  },
]

export function PortfolioSection() {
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
      { threshold: 0.1 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} className="py-24 bg-card relative overflow-hidden">
      <div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)`,
          backgroundSize: "30px 30px",
        }}
      />

      <div className="container mx-auto px-6 relative z-10">
        <div className={`text-center mb-16 ${isVisible ? "animate-slide-up" : "opacity-0"}`}>
          <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 rounded-full px-4 py-2 mb-6">
            <span className="text-sm text-primary font-medium">{language === "en" ? "Our Work" : "أعمالنا"}</span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-4">
            <span className="text-gradient-primary">{language === "en" ? "Featured Projects" : "مشاريع مميزة"}</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {language === "en"
              ? "A glimpse of our latest work and successful projects"
              : "لمحة عن أحدث أعمالنا ومشاريعنا الناجحة"}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {portfolioItems.map((item, index) => (
            <div
              key={item.id}
              className={`group relative rounded-2xl overflow-hidden shadow-lg ${
                index === 1 || index === 2 ? "md:row-span-2" : ""
              } ${isVisible ? "animate-scale-in" : "opacity-0"}`}
              style={{ animationDelay: `${0.1 + index * 0.1}s` }}
            >
              <Image
                src={item.image || "/placeholder.svg"}
                alt={language === "ar" ? item.titleAr : item.titleEn}
                width={400}
                height={index === 1 || index === 2 ? 500 : 250}
                className={`w-full object-cover group-hover:scale-105 transition-transform duration-700 ${
                  index === 1 || index === 2 ? "h-full min-h-[400px]" : "h-[250px]"
                }`}
              />

              <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/30 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500" />

              <div className="absolute inset-0 flex flex-col justify-end p-6 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                  <span className="inline-block px-3 py-1 bg-accent text-accent-foreground text-sm rounded-full mb-3">
                    {language === "ar" ? item.categoryAr : item.categoryEn}
                  </span>
                  <h3 className="text-xl font-bold text-foreground">
                    {language === "ar" ? item.titleAr : item.titleEn}
                  </h3>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
