import "./globals.css"
import Navbar from "./component/navbar"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Tale Website",
  description: "Next.js converted website",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        {children}
      </body>
    </html>
  )
}