import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "About",
  description:
    "Khalil Mokran (الخليل مقرن) is an independent photojournalist and filmmaker with 5+ years in the field, and an advanced DFIR and malware analyst holding GCFE, GNFA, and GCIH certifications.",
}

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return children
}
