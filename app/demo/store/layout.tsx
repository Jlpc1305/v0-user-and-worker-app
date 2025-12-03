import type React from "react"
import { DemoStoreHeader } from "@/components/demo/store-header"

export default function DemoStoreLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen bg-background">
      <DemoStoreHeader />
      <main>{children}</main>
    </div>
  )
}
