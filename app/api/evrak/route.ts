import { prisma } from "@/lib/db"
import { NextResponse } from "next/server"

export async function GET() {
  const docs = await prisma.evrak.findMany({ orderBy: { uploadedAt: "desc" } })
  return NextResponse.json(docs)
}

export async function POST(req: Request) {
  const body = await req.json() // { mukellefId, title, fileUrl }
  const doc = await prisma.evrak.create({ data: body })
  return NextResponse.json(doc, { status: 201 })
}