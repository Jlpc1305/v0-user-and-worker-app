"use client"

import { useState } from "react"
import { mockOrders, type MockOrderWithDetails } from "@/lib/mock-data"
import { StatsCard } from "@/components/worker/stats-card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Package, Truck, CheckCircle, Clock, Inbox, User } from "lucide-react"

const statusLabels: Record<string, string> = {
  pending: "Pendiente",
  assigned: "Asignado",
  in_progress: "En Proceso",
  completed: "Completado",
}

const statusColors: Record<string, string> = {
  pending: "bg-warning/20 text-warning border-warning/30",
  assigned: "bg-primary/20 text-primary border-primary/30",
  in_progress: "bg-accent/20 text-accent border-accent/30",
  completed: "bg-success/20 text-success border-success/30",
}

export default function WorkerPage() {
  const [orders, setOrders] = useState<MockOrderWithDetails[]>(mockOrders)
  const [activeTab, setActiveTab] = useState("all")

  const handleStatusUpdate = (orderId: string) => {
    setOrders(
      orders.map((order) => {
        if (order.id === orderId) {
          const nextStatus =
            order.status === "pending"
              ? "assigned"
              : order.status === "assigned"
                ? "in_progress"
                : order.status === "in_progress"
                  ? "completed"
                  : order.status
          return { ...order, status: nextStatus as MockOrderWithDetails["status"] }
        }
        return order
      }),
    )
  }

  const filterOrders = (status: string | null) => {
    if (!status || status === "all") return orders
    return orders.filter((order) => order.status === status)
  }

  const stats = {
    total: orders.length,
    assigned: orders.filter((o) => o.status === "assigned").length,
    inProgress: orders.filter((o) => o.status === "in_progress").length,
    completed: orders.filter((o) => o.status === "completed").length,
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground mb-2">Panel de Trabajador</h1>
        <p className="text-muted-foreground">Gestiona los pedidos asignados y actualiza su estado</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatsCard title="Total Pedidos" value={stats.total} icon={Package} variant="default" />
        <StatsCard title="Asignados" value={stats.assigned} icon={Clock} variant="primary" />
        <StatsCard title="En Proceso" value={stats.inProgress} icon={Truck} variant="accent" />
        <StatsCard title="Completados" value={stats.completed} icon={CheckCircle} variant="success" />
      </div>

      {/* Orders */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="mb-6">
          <TabsTrigger value="all">Todos ({stats.total})</TabsTrigger>
          <TabsTrigger value="assigned">Asignados ({stats.assigned})</TabsTrigger>
          <TabsTrigger value="in_progress">En Proceso ({stats.inProgress})</TabsTrigger>
          <TabsTrigger value="completed">Completados ({stats.completed})</TabsTrigger>
        </TabsList>

        {["all", "assigned", "in_progress", "completed"].map((tab) => (
          <TabsContent key={tab} value={tab}>
            {filterOrders(tab === "all" ? null : tab).length === 0 ? (
              <div className="text-center py-16">
                <Inbox className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
                <h2 className="text-xl font-semibold text-foreground mb-2">
                  No hay pedidos {tab === "all" ? "disponibles" : "en esta categoría"}
                </h2>
                <p className="text-muted-foreground">Los pedidos aparecerán cuando cambien a este estado</p>
              </div>
            ) : (
              <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                {filterOrders(tab === "all" ? null : tab).map((order) => (
                  <Card key={order.id} className="border-border">
                    <CardHeader className="pb-3">
                      <div className="flex items-start justify-between">
                        <div>
                          <CardTitle className="text-lg text-card-foreground">Pedido #{order.id.slice(-4)}</CardTitle>
                          <p className="text-sm text-muted-foreground">
                            {new Date(order.created_at).toLocaleDateString("es-ES", {
                              day: "numeric",
                              month: "short",
                              hour: "2-digit",
                              minute: "2-digit",
                            })}
                          </p>
                        </div>
                        <Badge className={statusColors[order.status]}>{statusLabels[order.status]}</Badge>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {/* Cliente */}
                      <div className="flex items-center gap-3 p-3 bg-muted rounded-lg">
                        <User className="h-5 w-5 text-muted-foreground" />
                        <div>
                          <p className="font-medium text-foreground">{order.customer.full_name}</p>
                          <p className="text-sm text-muted-foreground">{order.customer.email}</p>
                        </div>
                      </div>

                      {/* Productos */}
                      <div className="space-y-2">
                        <p className="text-sm font-medium text-muted-foreground">Productos:</p>
                        {order.order_items.map((item) => (
                          <div key={item.id} className="flex justify-between text-sm">
                            <span className="text-foreground">
                              {item.quantity}x {item.products.name}
                            </span>
                            <span className="text-muted-foreground">${item.price.toFixed(2)}</span>
                          </div>
                        ))}
                      </div>

                      {/* Total */}
                      <div className="flex justify-between pt-3 border-t border-border">
                        <span className="font-medium text-foreground">Total</span>
                        <span className="font-bold text-primary">${order.total.toFixed(2)}</span>
                      </div>

                      {/* Acciones */}
                      {order.status !== "completed" && (
                        <Button
                          onClick={() => handleStatusUpdate(order.id)}
                          className={
                            order.status === "pending"
                              ? "w-full bg-primary text-primary-foreground hover:bg-primary/90"
                              : order.status === "assigned"
                                ? "w-full bg-accent text-accent-foreground hover:bg-accent/90"
                                : "w-full bg-success text-success-foreground hover:bg-success/90"
                          }
                        >
                          {order.status === "pending" ? (
                            <>
                              <Package className="h-4 w-4 mr-2" />
                              Asignarme Pedido
                            </>
                          ) : order.status === "assigned" ? (
                            <>
                              <Truck className="h-4 w-4 mr-2" />
                              Iniciar Entrega
                            </>
                          ) : (
                            <>
                              <CheckCircle className="h-4 w-4 mr-2" />
                              Marcar Completado
                            </>
                          )}
                        </Button>
                      )}
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>
        ))}
      </Tabs>
    </div>
  )
}
