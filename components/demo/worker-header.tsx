"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Truck, Home, LogIn } from "lucide-react"

export function DemoWorkerHeader() {
  return (
    <header className="sticky top-0 z-50 bg-card border-b border-border">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/demo/worker" className="flex items-center gap-2">
            <Truck className="h-6 w-6 text-accent" />
            <span className="font-bold text-xl text-foreground">ElectroShop</span>
            <Badge variant="outline" className="ml-2 border-accent text-accent">
              Trabajador Demo
            </Badge>
          </Link>

          {/* Nav */}
          <nav className="flex items-center gap-4">
            <Button asChild variant="ghost" size="sm">
              <Link href="/">
                <Home className="h-4 w-4 mr-2" />
                Inicio
              </Link>
            </Button>
            <Button asChild size="sm" className="bg-accent text-accent-foreground hover:bg-accent/90">
              <Link href="/auth/login">
                <LogIn className="h-4 w-4 mr-2" />
                Iniciar Sesión
              </Link>
            </Button>
          </nav>
        </div>
      </div>
    </header>
  )
}
