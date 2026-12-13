import type React from "react"
import type { Metadata } from "next"
import { inter, playfair, neueMachina } from "./fonts"
import { SITE_URL, SITE_NAME, SITE_DESCRIPTION, OPEN_GRAPH_BASE } from "@/lib/site"
import "./globals.css"

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} - IPES Florentino Ameghino`,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: {
    ...OPEN_GRAPH_BASE,
    url: "/",
    title: `${SITE_NAME} - IPES Florentino Ameghino`,
    description: SITE_DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es" className={`${inter.variable} ${playfair.variable} ${neueMachina.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  )
}
