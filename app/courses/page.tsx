"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { BackToTop } from "@/components/back-to-top"
import { WhatsAppButton } from "@/components/whatsapp-button"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Clock, Users, Award, ArrowRight, BookOpen, CheckCircle } from "lucide-react"
import { useLanguage } from "@/components/language-provider"

const courses = [
  {
    id: "digital-marketing",
    title: "Comprehensive Digital Marketing",
    titleAr: "التسويق الرقمي الشامل",
    description: "Learn digital marketing fundamentals and strategies from beginner to professional",
    descriptionAr: "تعلم أساسيات واستراتيجيات التسويق الرقمي من المبتدئ إلى المحترف",
    image: "/images/course-digital-marketing.jpg",
    duration: "8 weeks",
    durationAr: "8 أسابيع",
    students: "120+",
    level: "Beginner - Advanced",
    levelAr: "مبتدئ - متقدم",
    category: "Marketing",
    categoryAr: "التسويق",
  },
  {
    id: "project-management",
    title: "Professional Project Management",
    titleAr: "إدارة المشاريع الاحترافية",
    description: "Become a professional project manager and learn the latest project management methodologies",
    descriptionAr: "كن مدير مشاريع محترف وتعلم أحدث منهجيات إدارة المشاريع",
    image: "/images/course-project-management.jpg",
    duration: "6 weeks",
    durationAr: "6 أسابيع",
    students: "85+",
    level: "Intermediate",
    levelAr: "متوسط",
    category: "Management",
    categoryAr: "الإدارة",
  },
  {
    id: "personal-development",
    title: "Personal Development & Leadership",
    titleAr: "التطوير الشخصي والقيادة",
    description: "Develop your personal and leadership skills for career success",
    descriptionAr: "طور مهاراتك الشخصية والقيادية للنجاح المهني",
    image: "/images/course-leadership.jpg",
    duration: "4 weeks",
    durationAr: "4 أسابيع",
    students: "200+",
    level: "All Levels",
    levelAr: "جميع المستويات",
    category: "Development",
    categoryAr: "التطوير",
  },
  {
    id: "entrepreneurship",
    title: "Entrepreneurship & Business Building",
    titleAr: "ريادة الأعمال وبناء المشاريع",
    description: "Learn how to start your own project and turn it into a success story",
    descriptionAr: "تعلم كيف تبدأ مشروعك الخاص وتحوله إلى قصة نجاح",
    image: "/images/course-entrepreneurship.jpg",
    duration: "10 weeks",
    durationAr: "10 أسابيع",
    students: "95+",
    level: "Advanced",
    levelAr: "متقدم",
    category: "Entrepreneurship",
    categoryAr: "ريادة الأعمال",
  },
  {
    id: "social-media",
    title: "Social Media Management",
    titleAr: "إدارة وسائل التواصل الاجتماعي",
    description: "Master social media platform management and build an engaged audience",
    descriptionAr: "أتقن إدارة منصات التواصل الاجتماعي وابنِ جمهوراً متفاعلاً",
    image: "/images/course-social-media.jpg",
    duration: "5 weeks",
    durationAr: "5 أسابيع",
    students: "150+",
    level: "Beginner",
    levelAr: "مبتدئ",
    category: "Marketing",
    categoryAr: "التسويق",
  },
  {
    id: "graphic-design",
    title: "Graphic Design for Beginners",
    titleAr: "التصميم الجرافيكي للمبتدئين",
    description: "Learn graphic design fundamentals and professional design tools",
    descriptionAr: "تعلم أساسيات التصميم الجرافيكي وأدوات التصميم الاحترافية",
    image: "/images/course-graphic-design.jpg",
    duration: "6 weeks",
    durationAr: "6 أسابيع",
    students: "110+",
    level: "Beginner",
    levelAr: "مبتدئ",
    category: "Design",
    categoryAr: "التصميم",
  },
  {
    id: "content-writing",
    title: "Creative Content Writing",
    titleAr: "كتابة المحتوى الإبداعي",
    description: "Learn the art of writing engaging and impactful marketing content",
    descriptionAr: "تعلم فن كتابة محتوى تسويقي جذاب ومؤثر",
    image: "/images/course-content-writing.jpg",
    duration: "4 weeks",
    durationAr: "4 أسابيع",
    students: "75+",
    level: "Intermediate",
    levelAr: "متوسط",
    category: "Marketing",
    categoryAr: "التسويق",
  },
  {
    id: "data-analytics",
    title: "Data Analytics for Marketers",
    titleAr: "تحليل البيانات للمسوقين",
    description: "Learn how to read and analyze data to make smart marketing decisions",
    descriptionAr: "تعلم كيفية قراءة وتحليل البيانات لاتخاذ قرارات تسويقية ذكية",
    image: "/images/course-data-analytics.jpg",
    duration: "6 weeks",
    durationAr: "6 أسابيع",
    students: "60+",
    level: "Advanced",
    levelAr: "متقدم",
    category: "Marketing",
    categoryAr: "التسويق",
  },
  {
    id: "trading",
    title: "Trading & Investment",
    titleAr: "التداول والاستثمار",
    description: "Learn the basics of trading and investing in financial markets",
    descriptionAr: "تعلم أساسيات التداول والاستثمار في الأسواق المالية",
    image: "/images/course-trading.jpg",
    duration: "8 weeks",
    durationAr: "8 أسابيع",
    students: "180+",
    level: "Beginner - Advanced",
    levelAr: "مبتدئ - متقدم",
    category: "Finance",
    categoryAr: "المالية",
  },
]

export default function CoursesPage() {
  const { language, t } = useLanguage()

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
              <span className="text-sm text-primary font-medium">{t("courses.badge")}</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold text-foreground mb-4">
              <span className="text-gradient-primary">{t("courses.title")}</span>
            </h1>
            <div className="w-32 h-1 bg-primary mx-auto mb-6 rounded-full" />
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">{t("courses.description")}</p>
          </div>
        </div>
      </section>

      {/* Courses Grid */}
      <section className="py-24 bg-card">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {courses.map((course) => (
              <div
                key={course.id}
                className="group bg-muted/50 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 card-hover border border-border"
              >
                <div className="relative overflow-hidden h-56">
                  <Image
                    src={course.image || "/placeholder.svg"}
                    alt={language === "en" ? course.title : course.titleAr}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <div className="absolute top-4 right-4">
                    <span className="px-3 py-1 bg-accent text-accent-foreground text-sm font-medium rounded-full">
                      {language === "en" ? course.category : course.categoryAr}
                    </span>
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold text-foreground mb-3 line-clamp-1">
                    {language === "en" ? course.title : course.titleAr}
                  </h3>
                  <p className="text-muted-foreground mb-4 line-clamp-2">
                    {language === "en" ? course.description : course.descriptionAr}
                  </p>

                  <div className="flex flex-wrap gap-4 mb-6 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4 text-primary" />
                      <span>{language === "en" ? course.duration : course.durationAr}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Users className="w-4 h-4 text-primary" />
                      <span>
                        {course.students} {t("courses.trainees")}
                      </span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Award className="w-4 h-4 text-primary" />
                      <span>{language === "en" ? course.level : course.levelAr}</span>
                    </div>
                  </div>

                  <Button
                    asChild
                    className="w-full bg-primary hover:bg-primary/90 text-primary-foreground gap-2 btn-shine"
                  >
                    <Link href={`/register?course=${course.id}`}>
                      {t("courses.enrollNow")}
                      <ArrowRight size={18} />
                    </Link>
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-muted/30">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              <span className="text-gradient-primary">{t("courses.whyChoose")}</span>
            </h2>
            <div className="w-32 h-1 bg-accent mx-auto rounded-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-card rounded-2xl p-8 text-center card-hover border border-border">
              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <BookOpen className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">{t("courses.updatedContent")}</h3>
              <p className="text-muted-foreground">{t("courses.updatedContentDesc")}</p>
            </div>

            <div className="bg-card rounded-2xl p-8 text-center card-hover border border-border">
              <div className="w-16 h-16 bg-accent/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Users className="w-8 h-8 text-accent" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">{t("courses.expertTrainers")}</h3>
              <p className="text-muted-foreground">{t("courses.expertTrainersDesc")}</p>
            </div>

            <div className="bg-card rounded-2xl p-8 text-center card-hover border border-border">
              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Award className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">{t("courses.certifiedCredentials")}</h3>
              <p className="text-muted-foreground">{t("courses.certifiedCredentialsDesc")}</p>
            </div>

            <div className="bg-card rounded-2xl p-8 text-center card-hover border border-border">
              <div className="w-16 h-16 bg-accent/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="w-8 h-8 text-accent" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">{t("courses.flexibleLearning")}</h3>
              <p className="text-muted-foreground">{t("courses.flexibleLearningDesc")}</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-primary">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-6">{t("courses.ctaTitle")}</h2>
          <p className="text-xl text-primary-foreground/80 mb-10 max-w-2xl mx-auto">{t("courses.ctaDesc")}</p>
          <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground gap-2">
            <Link href="/register">
              {t("courses.registerNow")}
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
