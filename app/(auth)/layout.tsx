export const metadata = {
  title: "Giriş",
  description: "Kimlik doğrulama sayfası",
}

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen">
      {children}
    </div>
  )
}
