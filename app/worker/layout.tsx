import type React from "react"
import { WorkerHeader } from "@/components/worker/header"

export default function WorkerLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen bg-background">
      <WorkerHeader userName="Trabajador Demo" />
      <main>{children}</main>
    </div>
  )
}
