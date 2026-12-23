"use client"

import Image from "next/image"
import { Mail, MapPin, Instagram, Facebook, Github } from "lucide-react"
import { ContactForm } from "@/components/contact-form"
import { motion } from "framer-motion"
import FeaturedCollections from "@/components/featured-collections"
import AnimatedButton from "@/components/animated-button"
import { ArrowRight } from "lucide-react"


export default function ContactPage() {
  return (
    <div className="min-h-screen">
      {/* Spacer for header
      <div className="header-height"></div> */}

       {/* Hero Section */}
      <section className="relative h-[50vh] w-full">
        <Image
          src="/new zealand/new-zealand-17.jpg?height=800&width=1920"
          alt="Documentary photography by Khalil Mokran"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/50" />
        <motion.div
          className="absolute inset-0 flex flex-col justify-center items-center text-center p-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-4xl md:text-5xl text-white mb-4">Contact</h1>
          <p className="text-white/90 text-lg max-w-2xl">Editorial assignments, film, and forensic engagements.</p>
        </motion.div>
      </section>

      {/* Contact Section */}
      <section className="mx-auto mt-6 max-w-7xl px-4 py-10 md:mt-20 md:px-8 md:py-16">
        <div className="grid md:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="mb-6 text-4xl md:text-5xl">Get in Touch</h2>
            <p className="text-primary/60 mb-8 max-w-md">
              For editorial commissions, documentary projects, brand work, or forensic engagements, reach me directly
              through the details below.
            </p>

            <motion.div
              className="space-y-6 mb-8"
              initial="hidden"
              animate="visible"
              variants={{
                hidden: { opacity: 0 },
                visible: {
                  opacity: 1,
                  transition: {
                    staggerChildren: 0.1,
                    delayChildren: 0.3,
                  },
                },
              }}
            >
              {[
                {
                  icon: <Mail className="text-primary mt-1" size={20} />,
                  title: "Email",
                  content: "me@khaliil.pro",
                  href: "mailto:me@khaliil.pro",
                },
                {
                  icon: <MapPin className="text-primary mt-1" size={20} />,
                  title: "Availability",
                  content: "Worldwide · Remote & field",
                },
              ].map((item) => (
                <motion.div
                  key={item.title}
                  className="flex items-start gap-4"
                  variants={{
                    hidden: { opacity: 0, y: 20 },
                    visible: { opacity: 1, y: 0 },
                  }}
                >
                  {item.icon}
                  <div>
                    <h3 className="font-medium">{item.title}</h3>
                    {item.href ? (
                      <a href={item.href} className="text-primary/60">{item.content}</a>
                    ) : (
                      <p className="text-primary/60">{item.content}</p>
                    )}
                  </div>
                </motion.div>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
            >
              <h3 className="text-xl mb-4">Follow &amp; Connect</h3>
              <div className="flex flex-wrap gap-1">
                {[
                  {
                    icon: <Instagram size={24} />,
                    label: "Instagram — @_khalil_mokran_officiel_",
                    href: "https://www.instagram.com/_khalil_mokran_officiel_/",
                  },
                  {
                    icon: <Instagram size={24} />,
                    label: "Instagram — @k_mokran_officiel",
                    href: "https://www.instagram.com/k_mokran_officiel/",
                  },
                  {
                    icon: <Facebook size={24} />,
                    label: "Facebook — khalilx0x01_fb",
                    href: "https://www.facebook.com/khalilx0x01_fb",
                  },
                  { icon: <Github size={24} />, label: "GitHub — khalilx0x01", href: "https://github.com/khalilx0x01" },
                ].map((item) => (
                  <motion.a
                    key={item.label}
                    href={item.href}
                    aria-label={item.label}
                    title={item.label}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 bg-primary-secondary rounded-full transition-colors"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {item.icon}
                  </motion.a>
                ))}
              </div>
              <ul className="mt-4 flex flex-col gap-1 text-sm text-primary/60">
                <li>
                  <a href="https://www.instagram.com/_khalil_mokran_officiel_/" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
                    @_khalil_mokran_officiel_
                  </a>
                </li>
                <li>
                  <a href="https://www.instagram.com/k_mokran_officiel/" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
                    @k_mokran_officiel
                  </a>
                </li>
              </ul>
            </motion.div>
          </motion.div>

          <motion.div
            className="rounded-2xl border border-border bg-card p-6 text-card-foreground shadow-sm sm:p-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h2 className="mb-6 text-2xl">Send a Message</h2>
            <ContactForm />
          </motion.div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="min-w-[90%] justify-self-center mr-4 ml-4 py-20 my-20 px-4 md:px-8 rounded-3xl border-[1px] border-border">
        <div className="max-w-5xl mx-auto">
          <motion.h2
            className="text-3xl text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            Frequently Asked Questions
          </motion.h2>

          <div className="space-y-8">
            {[
              {
                question: "What assignments do you take?",
                answer:
                  "Editorial and documentary photography, portrait and brand commissions, and short-form film. I work independently through MOH PRODUCTION.",
              },
              {
                question: "Can I license your photographs?",
                answer:
                  "Yes. Digital and print licensing is available for specific frames. Include the image title, intended use, and distribution in your message.",
              },
              {
                question: "Do you take forensic engagements?",
                answer:
                  "Yes. I work on incident response, malware analysis, and network or host forensics. Share the scope and constraints of the engagement by email.",
              },
              {
                question: "How should I get in touch?",
                answer:
                  "Use the form on this page or email me@khaliil.pro directly with the project outline, timeline, and intended use.",
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <h3 className="font-medium text-xl mb-2">{item.question}</h3>
                <p className="text-primary/60">{item.answer}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

        {/* Featured Collections */}
      <section className="mt-20 mb-20 py-20 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl mb-4">Featured Collections</h2>
            <p className="text-primary max-w-2xl mx-auto">
              Explore some of my most popular photography collections from around the world
            </p>
          </motion.div>
          <FeaturedCollections />
          <motion.div
            className="text-center mt-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <AnimatedButton href="/showcase" variant="primary" icon={<ArrowRight size={18} />}>
              View All Collections
            </AnimatedButton>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
