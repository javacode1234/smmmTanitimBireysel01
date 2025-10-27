import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SMMM Hizmetleri | Profesyonel Mali Müşavirlik",
  description: "Serbest Muhasebeci Mali Müşavir tanıtım ve hizmet sitesi",
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon.ico',
    apple: '/smmm-logo.svg',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr">
      <body className="min-h-screen antialiased">
        {children}
      </body>
    </html>
  )
}