"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

type SheetContextType = {
  open: boolean
  onOpenChange: (open: boolean) => void
}

const SheetContext = React.createContext<SheetContextType | null>(null)

export function Sheet({ open = false, onOpenChange, children }: {
  open?: boolean
  onOpenChange: (open: boolean) => void
  children: React.ReactNode
}) {
  return (
    <SheetContext.Provider value={{ open, onOpenChange }}>
      {children}
    </SheetContext.Provider>
  )
}

export function SheetTrigger({ asChild = false, children }: { asChild?: boolean; children: React.ReactElement }) {
  const ctx = React.useContext(SheetContext)
  if (!ctx) return children

  const props = {
    onClick: () => ctx.onOpenChange(true),
  }

  return asChild ? React.cloneElement(children, props) : (
    <button type="button" {...props}>
      {children}
    </button>
  )
}

export function SheetContent({ side = "left", className, children }: { side?: "left" | "right"; className?: string; children: React.ReactNode }) {
  const ctx = React.useContext(SheetContext)
  if (!ctx) return null

  const { open, onOpenChange } = ctx
  if (!open) return null

  return (
    <div className="fixed inset-0 z-50">
      {/* overlay */}
      <div className="absolute inset-0 bg-black/40" onClick={() => onOpenChange(false)} />
      {/* panel */}
      <div
        className={cn(
          "absolute top-0 h-full w-64 bg-white shadow-lg",
          side === "left" ? "left-0" : "right-0",
          className
        )}
      >
        {children}
      </div>
    </div>
  )
}