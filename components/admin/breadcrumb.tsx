"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { ChevronRight, Home } from "lucide-react"

export function Breadcrumb() {
  const pathname = usePathname()
  
  // Admin path'lerini breadcrumb'a çevir
  const pathSegments = pathname.split('/').filter(Boolean)
  
  // Admin path'i kaldır ve breadcrumb oluştur
  const adminIndex = pathSegments.indexOf('admin')
  const breadcrumbSegments = pathSegments.slice(adminIndex + 1)
  
  // Path isimlerini Türkçe'ye çevir
  const pathNames: Record<string, string> = {
    dashboard: "Özet",
    musteriler: "Mükellefler", 
    duyurular: "Duyurular",
    isler: "İşler"
  }
  
  return (
    <nav className="flex items-center space-x-1 text-sm text-gray-600 mb-4">
      <Link 
        href="/admin/dashboard" 
        className="flex items-center hover:text-gray-900 transition-colors"
      >
        <Home className="h-4 w-4" />
      </Link>
      
      {breadcrumbSegments.map((segment, index) => {
        const isLast = index === breadcrumbSegments.length - 1
        const href = `/admin/${breadcrumbSegments.slice(0, index + 1).join('/')}`
        const displayName = pathNames[segment] || segment
        
        return (
          <div key={segment} className="flex items-center">
            <ChevronRight className="h-4 w-4 mx-1 text-gray-400" />
            {isLast ? (
              <span className="font-medium text-gray-900">{displayName}</span>
            ) : (
              <Link 
                href={href}
                className="hover:text-gray-900 transition-colors"
              >
                {displayName}
              </Link>
            )}
          </div>
        )
      })}
    </nav>
  )
}