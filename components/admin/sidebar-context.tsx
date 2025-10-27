"use client"

import React from "react"

export type SidebarState = "expanded" | "collapsed" | "hidden"

type SidebarContextType = {
  state: SidebarState
  toggle: () => void
  setState: (s: SidebarState) => void
}

const SidebarContext = React.createContext<SidebarContextType | null>(null)

export function SidebarProvider({ children }: { children: React.ReactNode }) {
  const [state, setStateInternal] = React.useState<SidebarState>("expanded")

  // load persisted state
  React.useEffect(() => {
    try {
      const s = window.localStorage.getItem("admin.sidebar.state") as SidebarState | null
      if (s === "expanded" || s === "collapsed" || s === "hidden") {
        setStateInternal(s)
      }
    } catch {}
  }, [])

  const setState = React.useCallback((s: SidebarState) => {
    setStateInternal(s)
    try {
      window.localStorage.setItem("admin.sidebar.state", s)
    } catch {}
  }, [])

  const toggle = React.useCallback(() => {
    setState((prev) => (prev === "expanded" ? "collapsed" : prev === "collapsed" ? "hidden" : "expanded"))
  }, [setState])

  return (
    <SidebarContext.Provider value={{ state, toggle, setState }}>
      {children}
    </SidebarContext.Provider>
  )
}

export function useSidebar() {
  const ctx = React.useContext(SidebarContext)
  if (!ctx) throw new Error("useSidebar must be used within SidebarProvider")
  return ctx
}