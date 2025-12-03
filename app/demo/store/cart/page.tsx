"use client"

import { useCart } from "@/lib/cart-context"
import { CartItem } from "@/components/store/cart-item"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { ShoppingBag, ArrowLeft, Info } from "lucide-react"
import Link from "next/link"

export default function DemoCartPage() {
  const { items, total, clearCart } = useCart()

  if (items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <ShoppingBag className="h-24 w-24 mx-auto text-muted-foreground mb-6" />
        <h1 className="text-2xl font-bold text-foreground mb-2">Tu carrito está vacío</h1>
        <p className="text-muted-foreground mb-6">Agrega productos desde el catálogo</p>
        <Button asChild className="bg-primary text-primary-foreground hover:bg-primary/90">
          <Link href="/demo/store">Ver Productos</Link>
        </Button>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Demo Banner */}
      <Alert className="mb-6 border-primary/50 bg-primary/10">
        <Info className="h-4 w-4 text-primary" />
        <AlertDescription className="text-primary">
          Modo Demo: No puedes realizar pedidos reales. Regístrate para completar tu compra.
        </AlertDescription>
      </Alert>

      <div className="mb-6">
        <Button asChild variant="ghost" className="text-muted-foreground hover:text-foreground">
          <Link href="/demo/store">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Seguir comprando
          </Link>
        </Button>
      </div>

      <h1 className="text-3xl font-bold text-foreground mb-8">Carrito de Compras</h1>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          {items.map((item) => (
            <CartItem key={item.product.id} item={item} />
          ))}
        </div>

        <div>
          <Card className="sticky top-4 border-border">
            <CardHeader>
              <CardTitle className="text-card-foreground">Resumen del Pedido</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between text-muted-foreground">
                <span>Subtotal</span>
                <span>${total.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-muted-foreground">
                <span>Envío</span>
                <span>Gratis</span>
              </div>
              <div className="border-t border-border pt-4">
                <div className="flex justify-between font-bold text-lg text-foreground">
                  <span>Total</span>
                  <span className="text-primary">${total.toFixed(2)}</span>
                </div>
              </div>
              <Button asChild className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                <Link href="/auth/sign-up?role=customer">Registrarse para Comprar</Link>
              </Button>
              <Button variant="outline" className="w-full bg-transparent" onClick={clearCart}>
                Vaciar Carrito
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
