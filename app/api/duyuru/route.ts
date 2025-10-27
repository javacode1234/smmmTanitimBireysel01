import { prisma } from "@/lib/db"
import { NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"

export async function GET() {
  const items = await prisma.duyuru.findMany({ orderBy: { publishedAt: "desc" } })
  return NextResponse.json(items)
}

export async function POST(req: Request) {
  const session = await getServerSession(authOptions)
  if (!session?.user?.email) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

  const user = await prisma.user.findUnique({ where: { email: session.user.email } })
  if (!user) return NextResponse.json({ error: "User not found" }, { status: 404 })

  const body = await req.json()
  const { title, content, targetMukellefId } = body
  if (!title || !content) return NextResponse.json({ error: "Title and content required" }, { status: 400 })

  const created = await prisma.duyuru.create({
    data: {
      title,
      content,
      targetMukellefId: targetMukellefId ?? null,
      publishedByUserId: user.id,
    },
  })
  return NextResponse.json(created, { status: 201 })
}