"use client"

import React from "react"
import { SidebarProvider } from "@/components/admin/sidebar-context"
import { Topbar } from "@/components/admin/topbar"
import AdminShell from "@/components/admin/admin-shell"

export default function AdminRoot({ userName, userEmail, children }: {
  userName?: string | null
  userEmail?: string | null
  children: React.ReactNode
}) {
  return (
    <SidebarProvider>
      <Topbar userName={userName} userEmail={userEmail} />
      <AdminShell>
        {children}
      </AdminShell>
    </SidebarProvider>
  )
}