import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ShoppingBag, Truck, Zap, Play } from "lucide-react"

export default async function HomePage() {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (user) {
    // Obtener el rol del usuario
    const { data: profile } = await supabase.from("profiles").select("role").eq("id", user.id).single()

    if (profile?.role === "worker") {
      redirect("/worker")
    } else {
      redirect("/store")
    }
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <header className="bg-gradient-to-br from-primary to-accent py-20">
        <div className="container mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-2 mb-6">
            <Zap className="h-10 w-10 text-primary-foreground" />
            <h1 className="text-4xl font-bold text-primary-foreground">ElectroShop</h1>
          </div>
          <p className="text-xl text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
            La mejor tienda de productos electrónicos. Encuentra smartphones, laptops, auriculares y mucho más a los
            mejores precios.
          </p>
          <div className="flex gap-4 justify-center">
            <Button asChild size="lg" variant="secondary">
              <Link href="/auth/login">Iniciar Sesión</Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground/10"
            >
              <Link href="/auth/sign-up">Crear Cuenta</Link>
            </Button>
          </div>
        </div>
      </header>

      {/* Features */}
      <section className="py-16 container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-12 text-foreground">¿Por qué elegirnos?</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <Card className="border-border">
            <CardHeader>
              <ShoppingBag className="h-12 w-12 text-primary mb-4" />
              <CardTitle className="text-card-foreground">Amplio Catálogo</CardTitle>
              <CardDescription>Miles de productos electrónicos de las mejores marcas del mercado.</CardDescription>
            </CardHeader>
          </Card>
          <Card className="border-border">
            <CardHeader>
              <Truck className="h-12 w-12 text-primary mb-4" />
              <CardTitle className="text-card-foreground">Envío Rápido</CardTitle>
              <CardDescription>Entrega en 24-48 horas con seguimiento en tiempo real de tu pedido.</CardDescription>
            </CardHeader>
          </Card>
          <Card className="border-border">
            <CardHeader>
              <Zap className="h-12 w-12 text-primary mb-4" />
              <CardTitle className="text-card-foreground">Soporte 24/7</CardTitle>
              <CardDescription>Atención al cliente disponible las 24 horas para ayudarte.</CardDescription>
            </CardHeader>
          </Card>
        </div>
      </section>

      {/* User Type Selection */}
      <section className="py-16 bg-muted">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12 text-foreground">Accede según tu rol</h2>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <Card className="hover:shadow-lg transition-shadow border-border">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-card-foreground">
                  <ShoppingBag className="h-6 w-6 text-primary" />
                  Soy Cliente
                </CardTitle>
                <CardDescription>
                  Explora nuestro catálogo, agrega productos al carrito y realiza tus pedidos.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button asChild className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                  <Link href="/auth/sign-up?role=customer">Registrarme como Cliente</Link>
                </Button>
                <Button asChild variant="outline" className="w-full bg-transparent">
                  <Link href="/demo/store">
                    <Play className="h-4 w-4 mr-2" />
                    Probar Demo Cliente
                  </Link>
                </Button>
              </CardContent>
            </Card>
            <Card className="hover:shadow-lg transition-shadow border-border">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-card-foreground">
                  <Truck className="h-6 w-6 text-accent" />
                  Soy Trabajador
                </CardTitle>
                <CardDescription>
                  Gestiona los pedidos asignados, actualiza estados y completa entregas.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button
                  asChild
                  variant="outline"
                  className="w-full border-accent text-accent hover:bg-accent hover:text-accent-foreground bg-transparent"
                >
                  <Link href="/auth/sign-up?role=worker">Registrarme como Trabajador</Link>
                </Button>
                <Button asChild variant="outline" className="w-full bg-transparent">
                  <Link href="/demo/worker">
                    <Play className="h-4 w-4 mr-2" />
                    Probar Demo Trabajador
                  </Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-border">
        <div className="container mx-auto px-4 text-center text-muted-foreground">
          <p>&copy; 2025 ElectroShop. Todos los derechos reservados.</p>
        </div>
      </footer>
    </div>
  )
}
