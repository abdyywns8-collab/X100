"use client"

import Link from "next/link"
import { motion, useReducedMotion } from "framer-motion"
import { ArrowUpRight, Github, ShieldCheck } from "lucide-react"

const GITHUB_URL = "https://github.com/khalilx0x01"

const certifications = [
  {
    code: "GCFE",
    title: "GIAC Certified Forensic Examiner",
    description: "Windows forensic analysis, artefact recovery, and timeline reconstruction.",
  },
  {
    code: "GNFA",
    title: "GIAC Network Forensic Analyst",
    description: "Network traffic analysis, intrusion detection, and defensible evidence from packet data.",
  },
  {
    code: "GCIH",
    title: "GIAC Certified Incident Handler",
    description: "Incident response, scope assessment, containment, and coordinated recovery.",
  },
]

const skills = [
  "Digital forensics",
  "Malware analysis",
  "Incident response",
  "Timeline reconstruction",
  "Network forensics",
  "Artefact recovery",
  "Intrusion detection",
  "Containment & recovery",
]

export default function DfirLab() {
  const reduceMotion = useReducedMotion()

  return (
    <section
      aria-labelledby="dfir-lab-heading"
      className="mx-auto w-full max-w-7xl px-4 pb-24 pt-8 md:px-8 md:pt-12"
    >
      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="overflow-hidden rounded-2xl border border-world/30 bg-background/80"
      >
        <div className="flex items-center justify-between gap-3 border-b border-world/30 bg-world/10 px-4 py-3 font-mono text-[10px] uppercase tracking-[0.14em] text-world">
          <span className="truncate">khalil@dfir-lab:~$ whoami</span>
          <span className="flex flex-shrink-0 items-center gap-2">
            <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-world opacity-60 motion-reduce:animate-none" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-world" />
            </span>
            Session live
          </span>
        </div>

        <div className="grid grid-cols-[minmax(0,1fr)] gap-10 p-5 sm:p-8 lg:grid-cols-[1.1fr_1fr] lg:gap-14 lg:p-12">
          <div className="flex min-w-0 flex-col">
            <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.3em] text-world">
              DFIR LAB / Khalil Mokran
            </p>
            <h1
              id="dfir-lab-heading"
              className="text-balance break-words text-3xl leading-none text-foreground min-[400px]:text-4xl sm:text-5xl md:text-6xl"
            >
              Digital Forensics &amp; Malware Analysis
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground">
              Evidence-led investigations by an advanced DFIR and malware analyst: from artefacts on disk to traffic on
              the wire, every finding is traced, timed, and defensible.
            </p>

            <ul className="mt-8 flex flex-wrap gap-2" aria-label="Key skills">
              {skills.map((skill) => (
                <li
                  key={skill}
                  className="rounded-full border border-world/30 bg-world/5 px-3 py-1.5 font-mono text-[11px] text-foreground"
                >
                  <span className="text-world" aria-hidden="true">
                    {"> "}
                  </span>
                  {skill}
                </li>
              ))}
            </ul>

            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-world px-4 py-3 font-mono text-[11px] uppercase tracking-[0.06em] sm:px-5 sm:text-xs sm:tracking-[0.12em] text-background transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <Github size={16} aria-hidden="true" />
                github.com/khalilx0x01
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-full border border-world/40 px-5 py-3 font-mono text-xs uppercase tracking-[0.12em] text-foreground transition-colors hover:bg-world/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                Open a case
              </Link>
            </div>
          </div>

          <div className="min-w-0">
            <h2 className="mb-4 font-mono text-[10px] uppercase tracking-[0.3em] text-world">
              Certifications
            </h2>
            <ul className="flex flex-col gap-3">
              {certifications.map((cert, index) => (
                <motion.li
                  key={cert.code}
                  initial={reduceMotion ? false : { opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.12 + index * 0.08, duration: 0.45 }}
                  className="flex gap-4 rounded-xl border border-world/25 bg-background/70 p-4"
                >
                  <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-lg bg-world/10 text-world">
                    <ShieldCheck size={20} aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-lg tracking-[0.08em] text-world">{cert.code}</p>
                    <p className="text-sm text-foreground">{cert.title}</p>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{cert.description}</p>
                  </div>
                </motion.li>
              ))}
            </ul>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
