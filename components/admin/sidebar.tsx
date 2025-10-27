"use client"

import Link from "next/link"
import { useSidebar } from "@/components/admin/sidebar-context"
import { PieChart, Users, FileText, Bell } from "lucide-react"

export function AdminSidebar() {
  const { state } = useSidebar()
  const isCollapsed = state === "collapsed"
  const isHidden = state === "hidden"

  if (isHidden) {
    return null
  }

  return (
    <aside
      className={
        `fixed top-0 left-0 bottom-0 z-40 border-r border-white/20 bg-gradient-to-b from-indigo-600 via-blue-600 to-cyan-500 text-white ${
          isCollapsed ? "w-16" : "w-64"
        }`
      }
    >
      <div className="h-full flex flex-col">
        {/* Header */}
        <div className={`flex items-center ${isCollapsed ? "justify-center" : "justify-start gap-2"} h-12 px-3 border-b border-white/20 bg-white/10`}>
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-white/20 text-white">
            <PieChart className="h-4 w-4" />
          </span>
          {!isCollapsed && <span className="text-sm font-semibold">Menü</span>}
        </div>

        {/* Nav (scrollable area) */}
        <nav className="flex-1 p-2 space-y-1 overflow-y-auto">
          {[
            { href: "/admin/dashboard", label: "Özet", icon: PieChart },
            { href: "/admin/musteriler", label: "Mükellefler", icon: Users },
            { href: "/admin/duyurular", label: "Duyurular", icon: Bell },
            { href: "/admin/isler", label: "İşler", icon: FileText },
          ].map(({ href, label, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              className={`flex items-center ${isCollapsed ? "justify-center" : "gap-3"} rounded-md px-2 py-2 hover:bg-white/10`}
              title={label}
            >
              <Icon className="h-4 w-4" />
              {!isCollapsed && <span className="text-sm">{label}</span>}
            </Link>
          ))}
        </nav>

        {/* Footer (always visible) */}
        <div className={`border-t border-white/20 h-14 flex items-center justify-center text-xs ${isCollapsed ? "text-center" : ""}`}>
          <span className="text-white/70">v1.0</span>
        </div>
      </div>
    </aside>
  )
}