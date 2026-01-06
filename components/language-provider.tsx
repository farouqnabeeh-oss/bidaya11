"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"

type Language = "en" | "ar"

interface LanguageContextType {
  language: Language
  setLanguage: (lang: Language) => void
  toggleLanguage: () => void
  t: (key: string) => string
  dir: "ltr" | "rtl"
}

const translations: Record<Language, Record<string, string>> = {
  en: {
    // Navigation
    "nav.home": "Home",
    "nav.about": "About",
    "nav.services": "Services",
    "nav.courses": "Courses",
    "nav.contact": "Contact",
    "nav.getStarted": "Get Started",
    "nav.register": "Register Now",

    // Hero
    "hero.badge": "Towards a Better Digital Future",
    "hero.welcome": "Welcome to",
    "hero.tagline": "Be Where the World is Heading",
    "hero.description":
      "As the leading digital marketing company in Palestine, we help businesses compete and grow through innovative digital marketing solutions and professional training programs.",
    "hero.ourServices": "Our Services",
    "hero.clients": "Happy Clients",
    "hero.projects": "Projects",
    "hero.years": "Years",
    "hero.growth": "Avg. Growth",
    "hero.trainees": "Trainees",
    "hero.coursesCount": "Courses",
    "hero.excellence": "Digital Excellence",
    "hero.solutions": "Innovative Solutions",

    // About
    "about.badge": "About Us",
    "about.title": "About Bidaya",
    "about.description":
      'Be where the world is heading! Take your digital business to the top with the best digital marketing company in Palestine. "Bidaya" is a leading company that has exceeded expectations as a traditional advertising agency to become a source of progress and development in all digital fields.',
    "about.motto": "Together we dream, build, lead, achieve",
    "about.mottoSub": "Together we reach the success you deserve",
    "about.learnMore": "Learn More",
    "about.ourVision": "Our Vision",
    "about.ourVisionDesc":
      "To be the strategic partner of choice for businesses on their journey towards digital transformation and sustainable growth. We aim to empower companies and individuals with innovative marketing solutions and professional training programs that drive success.",
    "about.yearsExp": "Years Experience",

    // Portfolio
    "portfolio.badge": "Our Work",
    "portfolio.title": "Featured Projects",
    "portfolio.description": "A glimpse of our latest work and successful projects",

    // Services
    "services.badge": "What We Offer",
    "services.title": "Our Services",
    "services.description": "A comprehensive range of digital services to help you achieve your goals",
    "services.allServices": "All Services",
    "services.learnMore": "Learn More",
    "services.requestService": "Request Service",
    "services.digitalMarketing": "Digital Marketing",
    "services.digitalMarketingDesc":
      "Innovative marketing strategies to enhance your digital presence and increase sales",
    "services.brandIdentity": "Brand Identity",
    "services.brandIdentityDesc": "Professional visual identities that reflect your brand values",
    "services.webDev": "Web Development",
    "services.webDevDesc": "Modern, fast websites compatible with all devices",
    "services.adCampaigns": "Ad Campaigns",
    "services.adCampaignsDesc": "Management and optimization of your ad campaigns for the best ROI",
    "services.socialMedia": "Social Media",
    "services.socialMediaDesc": "Professional management of your social media accounts",
    "services.consulting": "Consulting & Training",
    "services.consultingDesc": "Specialized consulting and training programs to develop your team",
    "services.visualContent": "Visual Content Production",
    "services.visualContentDesc": "Professional videos and images to enhance your brand",
    "services.seo": "SEO Optimization",
    "services.seoDesc": "Improve your website visibility in search results to attract more visitors",
    "services.emailMarketing": "Email Marketing",
    "services.emailMarketingDesc": "Effective email campaigns to communicate with your customers and increase sales",

    // Stats
    "stats.title": "Our Achievements",
    "stats.clients": "Happy Clients",
    "stats.projects": "Projects Completed",
    "stats.courses": "Training Courses",
    "stats.years": "Years Experience",

    // CTA
    "cta.badge": "Start Your Journey",
    "cta.title": "Ready to Get Started?",
    "cta.description":
      "Join us today and benefit from our expertise in digital marketing and training to achieve your goals and grow your business",
    "cta.getStarted": "Register Now",
    "cta.ourServices": "Our Services",
    "cta.callUs": "Call Us",
    "cta.emailUs": "Email Us",

    // Footer
    "footer.description":
      "Be where the world is heading. We help businesses compete and grow through innovative digital marketing and professional training.",
    "footer.quickLinks": "Quick Links",
    "footer.mainCourses": "Main Courses",
    "footer.contactUs": "Contact Us",
    "footer.rights": "All rights reserved.",
    "footer.privacy": "Privacy Policy",
    "footer.terms": "Terms & Conditions",

    // Contact Page
    "contact.badge": "Get In Touch",
    "contact.title": "Contact Us",
    "contact.description": "We're here to answer your questions and help you achieve your goals",
    "contact.form.title": "Send Us a Message",
    "contact.form.name": "Full Name",
    "contact.form.namePlaceholder": "Enter your full name",
    "contact.form.email": "Email Address",
    "contact.form.emailPlaceholder": "example@email.com",
    "contact.form.phone": "Phone Number",
    "contact.form.phonePlaceholder": "+970 xxx xxx xxx",
    "contact.form.subject": "Subject",
    "contact.form.subjectPlaceholder": "Select a subject",
    "contact.form.subjectConsulting": "Training Consultation",
    "contact.form.subjectCourse": "Course Inquiry",
    "contact.form.subjectService": "Marketing Service Request",
    "contact.form.subjectPartnership": "Business Partnership",
    "contact.form.subjectOther": "Other",
    "contact.form.message": "Your Message",
    "contact.form.messagePlaceholder": "Write your message here...",
    "contact.form.send": "Send Message",
    "contact.form.sending": "Sending...",
    "contact.form.success": "Message Sent Successfully!",
    "contact.form.successDesc": "We'll contact you within 24 hours",
    "contact.info.title": "Contact Information",
    "contact.info.phone": "Phone",
    "contact.info.email": "Email",
    "contact.info.hours": "Working Hours",
    "contact.info.hoursValue": "Sat - Thu: 9:00 AM - 4:00 PM",
    "contact.info.location": "Location",
    "contact.info.address": "Gaza - Palestine",
    "contact.info.followUs": "Follow Us",
    "contact.support.title": "Instant Support",
    "contact.support.desc": "Our support team is available during working hours for instant inquiries",
    "contact.support.whatsapp": "WhatsApp Support",
    "contact.support.zoom": "Zoom Consultation",
    "contact.support.zoomDesc": "Book a free consultation",
    "contact.map.title": "Our Location",

    // Courses Page
    "courses.badge": "Learn & Grow",
    "courses.title": "Our Training Courses",
    "courses.description":
      "Discover specialized training courses designed to develop your skills and enhance your professional capabilities",
    "courses.registerNow": "Register Now",
    "courses.enrollNow": "Register Now",
    "courses.trainees": "trainees",
    "courses.whyChoose": "Why Choose Our Courses",
    "courses.updatedContent": "Updated Content",
    "courses.updatedContentDesc": "Continuously updated training content keeping up with developments",
    "courses.expertTrainers": "Expert Trainers",
    "courses.expertTrainersDesc": "Certified trainers with practical experience",
    "courses.certifiedCredentials": "Certified Credentials",
    "courses.certifiedCredentialsDesc": "Get a certified certificate upon successful completion",
    "courses.flexibleLearning": "Flexible Learning",
    "courses.flexibleLearningDesc": "Learn at the time and place that suits you",
    "courses.ctaTitle": "Start Your Learning Journey Today",
    "courses.ctaDesc": "Enroll now in one of our training courses and start achieving your professional goals",

    // Register Page
    "register.badge": "Course Registration",
    "register.title": "Register Now",
    "register.description": "Join our professional training courses and start your journey towards success",
    "register.formTitle": "Registration Form",
    "register.personal": "Personal Information",
    "register.fullName": "Full Name",
    "register.fullNamePlaceholder": "Enter your full name",
    "register.email": "Email Address (Optional)",
    "register.phone": "Phone Number",
    "register.address": "Address",
    "register.selectAddress": "Select your area",
    "register.courseSelection": "Course Selection",
    "register.selectCourse": "Select Course",
    "register.chooseCourse": "Choose a course",
    "register.experienceLevel": "Experience Level",
    "register.selectLevel": "Select your level",
    "register.beginner": "Beginner",
    "register.intermediate": "Intermediate",
    "register.advanced": "Advanced",
    "register.notes": "Additional Notes",
    "register.notesPlaceholder": "Tell us about your goals or any questions you have...",
    "register.submit": "Submit Registration",
    "register.submitting": "Submitting...",
    "register.successTitle": "Registration Successful!",
    "register.successDesc":
      "Thank you for registering. Our team will contact you within 24 hours to confirm your enrollment.",
    "register.registerAnother": "Register for Another Course",
    "register.startJourney": "Start Your Journey",
    "register.joinProfessionals": "Join 1000+ professionals who trusted us",
    "register.whyChoose": "Why Choose Us?",
    "register.benefit1": "Expert certified trainers",
    "register.benefit2": "Practical hands-on training",
    "register.benefit3": "Certified certificates",
    "register.benefit4": "Continuous support",
    "register.benefit5": "Flexible schedules",
    "register.needHelp": "Need Help?",
    "register.helpDesc": "Contact us for any questions about our courses",

    // About Page
    "aboutPage.badge": "About Us",
    "aboutPage.title": "About Bidaya",
    "aboutPage.description1":
      'Be where the world is heading! Take your digital business to the top with the best digital marketing company in Palestine. "Bidaya" is a leading company that has exceeded expectations as a traditional advertising agency to become a source of progress and development in all digital fields.',
    "aboutPage.description2":
      "We are a team of digital marketing and training specialists, working passionately to help companies and individuals achieve their goals and develop their skills. We provide integrated solutions including digital marketing, brand identity design, social media management, and specialized training programs.",
    "aboutPage.motto": "Together we dream, build, lead, achieve",
    "aboutPage.mottoSub": "Together we reach the success you deserve",
    "aboutPage.valuesTitle": "Our Values",
    "aboutPage.vision": "Vision",
    "aboutPage.visionDesc":
      "To be the strategic partner of choice for businesses on their journey towards digital transformation and sustainable growth",
    "aboutPage.mission": "Mission",
    "aboutPage.missionDesc":
      "To provide innovative marketing and training solutions that help companies achieve their goals and enhance their presence in the digital market",
    "aboutPage.quality": "Quality",
    "aboutPage.qualityDesc":
      "We are committed to the highest quality standards in all our services, consulting, and training programs",
    "aboutPage.teamwork": "Teamwork",
    "aboutPage.teamworkDesc":
      "We believe in the power of teams and work together to achieve the best results for our clients",
    "aboutPage.innovation": "Innovation",
    "aboutPage.innovationDesc":
      "We always seek innovative solutions and new ideas to help our clients stand out from competitors",
    "aboutPage.growth": "Continuous Growth",
    "aboutPage.growthDesc":
      "We strive for continuous development and keeping up with the latest technologies and trends in digital marketing",
    "aboutPage.teamTitle": "Our Team",
    "aboutPage.teamDesc":
      "A group of specialists and experts working together to provide the best services to our clients",
    "aboutPage.ceo": "CEO",
    "aboutPage.marketingDirector": "Marketing Director",
    "aboutPage.trainingDirector": "Training Director",
    "aboutPage.designDirector": "Design Director",
    "aboutPage.cta": "Want to Work With Us?",
    "aboutPage.ctaDesc": "Contact us today and let us help you achieve your goals",
    "aboutPage.ctaButton": "Contact Us",

    // Services Page
    "servicesPage.badge": "What We Offer",
    "servicesPage.title": "Our Services",
    "servicesPage.description":
      "A comprehensive range of digital and marketing services to help you achieve your goals and grow your business",
    "servicesPage.requestService": "Request Service",
    "servicesPage.ctaTitle": "Can't Find the Service You're Looking For?",
    "servicesPage.ctaDesc":
      "Contact us and tell us your needs, and we'll provide a customized solution for your requirements",
    "servicesPage.ctaButton": "Contact Us",

    // Privacy Page
    "privacy.badge": "Legal",
    "privacy.title": "Privacy",
    "privacy.titleHighlight": "Policy",
    "privacy.description":
      "This privacy policy explains how Bidaya handles personal data we collect from our customers and service users.",
    "privacy.lastUpdated": "Last Updated: January 1, 2025",
    "privacy.collection": "Data Collection",
    "privacy.usage": "Information Usage",
    "privacy.protection": "Data Protection",
    "privacy.rights": "Your Rights",
    "privacy.notice": "Important Notice",
    "privacy.noticeDesc":
      "We do not collect any sensitive data without your explicit consent, and you can always request deletion of your personal data. To contact us regarding any privacy inquiry, please email us at: bidaya.start93@gmail.com",

    // Terms Page
    "terms.badge": "Legal",
    "terms.title": "Terms",
    "terms.titleHighlight": "and Conditions",
    "terms.description":
      "Please read these terms and conditions carefully before using our services. By using our website or services, you agree to these terms.",
    "terms.lastUpdated": "Last Updated: January 1, 2025",
    "terms.questions": "Questions About Our Terms?",
    "terms.questionsDesc": "If you have any questions about these Terms and Conditions, please contact us at:",

    // Common
    "common.loading": "Loading...",
    "common.error": "An error occurred",
    "common.back": "Back",
    "common.next": "Next",
    "common.submit": "Submit",
    "common.required": "Required",
  },
  ar: {
    // Navigation
    "nav.home": "الرئيسية",
    "nav.about": "من نحن",
    "nav.services": "خدماتنا",
    "nav.courses": "الدورات",
    "nav.contact": "تواصل معنا",
    "nav.getStarted": "ابدأ الآن",
    "nav.register": "سجل الآن",

    // Hero
    "hero.badge": "نحو مستقبل رقمي أفضل",
    "hero.welcome": "مرحباً بكم في",
    "hero.tagline": "كن حيث يتجه العالم",
    "hero.description":
      "كأفضل شركة تسويق رقمي في فلسطين، نساعد الشركات على المنافسة والنمو من خلال حلول التسويق الرقمي المبتكرة وبرامج التدريب المهنية.",
    "hero.ourServices": "خدماتنا",
    "hero.clients": "عميل سعيد",
    "hero.projects": "مشروع",
    "hero.years": "سنوات",
    "hero.growth": "معدل النمو",
    "hero.trainees": "متدرب",
    "hero.coursesCount": "دورة",
    "hero.excellence": "التميز الرقمي",
    "hero.solutions": "حلول مبتكرة",

    // About
    "about.badge": "من نحن",
    "about.title": "عن بداية",
    "about.description":
      'كن حيث يتجه العالم! ارتقِ بأعمالك الرقمية إلى القمة مع أفضل شركة تسويق رقمي في فلسطين. "بداية" هي شركة رائدة تجاوزت التوقعات كوكالة إعلانية تقليدية لتصبح مصدرًا للتقدم والتطور في جميع المجالات الرقمية.',
    "about.motto": "معًا نحلم، نبني، نقود، ننجز",
    "about.mottoSub": "معًا نصل للنجاح الذي تستحقه",
    "about.learnMore": "اعرف المزيد",
    "about.ourVision": "رؤيتنا",
    "about.ourVisionDesc":
      "أن نكون الشريك الاستراتيجي المفضل للشركات في رحلتها نحو التحول الرقمي والنمو المستدام. نهدف إلى تمكين الشركات والأفراد بحلول تسويقية مبتكرة وبرامج تدريبية احترافية تقود إلى النجاح.",
    "about.yearsExp": "سنوات خبرة",

    // Portfolio
    "portfolio.badge": "أعمالنا",
    "portfolio.title": "مشاريع مميزة",
    "portfolio.description": "لمحة عن أحدث أعمالنا ومشاريعنا الناجحة",

    // Services
    "services.badge": "ما نقدمه",
    "services.title": "خدماتنا",
    "services.description": "مجموعة شاملة من الخدمات الرقمية لمساعدتك على تحقيق أهدافك",
    "services.allServices": "جميع الخدمات",
    "services.learnMore": "اعرف المزيد",
    "services.requestService": "اطلب الخدمة",
    "services.digitalMarketing": "التسويق الرقمي",
    "services.digitalMarketingDesc": "استراتيجيات تسويقية مبتكرة لتعزيز حضورك الرقمي وزيادة المبيعات",
    "services.brandIdentity": "الهوية البصرية",
    "services.brandIdentityDesc": "هويات بصرية احترافية تعكس قيم علامتك التجارية",
    "services.webDev": "تطوير المواقع",
    "services.webDevDesc": "مواقع حديثة وسريعة متوافقة مع جميع الأجهزة",
    "services.adCampaigns": "الحملات الإعلانية",
    "services.adCampaignsDesc": "إدارة وتحسين حملاتك الإعلانية لأفضل عائد استثمار",
    "services.socialMedia": "السوشيال ميديا",
    "services.socialMediaDesc": "إدارة احترافية لحساباتك على وسائل التواصل الاجتماعي",
    "services.consulting": "الاستشارات والتدريب",
    "services.consultingDesc": "برامج استشارية وتدريبية متخصصة لتطوير فريقك",
    "services.visualContent": "إنتاج المحتوى المرئي",
    "services.visualContentDesc": "فيديوهات وصور احترافية لتعزيز علامتك التجارية",
    "services.seo": "تحسين محركات البحث",
    "services.seoDesc": "تحسين ظهور موقعك في نتائج البحث لجذب المزيد من الزوار",
    "services.emailMarketing": "التسويق بالبريد الإلكتروني",
    "services.emailMarketingDesc": "حملات بريدية فعالة للتواصل مع عملائك وزيادة المبيعات",

    // Stats
    "stats.title": "إنجازاتنا",
    "stats.clients": "عميل سعيد",
    "stats.projects": "مشروع مكتمل",
    "stats.courses": "دورة تدريبية",
    "stats.years": "سنوات خبرة",

    // CTA
    "cta.badge": "ابدأ رحلتك",
    "cta.title": "مستعد للبدء؟",
    "cta.description": "انضم إلينا اليوم واستفد من خبرتنا في التسويق الرقمي والتدريب لتحقيق أهدافك وتنمية أعمالك",
    "cta.getStarted": "سجل الآن",
    "cta.ourServices": "خدماتنا",
    "cta.callUs": "اتصل بنا",
    "cta.emailUs": "راسلنا",

    // Footer
    "footer.description":
      "كن حيث يتجه العالم. نساعد الشركات على المنافسة والنمو من خلال التسويق الرقمي المبتكر والتدريب المهني.",
    "footer.quickLinks": "روابط سريعة",
    "footer.mainCourses": "الدورات الرئيسية",
    "footer.contactUs": "تواصل معنا",
    "footer.rights": "جميع الحقوق محفوظة.",
    "footer.privacy": "سياسة الخصوصية",
    "footer.terms": "الشروط والأحكام",

    // Contact Page
    "contact.badge": "تواصل معنا",
    "contact.title": "تواصل معنا",
    "contact.description": "نحن هنا للإجابة على أسئلتك ومساعدتك في تحقيق أهدافك",
    "contact.form.title": "أرسل لنا رسالة",
    "contact.form.name": "الاسم الكامل",
    "contact.form.namePlaceholder": "أدخل اسمك الكامل",
    "contact.form.email": "البريد الإلكتروني",
    "contact.form.emailPlaceholder": "example@email.com",
    "contact.form.phone": "رقم الهاتف",
    "contact.form.phonePlaceholder": "+970 xxx xxx xxx",
    "contact.form.subject": "الموضوع",
    "contact.form.subjectPlaceholder": "اختر موضوعاً",
    "contact.form.subjectConsulting": "استشارة تدريبية",
    "contact.form.subjectCourse": "استفسار عن دورة",
    "contact.form.subjectService": "طلب خدمة تسويقية",
    "contact.form.subjectPartnership": "شراكة تجارية",
    "contact.form.subjectOther": "أخرى",
    "contact.form.message": "رسالتك",
    "contact.form.messagePlaceholder": "اكتب رسالتك هنا...",
    "contact.form.send": "إرسال الرسالة",
    "contact.form.sending": "جاري الإرسال...",
    "contact.form.success": "تم إرسال الرسالة بنجاح!",
    "contact.form.successDesc": "سنتواصل معك خلال 24 ساعة",
    "contact.info.title": "معلومات التواصل",
    "contact.info.phone": "الهاتف",
    "contact.info.email": "البريد الإلكتروني",
    "contact.info.hours": "ساعات العمل",
    "contact.info.hoursValue": "السبت - الخميس: 9:00 ص - 4:00 م",
    "contact.info.location": "الموقع",
    "contact.info.address": "غزة - فلسطين",
    "contact.info.followUs": "تابعنا",
    "contact.support.title": "الدعم الفوري",
    "contact.support.desc": "فريق الدعم متاح خلال ساعات العمل للاستفسارات الفورية",
    "contact.support.whatsapp": "دعم واتساب",
    "contact.support.zoom": "استشارة زووم",
    "contact.support.zoomDesc": "احجز استشارة مجانية",
    "contact.map.title": "موقعنا",

    // Courses Page
    "courses.badge": "تعلم وتطور",
    "courses.title": "دوراتنا التدريبية",
    "courses.description": "اكتشف دورات تدريبية متخصصة مصممة لتطوير مهاراتك وتعزيز قدراتك المهنية",
    "courses.registerNow": "سجل الآن",
    "courses.enrollNow": "سجل الآن",
    "courses.trainees": "متدرب",
    "courses.whyChoose": "لماذا تختار دوراتنا",
    "courses.updatedContent": "محتوى محدث",
    "courses.updatedContentDesc": "محتوى تدريبي محدث باستمرار يواكب التطورات",
    "courses.expertTrainers": "مدربون خبراء",
    "courses.expertTrainersDesc": "مدربون معتمدون ذوو خبرة عملية",
    "courses.certifiedCredentials": "شهادات معتمدة",
    "courses.certifiedCredentialsDesc": "احصل على شهادة معتمدة عند إتمام الدورة بنجاح",
    "courses.flexibleLearning": "تعلم مرن",
    "courses.flexibleLearningDesc": "تعلم في الوقت والمكان الذي يناسبك",
    "courses.ctaTitle": "ابدأ رحلة التعلم اليوم",
    "courses.ctaDesc": "سجل الآن في إحدى دوراتنا التدريبية وابدأ تحقيق أهدافك المهنية",

    // Register Page
    "register.badge": "تسجيل في الدورات",
    "register.title": "سجل الآن",
    "register.description": "انضم إلى دوراتنا التدريبية المهنية وابدأ رحلتك نحو النجاح",
    "register.formTitle": "نموذج التسجيل",
    "register.personal": "المعلومات الشخصية",
    "register.fullName": "الاسم الكامل",
    "register.fullNamePlaceholder": "أدخل اسمك الكامل",
    "register.email": "البريد الإلكتروني (اختياري)",
    "register.phone": "رقم الهاتف",
    "register.address": "العنوان",
    "register.selectAddress": "اختر منطقتك",
    "register.courseSelection": "اختيار الدورة",
    "register.selectCourse": "اختر الدورة",
    "register.chooseCourse": "اختر دورة",
    "register.experienceLevel": "مستوى الخبرة",
    "register.selectLevel": "اختر مستواك",
    "register.beginner": "مبتدئ",
    "register.intermediate": "متوسط",
    "register.advanced": "متقدم",
    "register.notes": "ملاحظات إضافية",
    "register.notesPlaceholder": "أخبرنا عن أهدافك أو أي أسئلة لديك...",
    "register.submit": "إرسال التسجيل",
    "register.submitting": "جاري الإرسال...",
    "register.successTitle": "تم التسجيل بنجاح!",
    "register.successDesc": "شكراً لتسجيلك. سيتواصل معك فريقنا خلال 24 ساعة لتأكيد التحاقك.",
    "register.registerAnother": "سجل في دورة أخرى",
    "register.startJourney": "ابدأ رحلتك",
    "register.joinProfessionals": "انضم إلى أكثر من 1000 محترف وثقوا بنا",
    "register.whyChoose": "لماذا تختارنا؟",
    "register.benefit1": "مدربون خبراء معتمدون",
    "register.benefit2": "تدريب عملي تطبيقي",
    "register.benefit3": "شهادات معتمدة",
    "register.benefit4": "دعم مستمر",
    "register.benefit5": "جداول مرنة",
    "register.needHelp": "تحتاج مساعدة؟",
    "register.helpDesc": "تواصل معنا لأي استفسار عن دوراتنا",

    // About Page
    "aboutPage.badge": "من نحن",
    "aboutPage.title": "عن بداية",
    "aboutPage.description1":
      'كن حيث يتجه العالم! ارتقِ بأعمالك الرقمية إلى القمة مع أفضل شركة تسويق رقمي في فلسطين. "بداية" هي شركة رائدة تجاوزت التوقعات كوكالة إعلانية تقليدية لتصبح مصدرًا للتقدم والتطور في جميع المجالات الرقمية.',
    "aboutPage.description2":
      "نحن فريق من المتخصصين في التسويق الرقمي والتدريب، نعمل بشغف لمساعدة الشركات والأفراد على تحقيق أهدافهم وتطوير مهاراتهم. نقدم حلولاً متكاملة تشمل التسويق الرقمي وتصميم الهوية البصرية وإدارة وسائل التواصل الاجتماعي وبرامج التدريب المتخصصة.",
    "aboutPage.motto": "معًا نحلم، نبني، نقود، ننجز",
    "aboutPage.mottoSub": "معًا نصل للنجاح الذي تستحقه",
    "aboutPage.valuesTitle": "قيمنا",
    "aboutPage.vision": "الرؤية",
    "aboutPage.visionDesc": "أن نكون الشريك الاستراتيجي المفضل للشركات في رحلتها نحو التحول الرقمي والنمو المستدام",
    "aboutPage.mission": "الرسالة",
    "aboutPage.missionDesc":
      "تقديم حلول تسويقية وتدريبية مبتكرة تساعد الشركات على تحقيق أهدافها وتعزيز حضورها في السوق الرقمي",
    "aboutPage.quality": "الجودة",
    "aboutPage.qualityDesc": "نلتزم بأعلى معايير الجودة في جميع خدماتنا واستشاراتنا وبرامجنا التدريبية",
    "aboutPage.teamwork": "العمل الجماعي",
    "aboutPage.teamworkDesc": "نؤمن بقوة الفريق ونعمل معاً لتحقيق أفضل النتائج لعملائنا",
    "aboutPage.innovation": "الابتكار",
    "aboutPage.innovationDesc": "نسعى دائماً لإيجاد حلول مبتكرة وأفكار جديدة تساعد عملائنا على التميز",
    "aboutPage.growth": "النمو المستمر",
    "aboutPage.growthDesc": "نسعى للتطوير المستمر ومواكبة أحدث التقنيات والاتجاهات في التسويق الرقمي",
    "aboutPage.teamTitle": "فريقنا",
    "aboutPage.teamDesc": "مجموعة من المتخصصين والخبراء يعملون معاً لتقديم أفضل الخدمات لعملائنا",
    "aboutPage.ceo": "المدير التنفيذي",
    "aboutPage.marketingDirector": "مدير التسويق",
    "aboutPage.trainingDirector": "مدير التدريب",
    "aboutPage.designDirector": "مدير التصميم",
    "aboutPage.cta": "تريد العمل معنا؟",
    "aboutPage.ctaDesc": "تواصل معنا اليوم ودعنا نساعدك على تحقيق أهدافك",
    "aboutPage.ctaButton": "تواصل معنا",

    // Services Page
    "servicesPage.badge": "ما نقدمه",
    "servicesPage.title": "خدماتنا",
    "servicesPage.description": "مجموعة شاملة من الخدمات الرقمية والتسويقية لمساعدتك على تحقيق أهدافك وتنمية أعمالك",
    "servicesPage.requestService": "اطلب الخدمة",
    "servicesPage.ctaTitle": "لا تجد الخدمة التي تبحث عنها؟",
    "servicesPage.ctaDesc": "تواصل معنا وأخبرنا باحتياجاتك وسنقدم لك حلاً مخصصاً لمتطلباتك",
    "servicesPage.ctaButton": "تواصل معنا",

    // Privacy Page
    "privacy.badge": "قانوني",
    "privacy.title": "سياسة",
    "privacy.titleHighlight": "الخصوصية",
    "privacy.description":
      "توضح سياسة الخصوصية هذه كيفية تعامل بداية مع البيانات الشخصية التي نجمعها من عملائنا ومستخدمي خدماتنا.",
    "privacy.lastUpdated": "آخر تحديث: 1 يناير 2025",
    "privacy.collection": "جمع البيانات",
    "privacy.usage": "استخدام المعلومات",
    "privacy.protection": "حماية البيانات",
    "privacy.rights": "حقوقك",
    "privacy.notice": "ملاحظة مهمة",
    "privacy.noticeDesc":
      "نحن لا نجمع أي بيانات حساسة دون موافقتك الصريحة، ويمكنك دائماً طلب حذف بياناتك الشخصية. للتواصل معنا بشأن أي استفسار يتعلق بالخصوصية، يرجى مراسلتنا على: bidaya.start93@gmail.com",

    // Terms Page
    "terms.badge": "قانوني",
    "terms.title": "الشروط",
    "terms.titleHighlight": "والأحكام",
    "terms.description":
      "يرجى قراءة هذه الشروط والأحكام بعناية قبل استخدام خدماتنا. باستخدامك لموقعنا أو خدماتنا، فإنك توافق على هذه الشروط.",
    "terms.lastUpdated": "آخر تحديث: 1 يناير 2025",
    "terms.questions": "أسئلة حول الشروط؟",
    "terms.questionsDesc": "إذا كان لديك أي أسئلة حول هذه الشروط والأحكام، يرجى التواصل معنا على:",

    // Common
    "common.loading": "جاري التحميل...",
    "common.error": "حدث خطأ",
    "common.back": "رجوع",
    "common.next": "التالي",
    "common.submit": "إرسال",
    "common.required": "مطلوب",
  },
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>("en")

  useEffect(() => {
    const saved = localStorage.getItem("language") as Language
    if (saved && (saved === "en" || saved === "ar")) {
      setLanguageState(saved)
    }
  }, [])

  useEffect(() => {
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr"
    document.documentElement.lang = language
    localStorage.setItem("language", language)
  }, [language])

  const setLanguage = (lang: Language) => {
    setLanguageState(lang)
  }

  const toggleLanguage = () => {
    setLanguageState((prev) => (prev === "en" ? "ar" : "en"))
  }

  const t = (key: string): string => {
    return translations[language][key] || key
  }

  const dir = language === "ar" ? "rtl" : "ltr"

  return (
    <LanguageContext.Provider value={{ language, setLanguage, toggleLanguage, t, dir }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider")
  }
  return context
}
