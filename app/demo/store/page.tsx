"use client"

import { useEffect, useState } from "react"
import { createClient } from "@/lib/supabase/client"
import { ProductCard } from "@/components/store/product-card"
import { CategoryFilter } from "@/components/store/category-filter"
import { Input } from "@/components/ui/input"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Search, Loader2, Info } from "lucide-react"
import type { Product } from "@/lib/types"

export default function DemoStorePage() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState("")
  const [category, setCategory] = useState<string | null>(null)

  useEffect(() => {
    const fetchProducts = async () => {
      const supabase = createClient()
      let query = supabase.from("products").select("*").order("created_at", { ascending: false })

      if (category) {
        query = query.eq("category", category)
      }

      const { data } = await query
      setProducts(data || [])
      setLoading(false)
    }

    fetchProducts()
  }, [category])

  const filteredProducts = products.filter(
    (product) =>
      product.name.toLowerCase().includes(search.toLowerCase()) ||
      product.description?.toLowerCase().includes(search.toLowerCase()),
  )

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Demo Banner */}
      <Alert className="mb-6 border-primary/50 bg-primary/10">
        <Info className="h-4 w-4 text-primary" />
        <AlertDescription className="text-primary">
          Modo Demo: Estás explorando la tienda como cliente. Para hacer pedidos reales, regístrate.
        </AlertDescription>
      </Alert>

      {/* Hero */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground mb-2">Catálogo de Productos</h1>
        <p className="text-muted-foreground">Explora nuestra selección de productos electrónicos de alta calidad</p>
      </div>

      {/* Search */}
      <div className="relative mb-6">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
        <Input
          placeholder="Buscar productos..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="pl-10 bg-card"
        />
      </div>

      {/* Filters */}
      <div className="mb-8 overflow-x-auto pb-2">
        <CategoryFilter selected={category} onSelect={setCategory} />
      </div>

      {/* Products Grid */}
      {loading ? (
        <div className="flex items-center justify-center py-20">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      ) : filteredProducts.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-muted-foreground text-lg">No se encontraron productos</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} isDemo />
          ))}
        </div>
      )}
    </div>
  )
}
