import * as React from "react"
import { cn } from "@/lib/utils"

export function Avatar({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("relative inline-flex h-10 w-10 shrink-0 overflow-hidden rounded-full bg-muted", className)}
      {...props}
    />
  )
}

export function AvatarImage({ className, alt = "", src, ...rest }: React.ImgHTMLAttributes<HTMLImageElement>) {
  // src boş veya undefined ise hiç render etme (Next.js uyarısını önler)
  if (!src || (typeof src === "string" && src.trim() === "")) {
    return null
  }
  return <img alt={alt} src={src} className={cn("h-full w-full object-cover", className)} {...rest} />
}

export function AvatarFallback({ className, children, ...props }: React.HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      className={cn(
        "absolute inset-0 flex items-center justify-center bg-muted text-muted-foreground text-xs font-medium",
        className
      )}
      {...props}
    >
      {children}
    </span>
  )
}