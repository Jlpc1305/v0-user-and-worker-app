"use client"

import type React from "react"

import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import Link from "next/link"
import { useRouter, useSearchParams } from "next/navigation"
import { useState, Suspense } from "react"
import { Zap, ShoppingBag, Truck } from "lucide-react"

function SignUpForm() {
  const searchParams = useSearchParams()
  const defaultRole = searchParams.get("role") || "customer"

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [repeatPassword, setRepeatPassword] = useState("")
  const [fullName, setFullName] = useState("")
  const [role, setRole] = useState<"customer" | "worker">(defaultRole as "customer" | "worker")
  const [error, setError] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault()
    const supabase = createClient()
    setIsLoading(true)
    setError(null)

    if (password !== repeatPassword) {
      setError("Las contraseñas no coinciden")
      setIsLoading(false)
      return
    }

    try {
      const { error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          emailRedirectTo:
            process.env.NEXT_PUBLIC_DEV_SUPABASE_REDIRECT_URL ||
            `${window.location.origin}/${role === "worker" ? "worker" : "store"}`,
          data: {
            full_name: fullName,
            role: role,
          },
        },
      })
      if (error) throw error
      router.push("/auth/sign-up-success")
    } catch (error: unknown) {
      setError(error instanceof Error ? error.message : "Error al crear cuenta")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <form onSubmit={handleSignUp}>
      <div className="flex flex-col gap-4">
        <div className="grid gap-2">
          <Label htmlFor="fullName">Nombre Completo</Label>
          <Input
            id="fullName"
            type="text"
            placeholder="Juan Pérez"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
          />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            type="email"
            placeholder="tu@email.com"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="password">Contraseña</Label>
          <Input
            id="password"
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="repeat-password">Repetir Contraseña</Label>
          <Input
            id="repeat-password"
            type="password"
            required
            value={repeatPassword}
            onChange={(e) => setRepeatPassword(e.target.value)}
          />
        </div>
        <div className="grid gap-3">
          <Label>Tipo de Usuario</Label>
          <RadioGroup value={role} onValueChange={(value) => setRole(value as "customer" | "worker")}>
            <div className="flex items-center space-x-3 p-3 border border-border rounded-lg hover:bg-muted cursor-pointer">
              <RadioGroupItem value="customer" id="customer" />
              <Label htmlFor="customer" className="flex items-center gap-2 cursor-pointer flex-1">
                <ShoppingBag className="h-5 w-5 text-primary" />
                <div>
                  <p className="font-medium text-foreground">Cliente</p>
                  <p className="text-sm text-muted-foreground">Compra productos electrónicos</p>
                </div>
              </Label>
            </div>
            <div className="flex items-center space-x-3 p-3 border border-border rounded-lg hover:bg-muted cursor-pointer">
              <RadioGroupItem value="worker" id="worker" />
              <Label htmlFor="worker" className="flex items-center gap-2 cursor-pointer flex-1">
                <Truck className="h-5 w-5 text-accent" />
                <div>
                  <p className="font-medium text-foreground">Trabajador</p>
                  <p className="text-sm text-muted-foreground">Gestiona pedidos asignados</p>
                </div>
              </Label>
            </div>
          </RadioGroup>
        </div>
        {error && <p className="text-sm text-destructive">{error}</p>}
        <Button type="submit" className="w-full bg-primary text-primary-foreground" disabled={isLoading}>
          {isLoading ? "Creando cuenta..." : "Crear Cuenta"}
        </Button>
      </div>
      <div className="mt-4 text-center text-sm text-muted-foreground">
        ¿Ya tienes cuenta?{" "}
        <Link href="/auth/login" className="text-primary underline underline-offset-4">
          Iniciar Sesión
        </Link>
      </div>
    </form>
  )
}

export default function SignUpPage() {
  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-muted p-6">
      <div className="w-full max-w-md">
        <div className="flex flex-col gap-6">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Zap className="h-8 w-8 text-primary" />
            <span className="text-2xl font-bold text-foreground">ElectroShop</span>
          </div>
          <Card className="border-border">
            <CardHeader>
              <CardTitle className="text-2xl text-card-foreground">Crear Cuenta</CardTitle>
              <CardDescription>Regístrate para comenzar a comprar o gestionar pedidos</CardDescription>
            </CardHeader>
            <CardContent>
              <Suspense fallback={<div>Cargando...</div>}>
                <SignUpForm />
              </Suspense>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
