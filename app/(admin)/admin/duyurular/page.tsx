import { prisma } from "@/lib/db"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { AdminSidebar } from "@/components/admin/sidebar"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { redirect } from "next/navigation"
import AnnouncementForm from "./announcement-form"

export default async function DuyurularPage() {
  const session = await getServerSession(authOptions)
  if (!session) redirect("/login")

  const duyurular = await prisma.duyuru.findMany({ orderBy: { publishedAt: "desc" } })

  return (
    <div className="flex min-h-screen">
      <AdminSidebar />
      <main className="flex-1 p-6 space-y-6">
        <h1 className="text-2xl font-semibold">Duyurular</h1>

        <Card>
          <CardHeader>
            <CardTitle>Yeni Duyuru Ekle</CardTitle>
          </CardHeader>
          <CardContent>
            <AnnouncementForm />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Mevcut Duyurular</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3">
              {duyurular.map((d) => (
                <li key={d.id} className="border rounded-md p-3">
                  <div className="font-medium">{d.title}</div>
                  <div className="text-sm text-gray-600 whitespace-pre-line">{d.content}</div>
                  <div className="text-xs text-gray-500 mt-1">{new Date(d.publishedAt).toLocaleString()}</div>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}

// Aşağıdaki Client Component bölümü ayrı dosyaya taşındı.
// "use client" ve AnnouncementForm tanımı bu dosyadan kaldırıldı.