"use client"

import Link from "next/link"
import { Instagram, Facebook, Github } from "lucide-react"
import { ThemeToggle } from "./theme-toggle"
import { motion } from "framer-motion"
import Logo from "./logo"
import useDisableRightClick from "./useDisableRightClick"

const socialLinks = [
  {
    label: "Instagram — @_khalil_mokran_officiel_",
    href: "https://www.instagram.com/_khalil_mokran_officiel_/",
    Icon: Instagram,
  },
  {
    label: "Instagram — @k_mokran_officiel",
    href: "https://www.instagram.com/k_mokran_officiel/",
    Icon: Instagram,
  },
  {
    label: "Facebook — khalilx0x01_fb",
    href: "https://www.facebook.com/khalilx0x01_fb",
    Icon: Facebook,
  },
  {
    label: "GitHub — khalilx0x01",
    href: "https://github.com/khalilx0x01",
    Icon: Github,
  },
]

export default function Footer() {
  useDisableRightClick()

  return (
    <motion.footer
      className="border-t border-border bg-background px-4 py-12 md:px-8"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 md:grid-cols-4">
        <motion.div
          className="md:col-span-2"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="mb-4 flex items-center gap-3">
            <Link href="/" aria-label="Khalil Mokran — MOH PRODUCTION home" className="inline-flex items-center">
              <Logo className="h-7 md:h-8" />
            </Link>
          </div>
          <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.24em] text-muted-foreground">
            Photojournalism · Film · Digital Forensics
          </p>
          <p className="mb-6 max-w-md text-sm leading-relaxed text-muted-foreground">
            Independent visual stories and evidence-led digital investigations by Khalil Mokran (
            <span lang="ar" dir="rtl" style={{ fontFamily: "var(--font-arabic)" }}>
              الخليل مقرن
            </span>
            ).
          </p>

          <div className="flex items-center gap-2">
            {socialLinks.map(({ label, href, Icon }) => (
              <motion.a
                key={label}
                href={href}
                aria-label={label}
                title={label}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary text-foreground transition-colors hover:bg-secondary/70"
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.95 }}
              >
                <Icon size={18} aria-hidden="true" />
              </motion.a>
            ))}
            <ThemeToggle />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h3 className="section-title mb-4 text-2xl">Quick Links</h3>
          <ul className="flex flex-col gap-2.5">
            <li>
              <Link href="/showcase" className="text-sm text-muted-foreground transition-colors hover:text-primary">
                Showcase
              </Link>
            </li>
            <li>
              <Link href="/about" className="text-sm text-muted-foreground transition-colors hover:text-primary">
                About
              </Link>
            </li>
            <li>
              <Link href="/contact" className="text-sm text-muted-foreground transition-colors hover:text-primary">
                Contact
              </Link>
            </li>
          </ul>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h3 className="section-title mb-4 text-2xl">Contact</h3>
          <div className="flex flex-col gap-3 text-sm text-muted-foreground">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-foreground/70">Email</p>
              <a href="mailto:me@khaliil.pro" className="mt-1 inline-block transition-colors hover:text-primary">
                me@khaliil.pro
              </a>
            </div>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-foreground/70">Availability</p>
              <p className="mt-1">Worldwide · Remote &amp; field</p>
            </div>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-foreground/70">Instagram</p>
              <a
                href="https://www.instagram.com/_khalil_mokran_officiel_/"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-block transition-colors hover:text-primary"
              >
                @_khalil_mokran_officiel_
              </a>
              <br />
              <a
                href="https://www.instagram.com/k_mokran_officiel/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block transition-colors hover:text-primary"
              >
                @k_mokran_officiel
              </a>
            </div>
          </div>
        </motion.div>
      </div>

      <div className="mx-auto mt-12 border-t border-border pt-8">
        <motion.p
          className="text-center text-xs text-muted-foreground sm:text-sm"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          © {new Date().getFullYear()}{" "}
          <Link
            href="https://github.com/khalilx0x01"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-primary"
          >
            Khalil Mokran
          </Link>
          {" · "}MOH PRODUCTION. All rights reserved.
        </motion.p>
      </div>
    </motion.footer>
  )
}
