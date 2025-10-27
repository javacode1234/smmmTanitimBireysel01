"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { ChevronDown, LogOut, Menu } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { useEffect, useState } from "react"
import { useSidebar } from "@/components/admin/sidebar-context"

interface TopbarProps {
  userName?: string | null
  userImage?: string | null
}

export function Topbar({ userName, userImage }: TopbarProps) {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const { state, toggle } = useSidebar()

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  const imageSrc = userImage || undefined
  const plClass = state === "expanded" ? "md:pl-64" : state === "collapsed" ? "md:pl-16" : "md:pl-0"

  return (
    <div className="sticky top-0 z-30 w-full border-b bg-gradient-to-r from-indigo-600 via-blue-600 to-cyan-500 text-white">
      <div className={`${plClass}`}>
        <div className="flex h-14 items-center justify-between px-6">
          <div className="flex items-center gap-2">
            {/* Mobile menu trigger */}
            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="text-white hover:bg-white/10 md:hidden" aria-label="Menüyü aç/kapat">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="p-0 w-64">
                <SheetHeader className="px-4 py-3 border-b">
                  <SheetTitle>Menü</SheetTitle>
                </SheetHeader>
                {/* Mobile nav links will be auto-closed on click via pathname change */}
              </SheetContent>
            </Sheet>

            {/* Desktop sidebar toggle */}
            <Button
              variant="ghost"
              size="icon"
              className="hidden md:inline-flex text-white hover:bg-white/10"
              aria-label="Sidebar’ı aç/kapat"
              onClick={toggle}
            >
              <Menu className="h-5 w-5" />
            </Button>

            {/* Brand removed as requested */}
          </div>

          <div className="flex items-center gap-2">
            <Button variant="ghost" className="text-white hover:bg-white/10">
              Bildirimler
              <ChevronDown className="ml-1 h-4 w-4" />
            </Button>

            <div className="flex items-center gap-2">
              <Avatar className="border border-white/20">
                {imageSrc && <AvatarImage src={imageSrc} alt={userName ?? "Kullanıcı"} />}
                <AvatarFallback>{userName?.charAt(0)?.toUpperCase() || "U"}</AvatarFallback>
              </Avatar>
              <div className="hidden sm:block text-right">
                <div className="text-sm font-medium text-white">{userName || "Kullanıcı"}</div>
                <div className="text-xs text-white/80">Admin</div>
              </div>
              <Button variant="ghost" className="text-white hover:bg-white/10">
                <LogOut className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}