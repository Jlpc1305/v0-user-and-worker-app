"use client"

import { useEffect, useState } from "react"
import { createClient } from "@/lib/supabase/client"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Package, CheckCircle, Clock, Truck, XCircle } from "lucide-react"
import { useSearchParams } from "next/navigation"
import { Suspense } from "react"

interface OrderWithItems {
  id: string
  status: string
  total: number
  created_at: string
  order_items: {
    id: string
    quantity: number
    price: number
    products: {
      name: string
      image_url: string | null
    }
  }[]
}

function OrdersContent() {
  const [orders, setOrders] = useState<OrderWithItems[]>([])
  const [loading, setLoading] = useState(true)
  const searchParams = useSearchParams()
  const success = searchParams.get("success")

  useEffect(() => {
    const fetchOrders = async () => {
      const supabase = createClient()
      const { data } = await supabase
        .from("orders")
        .select(`
          id,
          status,
          total,
          created_at,
          order_items (
            id,
            quantity,
            price,
            products (
              name,
              image_url
            )
          )
        `)
        .order("created_at", { ascending: false })

      setOrders((data as unknown as OrderWithItems[]) || [])
      setLoading(false)
    }

    fetchOrders()
  }, [])

  const getStatusConfig = (status: string) => {
    const configs: Record<string, { label: string; icon: typeof Clock; className: string }> = {
      pending: { label: "Pendiente", icon: Clock, className: "bg-warning text-warning-foreground" },
      assigned: { label: "Asignado", icon: Package, className: "bg-primary text-primary-foreground" },
      in_progress: { label: "En Proceso", icon: Truck, className: "bg-accent text-accent-foreground" },
      completed: { label: "Completado", icon: CheckCircle, className: "bg-success text-success-foreground" },
      cancelled: { label: "Cancelado", icon: XCircle, className: "bg-destructive text-destructive-foreground" },
    }
    return configs[status] || configs.pending
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="animate-spin h-8 w-8 border-4 border-primary border-t-transparent rounded-full" />
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {success && (
        <Card className="mb-6 border-success bg-success/10">
          <CardContent className="flex items-center gap-3 py-4">
            <CheckCircle className="h-6 w-6 text-success" />
            <p className="text-success font-medium">¡Pedido creado exitosamente! Un trabajador será asignado pronto.</p>
          </CardContent>
        </Card>
      )}

      <h1 className="text-3xl font-bold text-foreground mb-8">Mis Pedidos</h1>

      {orders.length === 0 ? (
        <div className="text-center py-20">
          <Package className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
          <h2 className="text-xl font-semibold text-foreground mb-2">No tienes pedidos aún</h2>
          <p className="text-muted-foreground">Cuando realices tu primera compra, aparecerá aquí</p>
        </div>
      ) : (
        <div className="space-y-6">
          {orders.map((order) => {
            const statusConfig = getStatusConfig(order.status)
            const StatusIcon = statusConfig.icon

            return (
              <Card key={order.id} className="border-border">
                <CardHeader className="flex flex-row items-center justify-between">
                  <div>
                    <CardTitle className="text-lg text-card-foreground">Pedido #{order.id.slice(0, 8)}</CardTitle>
                    <p className="text-sm text-muted-foreground">
                      {new Date(order.created_at).toLocaleDateString("es-ES", {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </p>
                  </div>
                  <Badge className={statusConfig.className}>
                    <StatusIcon className="h-3 w-3 mr-1" />
                    {statusConfig.label}
                  </Badge>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {order.order_items.map((item) => (
                      <div
                        key={item.id}
                        className="flex justify-between items-center py-2 border-b border-border last:border-0"
                      >
                        <div>
                          <p className="font-medium text-card-foreground">{item.products.name}</p>
                          <p className="text-sm text-muted-foreground">Cantidad: {item.quantity}</p>
                        </div>
                        <p className="font-medium text-foreground">
                          ${(item.price * item.quantity).toLocaleString("es-ES", { minimumFractionDigits: 2 })}
                        </p>
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 pt-4 border-t border-border flex justify-between items-center">
                    <span className="font-semibold text-foreground">Total</span>
                    <span className="text-xl font-bold text-primary">
                      ${order.total.toLocaleString("es-ES", { minimumFractionDigits: 2 })}
                    </span>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      )}
    </div>
  )
}

export default function OrdersPage() {
  return (
    <Suspense
      fallback={
        <div className="flex items-center justify-center py-20">
          <div className="animate-spin h-8 w-8 border-4 border-primary border-t-transparent rounded-full" />
        </div>
      }
    >
      <OrdersContent />
    </Suspense>
  )
}
