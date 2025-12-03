"use client"

import { useState, useMemo } from "react"
import { mockProducts } from "@/lib/mock-data"
import { ProductCard } from "@/components/store/product-card"
import { CategoryFilter } from "@/components/store/category-filter"
import { Input } from "@/components/ui/input"
import { Search } from "lucide-react"

export default function StorePage() {
  const [search, setSearch] = useState("")
  const [category, setCategory] = useState<string | null>(null)

  const filteredProducts = useMemo(() => {
    return mockProducts.filter((product) => {
      const matchesSearch =
        product.name.toLowerCase().includes(search.toLowerCase()) ||
        product.description?.toLowerCase().includes(search.toLowerCase())
      const matchesCategory = !category || product.category === category
      return matchesSearch && matchesCategory
    })
  }, [search, category])

  return (
    <div className="container mx-auto px-4 py-8">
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
      {filteredProducts.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-muted-foreground text-lg">No se encontraron productos</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  )
}
