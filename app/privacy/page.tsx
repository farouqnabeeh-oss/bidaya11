"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { BackToTop } from "@/components/back-to-top"
import { WhatsAppButton } from "@/components/whatsapp-button"
import { Shield, Database, Lock, FileText, AlertTriangle, CheckCircle } from "lucide-react"
import { useLanguage } from "@/components/language-provider"

export default function PrivacyPage() {
  const { language, t } = useLanguage()

  const sections = [
    {
      id: "collection",
      icon: Database,
      title: t("privacy.collection"),
      content:
        language === "en"
          ? `Bidaya collects specific types of information to provide consulting and training services effectively:
    
    • Personal Information: Full name, email, phone number, address, educational qualification
    • Professional Information: CV, work experience, academic and professional certificates
    • Payment Information: Billing data and payment methods (keeping bank card data confidential)
    • Usage Information: Course attendance records, platform interaction, progress in training programs
    • Communication Information: Email correspondence, calls, and contact forms`
          : `تجمع بداية أنواعاً محددة من المعلومات لتقديم خدمات الاستشارات والتدريب بفعالية:
    
    • المعلومات الشخصية: الاسم الكامل، البريد الإلكتروني، رقم الهاتف، العنوان، المؤهل العلمي
    • المعلومات المهنية: السيرة الذاتية، الخبرة العملية، الشهادات الأكاديمية والمهنية
    • معلومات الدفع: بيانات الفواتير وطرق الدفع (مع الحفاظ على سرية بيانات البطاقات البنكية)
    • معلومات الاستخدام: سجلات حضور الدورات، التفاعل مع المنصة، التقدم في البرامج التدريبية
    • معلومات التواصل: المراسلات الإلكترونية، المكالمات، ونماذج الاتصال`,
    },
    {
      id: "usage",
      icon: FileText,
      title: t("privacy.usage"),
      content:
        language === "en"
          ? `We use the data we collect for the following purposes:
    
    • Service Delivery: Registering you for training courses, account management, specialized consulting
    • Service Improvement: Developing training content, improving user experience, customizing training programs
    • Communication: Sending updates, responding to inquiries, payment and renewal notifications
    • Analytics & Research: Analyzing training trends, developing new programs, market studies
    • Legal Compliance: Complying with local and international laws and regulations related to training and consulting`
          : `نستخدم البيانات التي نجمعها للأغراض التالية:
    
    • تقديم الخدمات: تسجيلك في الدورات التدريبية، إدارة الحساب، الاستشارات المتخصصة
    • تحسين الخدمات: تطوير المحتوى التدريبي، تحسين تجربة المستخدم، تخصيص البرامج التدريبية
    • التواصل: إرسال التحديثات، الرد على الاستفسارات، إشعارات الدفع والتجديد
    • التحليل والبحث: تحليل اتجاهات التدريب، تطوير برامج جديدة، دراسات السوق
    • الامتثال القانوني: الالتزام بالقوانين واللوائح المحلية والدولية المتعلقة بالتدريب والاستشارات`,
    },
    {
      id: "protection",
      icon: Lock,
      title: t("privacy.protection"),
      content:
        language === "en"
          ? `At Bidaya, we are committed to protecting our customers data using the highest security standards:
    
    • Encryption: All transferred data is stored using advanced encryption technologies (SSL/TLS)
    • Restricted Access: Only authorized employees can access personal data
    • Continuous Monitoring: 24/7 monitoring systems to detect any intrusion attempts
    • Backup: Regular backups to ensure data is not lost
    • Security Training: Continuous training for employees on best information security practices`
          : `في بداية، نلتزم بحماية بيانات عملائنا باستخدام أعلى معايير الأمان:
    
    • التشفير: جميع البيانات المنقولة يتم تخزينها باستخدام تقنيات التشفير المتقدمة (SSL/TLS)
    • الوصول المقيد: فقط الموظفون المصرح لهم يمكنهم الوصول للبيانات الشخصية
    • المراقبة المستمرة: أنظمة مراقبة على مدار الساعة لكشف أي محاولات اختراق
    • النسخ الاحتياطي: نسخ احتياطي منتظم لضمان عدم فقدان البيانات
    • التدريب الأمني: تدريب مستمر للموظفين على أفضل ممارسات أمن المعلومات`,
    },
    {
      id: "rights",
      icon: Shield,
      title: t("privacy.rights"),
      content:
        language === "en"
          ? `You have the following rights regarding your personal data:
    
    • Right of Access: Request a copy of your personal data stored with us
    • Right of Correction: Correct any incorrect or incomplete information
    • Right of Deletion: Request deletion of your personal data in certain circumstances
    • Right of Objection: Object to processing your data for marketing purposes
    • Right of Transfer: Obtain your data in a machine-readable format`
          : `لديك الحقوق التالية فيما يتعلق ببياناتك الشخصية:
    
    • حق الوصول: طلب نسخة من بياناتك الشخصية المخزنة لدينا
    • حق التصحيح: تصحيح أي معلومات غير صحيحة أو غير مكتملة
    • حق الحذف: طلب حذف بياناتك الشخصية في ظروف معينة
    • حق الاعتراض: الاعتراض على معالجة بياناتك لأغراض تسويقية
    • حق النقل: الحصول على بياناتك بصيغة قابلة للقراءة آلياً`,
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
              <span className="text-sm text-primary font-medium">{t("privacy.badge")}</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-4">
              {t("privacy.title")} <span className="text-gradient-primary">{t("privacy.titleHighlight")}</span>
            </h1>
            <div className="w-32 h-1 bg-primary mx-auto mb-6 rounded-full" />
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">{t("privacy.description")}</p>
          </div>
        </div>
      </section>

      {/* Last Updated */}
      <section className="py-8 bg-card border-b border-border">
        <div className="container mx-auto px-6">
          <div className="flex items-center justify-center gap-3 text-muted-foreground">
            <CheckCircle className="w-5 h-5 text-green-600" />
            <span>{t("privacy.lastUpdated")}</span>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-24 bg-card">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto space-y-16">
            {sections.map((section) => (
              <div key={section.id} id={section.id}>
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center">
                    <section.icon className="w-7 h-7 text-primary" />
                  </div>
                  <h2 className="text-2xl font-bold text-foreground">{section.title}</h2>
                </div>
                <div className="bg-muted/50 rounded-xl p-8 border-s-4 border-primary">
                  <p className="text-muted-foreground leading-loose whitespace-pre-line">{section.content}</p>
                </div>
              </div>
            ))}

            {/* Important Notice */}
            <div className="bg-amber-50 dark:bg-amber-900/20 rounded-xl p-8 border-s-4 border-amber-500">
              <div className="flex items-start gap-4">
                <AlertTriangle className="w-6 h-6 text-amber-600 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-lg font-bold text-amber-800 dark:text-amber-200 mb-2">{t("privacy.notice")}</h3>
                  <p className="text-amber-700 dark:text-amber-300 leading-relaxed">{t("privacy.noticeDesc")}</p>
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
