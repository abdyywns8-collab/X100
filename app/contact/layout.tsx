import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Khalil Mokran for editorial assignments, documentary films, brand commissions, or digital forensics and incident response engagements.",
}

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children
}
