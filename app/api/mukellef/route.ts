import { prisma } from "@/lib/db"
import { NextResponse } from "next/server"

export async function GET() {
  const data = await prisma.mukellef.findMany({ include: { user: true } })
  return NextResponse.json(data)
}

export async function POST(req: Request) {
  const body = await req.json()
  const created = await prisma.mukellef.create({ data: body })
  return NextResponse.json(created, { status: 201 })
}