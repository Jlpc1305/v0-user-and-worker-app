"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Zap, User, LogOut, Package, Clock } from "lucide-react"
import { createClient } from "@/lib/supabase/client"
import { useRouter, usePathname } from "next/navigation"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

interface WorkerHeaderProps {
  userName?: string | null
}

export function WorkerHeader({ userName }: WorkerHeaderProps) {
  const router = useRouter()
  const pathname = usePathname()

  const handleLogout = async () => {
    const supabase = createClient()
    await supabase.auth.signOut()
    router.push("/")
  }

  return (
    <header className="sticky top-0 z-50 bg-card border-b border-border">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <Link href="/worker" className="flex items-center gap-2">
          <Zap className="h-7 w-7 text-accent" />
          <span className="text-xl font-bold text-card-foreground">ElectroShop</span>
          <span className="text-sm bg-accent text-accent-foreground px-2 py-0.5 rounded-full ml-2">Trabajador</span>
        </Link>

        <nav className="hidden md:flex items-center gap-6">
          <Link
            href="/worker"
            className={`flex items-center gap-2 transition-colors ${
              pathname === "/worker" ? "text-foreground font-medium" : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <Package className="h-4 w-4" />
            Mis Pedidos
          </Link>
          <Link
            href="/worker/pending"
            className={`flex items-center gap-2 transition-colors ${
              pathname === "/worker/pending"
                ? "text-foreground font-medium"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <Clock className="h-4 w-4" />
            Pendientes
          </Link>
        </nav>

        <div className="flex items-center gap-4">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon">
                <User className="h-5 w-5" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              {userName && (
                <DropdownMenuItem disabled className="text-muted-foreground">
                  {userName}
                </DropdownMenuItem>
              )}
              <DropdownMenuItem onClick={handleLogout} className="text-destructive cursor-pointer">
                <LogOut className="h-4 w-4 mr-2" />
                Cerrar Sesión
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  )
}
