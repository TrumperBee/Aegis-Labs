import type { Metadata } from "next"
import { Fraunces, Inter, IBM_Plex_Mono } from "next/font/google"
import "./globals.css"

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-display",
  display: "swap",
})

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-body",
  display: "swap",
})

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-mono",
  display: "swap",
})

export const metadata: Metadata = {
  metadataBase: new URL("https://aegislabs.com"),
  title: "AEGIS Labs — Independent Innovation Studio",
  description:
    "AEGIS Labs designs and builds digital ecosystems for communities, education, and competitive gaming — platforms, intelligent systems, and digital experiences.",
  openGraph: {
    title: "AEGIS Labs — Independent Innovation Studio",
    description:
      "AEGIS Labs designs and builds digital ecosystems for communities, education, and competitive gaming — platforms, intelligent systems, and digital experiences.",
    url: "https://aegislabs.com",
    siteName: "AEGIS Labs",
    locale: "en_US",
    type: "website",
    images: [{ url: "/og-image.svg", width: 1200, height: 630 }],
  },
  icons: { icon: "/favicon.svg" },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${fraunces.variable} ${inter.variable} ${ibmPlexMono.variable}`}>
      <body>{children}</body>
    </html>
  )
}
