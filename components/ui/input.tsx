import * as React from "react"
import { cn } from "@/lib/utils"

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {}

export function Input({ className, ...props }: InputProps) {
  return (
    <input
      className={cn("w-full rounded-md border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-primary", className)}
      {...props}
    />
  )
}