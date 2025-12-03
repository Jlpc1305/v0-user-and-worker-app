import type React from "react"
import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { WorkerHeader } from "@/components/worker/header"

export default async function WorkerLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect("/auth/login")
  }

  // Verificar que sea un trabajador
  const { data: profile } = await supabase.from("profiles").select("role, full_name").eq("id", user.id).single()

  if (profile?.role !== "worker") {
    redirect("/store")
  }

  return (
    <div className="min-h-screen bg-background">
      <WorkerHeader userName={profile?.full_name || user.email} />
      <main>{children}</main>
    </div>
  )
}
