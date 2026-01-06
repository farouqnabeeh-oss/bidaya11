"use client"

import Link from "next/link"
import Image from "next/image"
import { useState, useEffect } from "react"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ThemeToggle } from "@/components/theme-toggle"
import { LanguageToggle } from "@/components/language-toggle"
import { useLanguage } from "@/components/language-provider"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const { t } = useLanguage()

  const navLinks = [
    { href: "/", label: t("nav.home") },
    { href: "/about", label: t("nav.about") },
    { href: "/services", label: t("nav.services") },
    { href: "/courses", label: t("nav.courses") },
    { href: "/contact", label: t("nav.contact") },
  ]

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled ? "bg-background/95 backdrop-blur-xl shadow-lg shadow-primary/5 py-2" : "bg-transparent py-4"
      }`}
    >
      <nav className="container mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="relative w-12 h-12 transition-transform duration-300 group-hover:scale-110">
            <Image src="/images/image.png" alt="Bidaya Logo" fill className="object-contain" />
          </div>
          <div className="hidden sm:block">
            <span className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">Bidaya</span>
            <span className="block text-xs text-muted-foreground">Consulting & Training</span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-1">
          {navLinks.map((link, index) => (
            <Link
              key={link.href}
              href={link.href}
              className="relative px-4 py-2 text-foreground/80 hover:text-foreground transition-all font-medium group"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <span className="relative z-10">{link.label}</span>
              <span className="absolute inset-0 bg-primary/10 rounded-lg scale-0 group-hover:scale-100 transition-transform duration-300" />
              <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-primary group-hover:w-3/4 transition-all duration-300" />
            </Link>
          ))}
        </div>

        {/* Actions */}
        <div className="hidden lg:flex items-center gap-2">
          <LanguageToggle />
          <ThemeToggle />
          <Button
            asChild
            className="bg-primary hover:bg-primary/90 text-primary-foreground relative overflow-hidden group glow-primary-hover transition-all duration-300 btn-shine"
          >
            <Link href="/register">
              <span className="relative z-10">{t("nav.register")}</span>
            </Link>
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <div className="flex lg:hidden items-center gap-2">
          <LanguageToggle />
          <ThemeToggle />
          <button
            className="p-2 rounded-lg hover:bg-muted transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            <div className="relative w-6 h-6">
              <Menu
                size={24}
                className={`absolute inset-0 transition-all duration-300 ${isMenuOpen ? "opacity-0 rotate-90" : "opacity-100 rotate-0"}`}
              />
              <X
                size={24}
                className={`absolute inset-0 transition-all duration-300 ${isMenuOpen ? "opacity-100 rotate-0" : "opacity-0 -rotate-90"}`}
              />
            </div>
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden absolute top-full left-0 right-0 bg-background/98 backdrop-blur-xl border-t border-border overflow-hidden transition-all duration-500 ${
          isMenuOpen ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="container mx-auto px-6 py-6 flex flex-col gap-2">
          {navLinks.map((link, index) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-foreground hover:text-primary hover:bg-muted/50 transition-all font-medium py-3 px-4 rounded-lg"
              onClick={() => setIsMenuOpen(false)}
              style={{
                animationDelay: `${index * 0.05}s`,
                animation: isMenuOpen ? "slide-in-left 0.3s ease-out forwards" : "none",
              }}
            >
              {link.label}
            </Link>
          ))}
          <div className="pt-4 mt-2 border-t border-border">
            <Button asChild className="w-full bg-primary hover:bg-primary/90">
              <Link href="/register" onClick={() => setIsMenuOpen(false)}>
                {t("nav.register")}
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </header>
  )
}
