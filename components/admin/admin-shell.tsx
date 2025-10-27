"use client"

import React from "react"
import { AdminSidebar } from "@/components/admin/sidebar"
import { Breadcrumb } from "@/components/admin/breadcrumb"
import { useSidebar } from "@/components/admin/sidebar-context"

export default function AdminShell({ children }: { children: React.ReactNode }) {
  const { state } = useSidebar()
  const paddingClass = state === "expanded" ? "md:pl-64" : state === "collapsed" ? "md:pl-16" : "md:pl-0"

  return (
    <div className={`min-h-[calc(100vh-56px)] ${paddingClass}`}> 
      {/* 56px ~ h-14 topbar height; sidebar is fixed at top-14 */}
      <AdminSidebar />
      <main className="p-4 bg-gradient-to-br from-slate-50 to-slate-100/70">
        <Breadcrumb />
        {children}
      </main>
    </div>
  )
}