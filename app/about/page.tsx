"use client"

import Image from "next/image"
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Camera,
  Facebook,
  Fingerprint,
  Github,
  Instagram,
  Mail,
  ShieldCheck,
} from "lucide-react"
import { motion } from "framer-motion"
import AnimatedButton from "@/components/animated-button"

const socials = [
  {
    label: "Instagram — @_khalil_mokran_officiel_",
    handle: "@_khalil_mokran_officiel_",
    href: "https://www.instagram.com/_khalil_mokran_officiel_/",
    Icon: Instagram,
  },
  {
    label: "Instagram — @k_mokran_officiel",
    handle: "@k_mokran_officiel",
    href: "https://www.instagram.com/k_mokran_officiel/",
    Icon: Instagram,
  },
  {
    label: "Facebook — khalilx0x01_fb",
    handle: "khalilx0x01_fb",
    href: "https://www.facebook.com/khalilx0x01_fb",
    Icon: Facebook,
  },
  {
    label: "GitHub — khalilx0x01",
    handle: "khalilx0x01",
    href: "https://github.com/khalilx0x01",
    Icon: Github,
  },
]

const credentials = [
  {
    code: "GCFE",
    title: "GIAC Certified Forensic Examiner",
    description:
      "Windows forensic analysis, artefact recovery, and timeline reconstruction from volatile and persistent evidence.",
  },
  {
    code: "GNFA",
    title: "GIAC Network Forensic Analyst",
    description:
      "Network traffic analysis, intrusion detection, and the extraction of defensible evidence from packet data.",
  },
  {
    code: "GCIH",
    title: "GIAC Certified Incident Handler",
    description:
      "Incident response, scope assessment, containment, and coordinated recovery under active pressure.",
  },
]

const services = [
  {
    title: "Visual Storytelling",
    eyebrow: "Camera / Film",
    Icon: Camera,
    description:
      "Independent photojournalism and documentary filmmaking for editorial, cultural, and commercial stories.",
    items: ["Editorial & press assignments", "Documentary film & field production", "Portrait & brand imagery", "Colour grading & post-production"],
  },
  {
    title: "Digital Forensics",
    eyebrow: "DFIR / Malware",
    Icon: Fingerprint,
    description:
      "Advanced investigation of compromised systems, malicious code, and network activity with evidence-led reporting.",
    items: ["Incident response & triage", "Malware analysis & tradecraft", "Network & host forensics", "Timeline & root-cause reconstruction"],
  },
]

const fadeUp = {
  initial: { opacity: 0, y: 22 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
}

export default function AboutPage() {
  return (
    <div className="min-h-screen overflow-hidden">
      <section className="relative min-h-[78vh] w-full">
        <Image
          src="/gallery/framed-black-and-white.jpeg"
          alt="Black and white portrait of Khalil Mokran, photojournalist and digital forensics analyst."
          fill
          priority
          sizes="100vw"
          className="object-cover object-[50%_35%]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/75 via-background/20 to-background" />
        <div className="relative z-10 mx-auto flex min-h-[78vh] max-w-7xl flex-col justify-end px-4 pb-12 pt-28 sm:px-6 md:px-10 md:pb-16">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="mb-4 flex items-center gap-3">
              <span className="h-px w-8 bg-foreground/50" aria-hidden="true" />
              <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
                MOH PRODUCTION / Profile
              </p>
            </div>
            <h1 className="font-old-london text-5xl leading-[0.95] text-foreground sm:text-7xl md:text-8xl">
              Khalil Mokran
            </h1>
            <p
              lang="ar"
              dir="rtl"
              style={{ fontFamily: "var(--font-arabic)" }}
              className="mt-3 w-fit text-xl leading-relaxed text-foreground/75"
            >
              الخليل مقرن
            </p>
            <p className="mt-5 max-w-2xl text-balance text-lg leading-relaxed text-foreground/80 sm:text-xl">
              Independent Photojournalist &amp; Filmmaker. Advanced DFIR &amp; Malware Analyst.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:px-10 md:py-24">
        <div className="grid items-start gap-10 md:grid-cols-[0.85fr_1.15fr] md:gap-14">
          <motion.div
            {...fadeUp}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="relative order-2 aspect-[4/5] overflow-hidden rounded-2xl border border-border bg-muted md:order-1"
          >
            <Image
              src="/gallery/the-photographer.jpeg"
              alt="Khalil Mokran dressed in black with a camera on a stabiliser."
              fill
              sizes="(min-width: 768px) 40vw, 100vw"
              className="object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-background via-background/50 to-transparent p-4">
              <p className="font-mono text-[9px] uppercase tracking-[0.24em] text-muted-foreground">In the field</p>
              <p className="mt-1 font-old-london text-xl text-foreground">MOH PRODUCTION</p>
            </div>
          </motion.div>

          <motion.div
            {...fadeUp}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="order-1 md:order-2"
          >
            <div className="mb-4 flex items-center gap-3">
              <span className="h-px w-8 bg-foreground/40" aria-hidden="true" />
              <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">About me</p>
            </div>
            <h2 className="mb-6 text-balance font-old-london text-3xl leading-tight text-foreground sm:text-4xl md:text-5xl">
              Two disciplines. One standard of proof.
            </h2>

            <div className="flex flex-col gap-4 text-base leading-relaxed text-muted-foreground">
              <p>
                I&apos;m Khalil Mokran, an independent photojournalist and filmmaker with more than five years of
                experience documenting people, places, and the moments that define them. As an accredited press pass
                holder, I work in the field while the story is still unfolding.
              </p>
              <p>
                Alongside my visual work, I serve as an Advanced DFIR and Malware Analyst. I hold the GCFE, GNFA, and
                GCIH certifications, investigating intrusions, reconstructing timelines, and studying adversary
                tradecraft.
              </p>
              <p>
                Both practices depend on the same discipline: observe closely, verify what you see, and communicate
                with precision. Whether I&apos;m holding a camera or examining an intrusion, the objective is clarity
                under pressure.
              </p>
            </div>

            <ul className="mt-7 flex flex-wrap gap-2" aria-label="Credentials">
              {["5+ years in the field", "Accredited Press Pass", "GCFE", "GNFA", "GCIH"].map((item) => (
                <li
                  key={item}
                  className="rounded-full border border-border px-3 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-foreground/75"
                >
                  {item}
                </li>
              ))}
            </ul>

            <div className="mt-8 border-t border-border pt-6">
              <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.26em] text-muted-foreground">Contact</p>
              <a
                href="mailto:me@khaliil.pro"
                className="inline-flex items-center gap-2 text-sm font-medium text-foreground transition-colors hover:text-muted-foreground"
              >
                <Mail size={16} aria-hidden="true" />
                me@khaliil.pro
              </a>

              <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
                {socials.map(({ label, handle, href, Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="group inline-flex min-w-0 items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    <Icon size={15} className="shrink-0" aria-hidden="true" />
                    <span className="truncate">{handle}</span>
                    <ArrowUpRight
                      size={12}
                      className="shrink-0 opacity-0 transition-opacity group-hover:opacity-70"
                      aria-hidden="true"
                    />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="border-y border-border bg-secondary/30 py-16 md:py-24" aria-labelledby="practice-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-10">
          <motion.div {...fadeUp} transition={{ duration: 0.6 }} className="mb-10 max-w-2xl">
            <div className="mb-4 flex items-center gap-3">
              <span className="h-px w-8 bg-foreground/40" aria-hidden="true" />
              <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">Practice</p>
            </div>
            <h2 id="practice-heading" className="text-balance font-old-london text-3xl text-foreground sm:text-4xl md:text-5xl">
              What I do
            </h2>
          </motion.div>

          <div className="grid gap-4 md:grid-cols-2 md:gap-6">
            {services.map((service, index) => (
              <motion.article
                key={service.title}
                {...fadeUp}
                transition={{ duration: 0.6, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="rounded-2xl border border-border bg-card p-6 text-card-foreground sm:p-8"
              >
                <div className="mb-6 flex items-center justify-between gap-4">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-background">
                    <service.Icon size={19} aria-hidden="true" />
                  </span>
                  <span className="font-mono text-[9px] uppercase tracking-[0.24em] text-muted-foreground">
                    {service.eyebrow}
                  </span>
                </div>
                <h3 className="font-old-london text-2xl text-card-foreground sm:text-3xl">{service.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{service.description}</p>
                <ul className="mt-6 flex flex-col gap-2.5 border-t border-border pt-5">
                  {service.items.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm text-foreground/80">
                      <span className="mt-2 h-px w-4 shrink-0 bg-foreground/40" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:px-10 md:py-24" aria-labelledby="credentials-heading">
        <motion.div {...fadeUp} transition={{ duration: 0.6 }} className="mb-10 max-w-2xl">
          <div className="mb-4 flex items-center gap-3">
            <span className="h-px w-8 bg-foreground/40" aria-hidden="true" />
            <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">Certifications</p>
          </div>
          <h2 id="credentials-heading" className="text-balance font-old-london text-3xl text-foreground sm:text-4xl md:text-5xl">
            Verified credentials
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            Formal GIAC certifications in forensics and incident response, paired with an accredited press pass for
            field reporting.
          </p>
        </motion.div>

        <div className="grid gap-px overflow-hidden rounded-2xl border border-border bg-border md:grid-cols-3">
          {credentials.map((credential, index) => (
            <motion.article
              key={credential.code}
              {...fadeUp}
              transition={{ duration: 0.6, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col bg-background p-6 sm:p-7"
            >
              <div className="mb-5 flex items-center justify-between gap-3">
                <span className="font-mono text-2xl tracking-tight text-foreground">{credential.code}</span>
                <Award size={18} className="text-muted-foreground" aria-hidden="true" />
              </div>
              <h3 className="font-sans text-base font-medium leading-snug text-foreground">{credential.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{credential.description}</p>
            </motion.article>
          ))}
        </div>

        <motion.div
          {...fadeUp}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mt-6 flex items-start gap-4 rounded-2xl border border-border bg-secondary/40 p-5 sm:p-6"
        >
          <ShieldCheck size={22} className="mt-0.5 shrink-0 text-foreground" aria-hidden="true" />
          <div>
            <p className="font-sans text-sm font-medium text-foreground">Accredited Press Pass Holder</p>
            <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
              Authorised to report from the field, with a working practice built around consent, context, and the duty
              of care owed to the people in front of the lens.
            </p>
          </div>
        </motion.div>
      </section>

      <section className="border-y border-border py-16 md:py-24">
        <motion.blockquote
          {...fadeUp}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-5xl px-4 text-center sm:px-6"
        >
          <p className="text-balance font-old-london text-3xl leading-tight text-foreground sm:text-4xl md:text-6xl">
            Observe closely. Verify what you see. Tell the truth with precision.
          </p>
          <footer className="mt-5 font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
            Working principle — Khalil Mokran
          </footer>
        </motion.blockquote>
      </section>

      <section className="mx-auto my-16 max-w-7xl px-4 sm:px-6 md:my-24 md:px-10">
        <motion.div
          {...fadeUp}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-3xl border border-border px-6 py-14 text-center sm:px-10 md:py-20"
        >
          <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
            Commissions &amp; collaborations
          </p>
          <h2 className="mx-auto mt-4 max-w-2xl text-balance font-old-london text-3xl text-foreground sm:text-4xl md:text-5xl">
            A story to document. A system to understand.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground">
            Available for editorial assignments, documentary projects, brand films, and forensic engagements.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <AnimatedButton href="/contact" variant="primary" icon={<ArrowRight size={18} />}>
              Get in Touch
            </AnimatedButton>
            <AnimatedButton href="/showcase" variant="outline" icon={<ArrowRight size={18} />}>
              View the Gallery
            </AnimatedButton>
          </div>
        </motion.div>
      </section>
    </div>
  )
}
