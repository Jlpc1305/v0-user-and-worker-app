"use client"

import { useState } from "react"
import { mockOrders } from "@/lib/mock-data"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Package, CheckCircle, Clock, Truck, XCircle } from "lucide-react"

export default function OrdersPage() {
  const [orders] = useState(
    mockOrders.slice(0, 3).map((order) => ({
      ...order,
      id: `client-${order.id}`,
    })),
  )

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

  return (
    <div className="container mx-auto px-4 py-8">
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
                    <CardTitle className="text-lg text-card-foreground">Pedido #{order.id.slice(-4)}</CardTitle>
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
