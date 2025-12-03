import type React from "react"
import { StoreHeader } from "@/components/store/header"

export default function StoreLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen bg-background">
      <StoreHeader userName="Cliente Demo" />
      <main>{children}</main>
    </div>
  )
}
