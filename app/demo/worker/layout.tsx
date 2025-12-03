import type React from "react"
import { DemoWorkerHeader } from "@/components/demo/worker-header"

export default function DemoWorkerLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen bg-background">
      <DemoWorkerHeader />
      <main>{children}</main>
    </div>
  )
}
