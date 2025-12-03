"use client"

import { useEffect, useState, useCallback } from "react"
import { createClient } from "@/lib/supabase/client"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Package, User, Clock, Loader2, Inbox, CheckCircle } from "lucide-react"

interface PendingOrder {
  id: string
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

export default function PendingOrdersPage() {
  const [orders, setOrders] = useState<PendingOrder[]>([])
  const [loading, setLoading] = useState(true)
  const [assigningId, setAssigningId] = useState<string | null>(null)

  const fetchPendingOrders = useCallback(async () => {
    const supabase = createClient()

    const { data } = await supabase
      .from("orders")
      .select(`
        id,
        total,
        created_at,
        customer:profiles!orders_customer_id_fkey (
          full_name,
          email
        ),
        order_items (
          id,
          quantity,
          price,
          products (
            name
          )
        )
      `)
      .eq("status", "pending")
      .is("worker_id", null)
      .order("created_at", { ascending: true })

    const transformedData = (data || []).map((order) => ({
      ...order,
      customer: Array.isArray(order.customer) ? order.customer[0] : order.customer,
    }))

    setOrders(transformedData as PendingOrder[])
    setLoading(false)
  }, [])

  useEffect(() => {
    fetchPendingOrders()
  }, [fetchPendingOrders])

  const assignOrder = async (orderId: string) => {
    setAssigningId(orderId)
    const supabase = createClient()

    try {
      const {
        data: { user },
      } = await supabase.auth.getUser()
      if (!user) throw new Error("No autenticado")

      const { error } = await supabase
        .from("orders")
        .update({
          worker_id: user.id,
          status: "assigned",
          updated_at: new Date().toISOString(),
        })
        .eq("id", orderId)
        .eq("status", "pending")
        .is("worker_id", null)

      if (error) throw error

      fetchPendingOrders()
    } catch (error) {
      console.error("Error asignando pedido:", error)
      alert("Error al asignar el pedido. Puede que otro trabajador lo haya tomado.")
    } finally {
      setAssigningId(null)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="h-8 w-8 animate-spin text-accent" />
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground mb-2">Pedidos Pendientes</h1>
        <p className="text-muted-foreground">Asígnate pedidos disponibles para comenzar a gestionarlos</p>
      </div>

      {orders.length === 0 ? (
        <div className="text-center py-16">
          <Inbox className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
          <h2 className="text-xl font-semibold text-foreground mb-2">No hay pedidos pendientes</h2>
          <p className="text-muted-foreground">Todos los pedidos han sido asignados. Vuelve más tarde.</p>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {orders.map((order) => (
            <Card key={order.id} className="border-border hover:shadow-md transition-shadow">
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
                <Badge className="bg-warning text-warning-foreground">
                  <Clock className="h-3 w-3 mr-1" />
                  Pendiente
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

                {/* Assign Button */}
                <Button
                  onClick={() => assignOrder(order.id)}
                  disabled={assigningId === order.id}
                  className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
                >
                  {assigningId === order.id ? (
                    <>
                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                      Asignando...
                    </>
                  ) : (
                    <>
                      <CheckCircle className="h-4 w-4 mr-2" />
                      Asignarme este pedido
                    </>
                  )}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
