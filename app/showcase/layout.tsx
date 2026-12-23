import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Selected photography by Khalil Mokran — photojournalism, sport, city, portrait, and after-hours frames from MOH PRODUCTION.",
}

export default function ShowcaseLayout({ children }: { children: React.ReactNode }) {
  return children
}
