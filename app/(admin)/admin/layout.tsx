import AdminRoot from "@/components/admin/admin-root"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const session = await getServerSession(authOptions)
  const userName = session?.user?.name as string | undefined
  const userEmail = session?.user?.email as string | undefined

  return (
    <div className="min-h-screen flex flex-col">
      <AdminRoot userName={userName} userEmail={userEmail}>
        {children}
      </AdminRoot>
    </div>
  )
}