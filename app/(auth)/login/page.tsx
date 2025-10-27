"use client"
import { useEffect, useState } from "react"
import { useSearchParams } from "next/navigation"
import { signIn } from "next-auth/react"
import Link from "next/link"
import { Card, CardHeader, CardContent, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

export default function LoginPage() {
  const params = useSearchParams()
  const typeParam = (params.get("type") || "mukellef").toLowerCase()
  const isSmmm = typeParam === "smmm"

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)

  // Her yüklemede farklı manzara arkaplan
  const backgrounds = [
    "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1600&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=1600&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?q=80&w=1600&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1469474968028-56623f02e42e?q=80&w=1600&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1500534319890-6e2c1b2f1f3e?q=80&w=1600&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1470770903676-69b98201ea1c?q=80&w=1600&auto=format&fit=crop",
  ]
  const [bgUrl, setBgUrl] = useState<string | null>(null)
  useEffect(() => {
    const url = backgrounds[Math.floor(Math.random() * backgrounds.length)]
    setBgUrl(url)
  }, [])

  const title = isSmmm ? "SMMM Girişi" : "Mükellef Girişi"
  const subtitle = isSmmm ? "Yönetim paneline erişim" : "Mükellef paneline erişim"
  const buttonLabel = isSmmm ? "SMMM olarak giriş yap" : "Giriş yap"
  const callbackUrl = isSmmm ? "/admin/dashboard" : "/mukellef/dashboard"

  const tempEmail = isSmmm ? "admin@smmm.local" : "user@smmm.local"
  const tempPass = isSmmm ? "admin123" : "user123"

  const accentClasses = isSmmm
    ? "from-emerald-500/30 to-emerald-700/40"
    : "from-blue-500/30 to-indigo-700/40"

  return (
    <div
      className="min-h-screen relative"
      style={{ backgroundImage: `url(${bgUrl})`, backgroundSize: "cover", backgroundPosition: "center" }}
    >
      {/* Karanlık overlay ve yumuşak degrade */}
      <div className="absolute inset-0 bg-black/50" />
      <div className={`absolute inset-0 bg-gradient-to-br ${accentClasses} mix-blend-soft-light`} />

      {/* İçerik */}
      <div className="relative z-10 flex min-h-screen items-center justify-center p-4">
        <Card className="w-full max-w-md bg-white/90 backdrop-blur-md shadow-2xl ring-1 ring-black/10">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-2xl font-semibold tracking-tight">{title}</CardTitle>
              <span aria-hidden="true" className="inline-flex items-center justify-center rounded-full bg-gray-100 p-2 text-gray-600">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M6 10V8a6 6 0 1112 0v2" />
                  <rect x="5" y="10" width="14" height="10" rx="2" ry="2" strokeWidth="1.5" />
                </svg>
              </span>
            </div>
            <p className="text-sm text-gray-600 mt-1">{subtitle}</p>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Rol değiştirici */}
            <div className="flex items-center justify-between text-sm">
              <div className="flex gap-2">
                <Link href="/login?type=mukellef" className={`px-3 py-1 rounded-full border ${isSmmm ? "border-gray-300 text-gray-600" : "border-blue-600 text-blue-700 bg-blue-50"}`}>Mükellef</Link>
                <Link href="/login?type=smmm" className={`px-3 py-1 rounded-full border ${isSmmm ? "border-emerald-600 text-emerald-700 bg-emerald-50" : "border-gray-300 text-gray-600"}`}>SMMM</Link>
              </div>
              <span className="text-gray-500">Rol seçimi</span>
            </div>

            <Input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
            <div className="relative">
              <Input
                type={showPassword ? "text" : "password"}
                placeholder="Şifre"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="pl-10 pr-10"
              />
              <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M6 10V8a6 6 0 1112 0v2" />
                <rect x="5" y="10" width="14" height="10" rx="2" ry="2" strokeWidth="1.5" />
              </svg>
              <button
                type="button"
                aria-label={showPassword ? "Şifreyi gizle" : "Şifreyi göster"}
                onClick={() => setShowPassword((v) => !v)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
              >
                {showPassword ? (
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M2 2l20 20M10.12 10.12a3 3 0 003.76 3.76M4.5 4.5C3 6 2 8 2 8s4.5 8 10 8c1.79 0 3.48-.5 5-1.36M15 15c1.45-.77 2.75-1.92 4-3.64 0 0-4.5-8-10-8-1.22 0-2.38.25-3.5.7" />
                  </svg>
                ) : (
                  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M2 12s4.5-8 10-8 10 8 10 8-4.5 8-10 8-10-8-10-8z" />
                    <circle cx="12" cy="12" r="3" strokeWidth="1.5" />
                  </svg>
                )}
              </button>
            </div>

            <Button
              className={`w-full ${isSmmm ? "bg-emerald-600 hover:bg-emerald-700" : "bg-blue-600 hover:bg-blue-700"} text-white font-semibold`}
              onClick={() => signIn("credentials", { email, password, callbackUrl })}
            >
              {buttonLabel}
            </Button>

            {/* Geçici kullanıcı bilgileri */}
            <div className="mt-2 rounded-md bg-gray-50 border p-3 text-xs text-gray-700">
              <div className="font-medium mb-1">Geçici giriş bilgileri</div>
              <div className="flex items-center justify-between">
                <span>Kullanıcı: <span className="font-mono">{tempEmail}</span></span>
                <span>Şifre: <span className="font-mono">{tempPass}</span></span>
              </div>
            </div>

            {/* Yardım / alternatif linkler */}
            <div className="text-xs text-gray-500 mt-2 flex items-center justify-between">
              <Link href="/" className="hover:underline">Ana sayfaya dön</Link>
              <span>Şifre sıfırlama yakında</span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}