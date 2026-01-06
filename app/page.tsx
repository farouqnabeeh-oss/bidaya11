import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { BackToTop } from "@/components/back-to-top"
import { WhatsAppButton } from "@/components/whatsapp-button"
import { HeroSection } from "@/components/sections/hero-section"
import { AboutSection } from "@/components/sections/about-section"
import { PortfolioSection } from "@/components/sections/portfolio-section"
import { ServicesSection } from "@/components/sections/services-section"
import { StatsSection } from "@/components/sections/stats-section"
import { CTASection } from "@/components/sections/cta-section"

export default function HomePage() {
  return (
    <main className="overflow-hidden">
      <Header />
      <HeroSection />
      <AboutSection />
      <StatsSection />
      <PortfolioSection />
      <ServicesSection />
      <CTASection />
      <Footer />
      <BackToTop />
      <WhatsAppButton />
    </main>
  )
}
