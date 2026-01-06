"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { BackToTop } from "@/components/back-to-top"
import { WhatsAppButton } from "@/components/whatsapp-button"
import { FileText, Users, CreditCard, AlertTriangle, Scale, RefreshCw, CheckCircle } from "lucide-react"
import { useLanguage } from "@/components/language-provider"

export default function TermsPage() {
  const { language, t } = useLanguage()

  const sections = [
    {
      id: "introduction",
      icon: FileText,
      title: language === "en" ? "Introduction" : "مقدمة",
      content:
        language === "en"
          ? `Welcome to Bidaya Consulting & Training. These Terms and Conditions govern your use of our website and services. By accessing our website or using our services, you agree to be bound by these terms. If you disagree with any part of these terms, please do not use our services.

Bidaya reserves the right to modify these terms at any time. Changes will be effective immediately upon posting on our website. Your continued use of our services after any changes constitutes acceptance of the new terms.`
          : `مرحباً بكم في بداية للاستشارات والتدريب. تحكم هذه الشروط والأحكام استخدامك لموقعنا وخدماتنا. بالوصول إلى موقعنا أو استخدام خدماتنا، فإنك توافق على الالتزام بهذه الشروط. إذا كنت لا توافق على أي جزء من هذه الشروط، يرجى عدم استخدام خدماتنا.

تحتفظ بداية بالحق في تعديل هذه الشروط في أي وقت. ستكون التغييرات سارية فور نشرها على موقعنا. استمرارك في استخدام خدماتنا بعد أي تغييرات يعني قبولك للشروط الجديدة.`,
    },
    {
      id: "services",
      icon: Users,
      title: language === "en" ? "Our Services" : "خدماتنا",
      content:
        language === "en"
          ? `Bidaya provides the following services:

• Digital Marketing Services: Including social media management, SEO, content marketing, and advertising campaigns
• Training Programs: Professional courses in digital marketing, project management, leadership, and more
• Consulting Services: Business consulting, marketing strategy, and brand development
• Web Development: Website design and development services

All services are subject to availability and our discretion. We reserve the right to refuse service to anyone for any reason at any time.`
          : `تقدم بداية الخدمات التالية:

• خدمات التسويق الرقمي: بما في ذلك إدارة وسائل التواصل الاجتماعي، تحسين محركات البحث، التسويق بالمحتوى، والحملات الإعلانية
• برامج التدريب: دورات احترافية في التسويق الرقمي، إدارة المشاريع، القيادة، والمزيد
• خدمات الاستشارات: استشارات الأعمال، استراتيجية التسويق، وتطوير العلامة التجارية
• تطوير المواقع: خدمات تصميم وتطوير المواقع الإلكترونية

جميع الخدمات تخضع للتوفر وتقديرنا. نحتفظ بالحق في رفض الخدمة لأي شخص لأي سبب في أي وقت.`,
    },
    {
      id: "registration",
      icon: CheckCircle,
      title: language === "en" ? "Course Registration & Payment" : "التسجيل في الدورات والدفع",
      content:
        language === "en"
          ? `When registering for our courses:

• You must provide accurate and complete registration information
• Course fees must be paid in full before the course start date unless otherwise agreed
• All fees are non-refundable unless the course is cancelled by Bidaya
• Bidaya reserves the right to cancel or reschedule courses with prior notice
• Registered participants will be notified of any changes via email or phone

Payment Methods:
• Bank transfer
• Cash payment at our office
• Online payment (when available)`
          : `عند التسجيل في دوراتنا:

• يجب تقديم معلومات تسجيل دقيقة وكاملة
• يجب دفع رسوم الدورة كاملة قبل تاريخ بدء الدورة ما لم يتم الاتفاق على خلاف ذلك
• جميع الرسوم غير قابلة للاسترداد ما لم يتم إلغاء الدورة من قبل بداية
• تحتفظ بداية بالحق في إلغاء أو إعادة جدولة الدورات مع إشعار مسبق
• سيتم إخطار المشاركين المسجلين بأي تغييرات عبر البريد الإلكتروني أو الهاتف

طرق الدفع:
• التحويل البنكي
• الدفع النقدي في مكتبنا
• الدفع الإلكتروني (عند التوفر)`,
    },
    {
      id: "intellectual-property",
      icon: Scale,
      title: language === "en" ? "Intellectual Property" : "الملكية الفكرية",
      content:
        language === "en"
          ? `All content on this website and training materials, including but not limited to:

• Text, graphics, logos, and images
• Training materials, presentations, and course content
• Videos, audio files, and other multimedia
• Software and code

Are the property of Bidaya or its content suppliers and are protected by intellectual property laws. You may not:

• Reproduce, distribute, or modify our content without permission
• Use our content for commercial purposes without authorization
• Share or distribute training materials to non-registered participants`
          : `جميع المحتوى على هذا الموقع والمواد التدريبية، بما في ذلك على سبيل المثال لا الحصر:

• النصوص والرسومات والشعارات والصور
• المواد التدريبية والعروض التقديمية ومحتوى الدورات
• مقاطع الفيديو والملفات الصوتية والوسائط المتعددة الأخرى
• البرمجيات والأكواد

هي ملك لبداية أو موردي المحتوى لديها ومحمية بقوانين الملكية الفكرية. لا يجوز لك:

• إعادة إنتاج أو توزيع أو تعديل محتوانا بدون إذن
• استخدام محتوانا لأغراض تجارية بدون تصريح
• مشاركة أو توزيع المواد التدريبية للمشاركين غير المسجلين`,
    },
    {
      id: "liability",
      icon: AlertTriangle,
      title: language === "en" ? "Limitation of Liability" : "تحديد المسؤولية",
      content:
        language === "en"
          ? `Bidaya shall not be liable for:

• Any indirect, incidental, or consequential damages
• Loss of profits, data, or business opportunities
• Damages resulting from reliance on information provided
• Technical issues or service interruptions

Our total liability for any claim shall not exceed the amount paid by you for the specific service in question. This limitation applies to all claims, whether based on contract, tort, or any other legal theory.`
          : `لن تكون بداية مسؤولة عن:

• أي أضرار غير مباشرة أو عرضية أو تبعية
• خسارة الأرباح أو البيانات أو فرص الأعمال
• الأضرار الناتجة عن الاعتماد على المعلومات المقدمة
• المشاكل التقنية أو انقطاع الخدمة

لن تتجاوز مسؤوليتنا الإجمالية عن أي مطالبة المبلغ الذي دفعته مقابل الخدمة المحددة المعنية. ينطبق هذا التحديد على جميع المطالبات، سواء كانت مبنية على العقد أو المسؤولية التقصيرية أو أي نظرية قانونية أخرى.`,
    },
    {
      id: "cancellation",
      icon: RefreshCw,
      title: language === "en" ? "Cancellation & Refund Policy" : "سياسة الإلغاء والاسترداد",
      content:
        language === "en"
          ? `Course Cancellation by Participant:
• Cancellation 7+ days before course start: Full refund minus 10% administrative fee
• Cancellation 3-7 days before: 50% refund
• Cancellation less than 3 days before: No refund
• Course transfer to another session may be available upon request

Course Cancellation by Bidaya:
• Full refund will be provided
• Option to transfer to a future course date
• No additional compensation for indirect costs

Service Contracts:
• Refer to individual service agreements for specific cancellation terms`
          : `إلغاء الدورة من قبل المشارك:
• الإلغاء قبل 7 أيام أو أكثر من بدء الدورة: استرداد كامل مع خصم 10% رسوم إدارية
• الإلغاء قبل 3-7 أيام: استرداد 50%
• الإلغاء قبل أقل من 3 أيام: لا يوجد استرداد
• قد يكون نقل الدورة إلى جلسة أخرى متاحاً عند الطلب

إلغاء الدورة من قبل بداية:
• سيتم تقديم استرداد كامل
• خيار النقل إلى تاريخ دورة مستقبلي
• لا تعويض إضافي عن التكاليف غير المباشرة

عقود الخدمات:
• راجع اتفاقيات الخدمة الفردية لشروط الإلغاء المحددة`,
    },
    {
      id: "payment",
      icon: CreditCard,
      title: language === "en" ? "Payment Terms" : "شروط الدفع",
      content:
        language === "en"
          ? `For consulting and marketing services:

• Payment terms will be specified in individual service agreements
• Standard payment terms are 50% upfront, 50% upon completion
• Late payments may incur additional fees
• Bidaya reserves the right to suspend services for non-payment

Prices are subject to change without notice. However, changes will not affect services already contracted or courses already registered for.`
          : `لخدمات الاستشارات والتسويق:

• سيتم تحديد شروط الدفع في اتفاقيات الخدمة الفردية
• شروط الدفع القياسية هي 50% مقدماً، 50% عند الإنجاز
• قد تترتب رسوم إضافية على التأخر في الدفع
• تحتفظ بداية بالحق في تعليق الخدمات لعدم الدفع

الأسعار قابلة للتغيير بدون إشعار. ومع ذلك، لن تؤثر التغييرات على الخدمات المتعاقد عليها بالفعل أو الدورات المسجل فيها بالفعل.`,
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
          <div className="text-center">
            <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 rounded-full px-4 py-2 mb-6">
              <span className="text-sm text-primary font-medium">{t("terms.badge")}</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-4">
              {t("terms.title")} <span className="text-gradient-primary">{t("terms.titleHighlight")}</span>
            </h1>
            <div className="w-32 h-1 bg-primary mx-auto mb-6 rounded-full" />
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">{t("terms.description")}</p>
          </div>
        </div>
      </section>

      {/* Last Updated */}
      <section className="py-8 bg-card border-b border-border">
        <div className="container mx-auto px-6">
          <div className="flex items-center justify-center gap-3 text-muted-foreground">
            <CheckCircle className="w-5 h-5 text-green-600" />
            <span>{t("terms.lastUpdated")}</span>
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

            {/* Contact Section */}
            <div className="bg-primary/10 rounded-xl p-8 border-s-4 border-primary">
              <div className="flex items-start gap-4">
                <FileText className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-lg font-bold text-foreground mb-2">{t("terms.questions")}</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {t("terms.questionsDesc")}
                    <br />
                    <a href="mailto:bidaya.start93@gmail.com" className="text-primary hover:underline">
                      bidaya.start93@gmail.com
                    </a>
                    <br />
                    {language === "en" ? "Phone: " : "الهاتف: "}
                    <a href="tel:+970598171005" className="text-primary hover:underline">
                      +970 598 171 005
                    </a>
                  </p>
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
