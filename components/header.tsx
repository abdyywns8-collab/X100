"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, X } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import { ThemeToggle } from "./theme-toggle"
import { SoundToggle } from "./sound-toggle"
import { WorldSwitcher } from "./world-switcher"
import Logo from "./logo"

const navigation = [
  { name: "Home", href: "/" },
  { name: "Showcase", href: "/showcase" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
]

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [isVisible, setIsVisible] = useState(true)
  const [lastScrollY, setLastScrollY] = useState(0)
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY
      const isMobile = window.innerWidth < 768

      setIsScrolled(currentScrollY > 10)

      if (isMobile) {
        setIsVisible(!(currentScrollY > 20 && currentScrollY > lastScrollY))
      } else {
        setIsVisible(!(currentScrollY > lastScrollY && currentScrollY > 20))
      }

      setLastScrollY(currentScrollY)
    }

    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [lastScrollY])

  useEffect(() => {
    setIsMenuOpen(false)
  }, [pathname])

  useEffect(() => {
    if (!isMenuOpen) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsMenuOpen(false)
    }
    window.addEventListener("keydown", handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener("keydown", handleKeyDown)
    }
  }, [isMenuOpen])

  return (
    <>
      <header
        className={`fixed left-2 right-2 top-2 z-50 header-height transition-all duration-300 ${
          isScrolled ? "bg-background/90 backdrop-blur-md shadow-sm" : "bg-transparent"
        } ${!isVisible && !isMenuOpen ? "-translate-y-[80px]" : "translate-y-0"}`}
      >
      <div className="mx-auto h-full max-w-8xl px-3 sm:px-6">
        <div className="flex h-full items-center justify-between">
          <div className="flex min-w-0 flex-shrink-0 items-center">
            <Link
              href="/"
              aria-label="Khalil Mokran — MOH PRODUCTION home"
              className="flex h-10 items-center justify-center rounded-full bg-background/90 px-2.5 transition-colors sm:px-4"
            >
              <Logo priority className="h-[15px] sm:h-6 md:h-5 lg:h-7" />
            </Link>
          </div>

          <nav
            aria-label="Primary navigation"
            className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-8 rounded-full bg-background/90 p-3 text-2xl transition-colors md:flex"
          >
            {navigation.map((item) => {
              const isActive = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href))
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`px-1 py-2 text-sm transition-colors ${
                    isActive ? "border-b border-border font-medium text-primary" : "hover:text-primary/80"
                  } ${isScrolled || pathname !== "/" ? "text-foreground" : "text-primary"}`}
                >
                  {item.name}
                </Link>
              )
            })}
          </nav>

          <div className="flex flex-shrink-0 items-center gap-2">
            <WorldSwitcher variant="header" />
            <div className="hidden sm:block">
              <SoundToggle />
            </div>
            <div className="hidden md:block">
              <ThemeToggle />
            </div>

            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-background text-primary transition-colors md:hidden">
              <motion.button
                whileTap={{ scale: 0.95 }}
                type="button"
                className="p-2 text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                onClick={() => setIsMenuOpen(true)}
                aria-label="Open menu"
                aria-expanded={isMenuOpen}
                aria-controls="mobile-navigation"
                data-sound="soft"
              >
                <Menu className="h-6 w-6" aria-hidden="true" />
              </motion.button>
            </div>
          </div>
        </div>
      </div>
      </header>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            id="mobile-navigation"
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 300 }}
            className="fixed inset-0 z-[100] flex min-h-[100dvh] flex-col bg-background/95 backdrop-blur-2xl"
          >
            <div className="flex items-center justify-between p-4">
              <Link
                href="/"
                aria-label="Khalil Mokran — MOH PRODUCTION home"
                className="pl-2"
                onClick={() => setIsMenuOpen(false)}
              >
                <Logo className="h-6" />
              </Link>
              <motion.button
                whileTap={{ scale: 0.95 }}
                type="button"
                className="p-2 text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                onClick={() => setIsMenuOpen(false)}
                aria-label="Close menu"
                data-sound="soft"
              >
                <X className="h-6 w-6" aria-hidden="true" />
              </motion.button>
            </div>

            <nav aria-label="Mobile navigation" className="flex flex-1 flex-col items-center pt-24">
              {navigation.map((item, index) => {
                const isActive = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href))
                return (
                  <motion.div
                    key={item.name}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.08 + index * 0.05, duration: 0.35 }}
                  >
                    <Link
                      href={item.href}
                      aria-current={isActive ? "page" : undefined}
                      className={`block px-4 py-3 font-old-london text-3xl ${
                        isActive ? "font-medium text-primary" : "text-foreground hover:text-primary/80"
                      }`}
                      onClick={() => setIsMenuOpen(false)}
                    >
                      {item.name}
                    </Link>
                  </motion.div>
                )
              })}

              <div className="mt-8">
                <WorldSwitcher variant="menu" />
              </div>

              <div className="mt-4 flex items-center gap-3">
                <SoundToggle />
                <ThemeToggle />
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
