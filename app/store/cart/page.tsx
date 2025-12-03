"use client"

import { useCart } from "@/lib/cart-context"
import { CartItem } from "@/components/store/cart-item"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { ShoppingBag, ArrowLeft, CheckCircle } from "lucide-react"
import Link from "next/link"
import { useState } from "react"

export default function CartPage() {
  const { items, total, clearCart } = useCart()
  const [orderPlaced, setOrderPlaced] = useState(false)

  const handleCheckout = () => {
    if (items.length === 0) return
    setOrderPlaced(true)
    clearCart()
  }

  if (orderPlaced) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <CheckCircle className="h-24 w-24 mx-auto text-success mb-6" />
        <h1 className="text-2xl font-bold text-foreground mb-2">¡Pedido Realizado!</h1>
        <p className="text-muted-foreground mb-6">
          Tu pedido ha sido procesado correctamente. En una aplicación real, recibirías una confirmación por email.
        </p>
        <div className="flex gap-4 justify-center">
          <Button asChild className="bg-primary text-primary-foreground">
            <Link href="/store">Seguir Comprando</Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/store/orders">Ver Mis Pedidos</Link>
          </Button>
        </div>
      </div>
    )
  }

  if (items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-16">
        <div className="text-center">
          <ShoppingBag className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
          <h1 className="text-2xl font-bold text-foreground mb-2">Tu carrito está vacío</h1>
          <p className="text-muted-foreground mb-6">Explora nuestro catálogo y añade productos a tu carrito</p>
          <Button asChild className="bg-primary text-primary-foreground">
            <Link href="/store">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Volver a la tienda
            </Link>
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex items-center gap-4 mb-8">
        <Button variant="ghost" asChild>
          <Link href="/store">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Seguir comprando
          </Link>
        </Button>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2">
          <Card className="border-border">
            <CardHeader>
              <CardTitle className="text-card-foreground">
                Carrito de Compras ({items.length} {items.length === 1 ? "producto" : "productos"})
              </CardTitle>
            </CardHeader>
            <CardContent>
              {items.map((item) => (
                <CartItem key={item.product.id} item={item} />
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Order Summary */}
        <div>
          <Card className="border-border sticky top-24">
            <CardHeader>
              <CardTitle className="text-card-foreground">Resumen del Pedido</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between text-muted-foreground">
                <span>Subtotal</span>
                <span>${total.toLocaleString("es-ES", { minimumFractionDigits: 2 })}</span>
              </div>
              <div className="flex justify-between text-muted-foreground">
                <span>Envío</span>
                <span className="text-success">Gratis</span>
              </div>
              <Separator />
              <div className="flex justify-between text-lg font-bold text-foreground">
                <span>Total</span>
                <span className="text-primary">${total.toLocaleString("es-ES", { minimumFractionDigits: 2 })}</span>
              </div>
            </CardContent>
            <CardFooter>
              <Button onClick={handleCheckout} className="w-full bg-primary text-primary-foreground">
                Confirmar Pedido
              </Button>
            </CardFooter>
          </Card>
        </div>
      </div>
    </div>
  )
}
