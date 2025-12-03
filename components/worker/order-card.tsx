"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Package, CheckCircle, Clock, Truck, XCircle, PlayCircle, User, Loader2 } from "lucide-react"
import { useState } from "react"
import { createClient } from "@/lib/supabase/client"

interface OrderWithDetails {
  id: string
  status: string
  total: number
  created_at: string
  customer: {
    full_name: string | null
    email: string
  }
  order_items: {
    id: string
    quantity: number
    price: number
    products: {
      name: string
    }
  }[]
}

interface OrderCardProps {
  order: OrderWithDetails
  onStatusUpdate: () => void
}

export function OrderCard({ order, onStatusUpdate }: OrderCardProps) {
  const [isUpdating, setIsUpdating] = useState(false)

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

  const getNextStatus = (currentStatus: string): string | null => {
    const flow: Record<string, string> = {
      assigned: "in_progress",
      in_progress: "completed",
    }
    return flow[currentStatus] || null
  }

  const getNextStatusLabel = (currentStatus: string): string => {
    const labels: Record<string, string> = {
      assigned: "Iniciar Entrega",
      in_progress: "Marcar Completado",
    }
    return labels[currentStatus] || ""
  }

  const updateStatus = async () => {
    const nextStatus = getNextStatus(order.status)
    if (!nextStatus) return

    setIsUpdating(true)
    const supabase = createClient()

    try {
      const { error } = await supabase
        .from("orders")
        .update({ status: nextStatus, updated_at: new Date().toISOString() })
        .eq("id", order.id)

      if (error) throw error
      onStatusUpdate()
    } catch (error) {
      console.error("Error actualizando estado:", error)
      alert("Error al actualizar el estado del pedido")
    } finally {
      setIsUpdating(false)
    }
  }

  const statusConfig = getStatusConfig(order.status)
  const StatusIcon = statusConfig.icon
  const nextStatus = getNextStatus(order.status)

  return (
    <Card className="border-border hover:shadow-md transition-shadow">
      <CardHeader className="flex flex-row items-start justify-between pb-3">
        <div>
          <CardTitle className="text-lg text-card-foreground flex items-center gap-2">
            <Package className="h-5 w-5 text-muted-foreground" />
            Pedido #{order.id.slice(0, 8)}
          </CardTitle>
          <p className="text-sm text-muted-foreground mt-1">
            {new Date(order.created_at).toLocaleDateString("es-ES", {
              year: "numeric",
              month: "short",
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
      <CardContent className="space-y-4">
        {/* Customer Info */}
        <div className="flex items-center gap-3 p-3 bg-muted rounded-lg">
          <User className="h-5 w-5 text-muted-foreground" />
          <div>
            <p className="font-medium text-foreground">{order.customer.full_name || "Cliente"}</p>
            <p className="text-sm text-muted-foreground">{order.customer.email}</p>
          </div>
        </div>

        {/* Order Items */}
        <div>
          <h4 className="text-sm font-semibold text-foreground mb-2">Productos:</h4>
          <div className="space-y-2">
            {order.order_items.map((item) => (
              <div key={item.id} className="flex justify-between items-center text-sm">
                <span className="text-muted-foreground">
                  {item.quantity}x {item.products.name}
                </span>
                <span className="font-medium text-foreground">
                  ${(item.price * item.quantity).toLocaleString("es-ES", { minimumFractionDigits: 2 })}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Total */}
        <div className="flex justify-between items-center pt-3 border-t border-border">
          <span className="font-semibold text-foreground">Total</span>
          <span className="text-xl font-bold text-primary">
            ${order.total.toLocaleString("es-ES", { minimumFractionDigits: 2 })}
          </span>
        </div>

        {/* Action Button */}
        {nextStatus && (
          <Button
            onClick={updateStatus}
            disabled={isUpdating}
            className={`w-full ${
              order.status === "assigned"
                ? "bg-accent text-accent-foreground hover:bg-accent/90"
                : "bg-success text-success-foreground hover:bg-success/90"
            }`}
          >
            {isUpdating ? (
              <>
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                Actualizando...
              </>
            ) : (
              <>
                {order.status === "assigned" ? (
                  <PlayCircle className="h-4 w-4 mr-2" />
                ) : (
                  <CheckCircle className="h-4 w-4 mr-2" />
                )}
                {getNextStatusLabel(order.status)}
              </>
            )}
          </Button>
        )}

        {order.status === "completed" && (
          <div className="flex items-center justify-center gap-2 text-success py-2">
            <CheckCircle className="h-5 w-5" />
            <span className="font-medium">Pedido entregado</span>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
