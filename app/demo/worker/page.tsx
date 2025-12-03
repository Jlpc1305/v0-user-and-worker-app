"use client"

import { useState } from "react"
import { StatsCard } from "@/components/worker/stats-card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Package, Truck, CheckCircle, Clock, Info, User } from "lucide-react"

// Datos de demostración
const demoOrders = [
  {
    id: "demo-1",
    status: "assigned",
    total: 1299.99,
    created_at: new Date().toISOString(),
    customer: { full_name: "Juan Pérez", email: "juan@ejemplo.com" },
    order_items: [{ id: "1", quantity: 1, price: 1299.99, products: { name: 'MacBook Pro 14"' } }],
  },
  {
    id: "demo-2",
    status: "in_progress",
    total: 899.99,
    created_at: new Date(Date.now() - 86400000).toISOString(),
    customer: { full_name: "María García", email: "maria@ejemplo.com" },
    order_items: [
      { id: "2", quantity: 1, price: 799.99, products: { name: "iPhone 15 Pro" } },
      { id: "3", quantity: 2, price: 50.0, products: { name: "AirPods Pro" } },
    ],
  },
  {
    id: "demo-3",
    status: "completed",
    total: 349.99,
    created_at: new Date(Date.now() - 172800000).toISOString(),
    customer: { full_name: "Carlos López", email: "carlos@ejemplo.com" },
    order_items: [{ id: "4", quantity: 1, price: 349.99, products: { name: "Sony WH-1000XM5" } }],
  },
  {
    id: "demo-4",
    status: "assigned",
    total: 599.99,
    created_at: new Date(Date.now() - 3600000).toISOString(),
    customer: { full_name: "Ana Martínez", email: "ana@ejemplo.com" },
    order_items: [{ id: "5", quantity: 1, price: 599.99, products: { name: "Samsung Galaxy S24" } }],
  },
]

const statusLabels: Record<string, string> = {
  assigned: "Asignado",
  in_progress: "En Proceso",
  completed: "Completado",
}

const statusColors: Record<string, string> = {
  assigned: "bg-warning/20 text-warning border-warning/30",
  in_progress: "bg-accent/20 text-accent border-accent/30",
  completed: "bg-success/20 text-success border-success/30",
}

export default function DemoWorkerPage() {
  const [orders, setOrders] = useState(demoOrders)
  const [activeTab, setActiveTab] = useState("all")

  const handleStatusUpdate = (orderId: string) => {
    setOrders(
      orders.map((order) => {
        if (order.id === orderId) {
          const nextStatus =
            order.status === "assigned" ? "in_progress" : order.status === "in_progress" ? "completed" : order.status
          return { ...order, status: nextStatus }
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
      {/* Demo Banner */}
      <Alert className="mb-6 border-accent/50 bg-accent/10">
        <Info className="h-4 w-4 text-accent" />
        <AlertDescription className="text-accent">
          Modo Demo: Estás viendo pedidos de ejemplo. Regístrate como trabajador para gestionar pedidos reales.
        </AlertDescription>
      </Alert>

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
                          order.status === "assigned"
                            ? "w-full bg-accent text-accent-foreground hover:bg-accent/90"
                            : "w-full bg-success text-success-foreground hover:bg-success/90"
                        }
                      >
                        {order.status === "assigned" ? (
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
          </TabsContent>
        ))}
      </Tabs>
    </div>
  )
}
