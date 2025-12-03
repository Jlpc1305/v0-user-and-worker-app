"use client"

import Image from "next/image"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ShoppingCart, Check } from "lucide-react"
import { useCart } from "@/lib/cart-context"
import type { Product } from "@/lib/types"
import { useState } from "react"

interface ProductCardProps {
  product: Product
  isDemo?: boolean
}

export function ProductCard({ product, isDemo }: ProductCardProps) {
  const { addItem, items } = useCart()
  const [added, setAdded] = useState(false)

  const isInCart = items.some((item) => item.product.id === product.id)

  const handleAddToCart = () => {
    addItem(product)
    setAdded(true)
    setTimeout(() => setAdded(false), 1500)
  }

  const getCategoryLabel = (category: string) => {
    const labels: Record<string, string> = {
      smartphones: "Smartphones",
      laptops: "Laptops",
      tablets: "Tablets",
      audio: "Audio",
      tv: "TV",
      gaming: "Gaming",
      wearables: "Wearables",
      cameras: "Cámaras",
    }
    return labels[category] || category
  }

  return (
    <Card className="group overflow-hidden border-border hover:shadow-lg transition-shadow">
      <div className="relative aspect-square bg-muted overflow-hidden">
        <Image
          src={product.image_url || "/placeholder.svg?height=300&width=300"}
          alt={product.name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <Badge className="absolute top-3 left-3 bg-primary text-primary-foreground">
          {getCategoryLabel(product.category)}
        </Badge>
        {product.stock <= 5 && product.stock > 0 && (
          <Badge className="absolute top-3 right-3 bg-warning text-warning-foreground">
            Últimas {product.stock} unidades
          </Badge>
        )}
        {product.stock === 0 && (
          <Badge className="absolute top-3 right-3 bg-destructive text-destructive-foreground">Agotado</Badge>
        )}
      </div>
      <CardContent className="p-4">
        <h3 className="font-semibold text-card-foreground line-clamp-1">{product.name}</h3>
        <p className="text-sm text-muted-foreground line-clamp-2 mt-1 min-h-[40px]">{product.description}</p>
        <p className="text-2xl font-bold text-primary mt-2">
          ${product.price.toLocaleString("es-ES", { minimumFractionDigits: 2 })}
        </p>
      </CardContent>
      <CardFooter className="p-4 pt-0">
        <Button
          onClick={handleAddToCart}
          disabled={product.stock === 0 || isDemo}
          className={`w-full transition-all ${
            added || isInCart
              ? "bg-success text-success-foreground hover:bg-success/90"
              : "bg-primary text-primary-foreground hover:bg-primary/90"
          }`}
        >
          {added ? (
            <>
              <Check className="h-4 w-4 mr-2" />
              Añadido
            </>
          ) : isInCart ? (
            <>
              <Check className="h-4 w-4 mr-2" />
              En el carrito
            </>
          ) : (
            <>
              <ShoppingCart className="h-4 w-4 mr-2" />
              Añadir al carrito
            </>
          )}
        </Button>
      </CardFooter>
    </Card>
  )
}
