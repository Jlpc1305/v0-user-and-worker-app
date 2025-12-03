"use client"

import { useEffect, useState, useCallback } from "react"
import { createClient } from "@/lib/supabase/client"
import { OrderCard } from "@/components/worker/order-card"
import { StatsCard } from "@/components/worker/stats-card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Package, Truck, CheckCircle, Clock, Loader2, Inbox } from "lucide-react"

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

export default function WorkerPage() {
  const [orders, setOrders] = useState<OrderWithDetails[]>([])
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState("all")

  const fetchOrders = useCallback(async () => {
    const supabase = createClient()
    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (!user) return

    const { data } = await supabase
      .from("orders")
      .select(`
        id,
        status,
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
      .eq("worker_id", user.id)
      .order("created_at", { ascending: false })

    const transformedData = (data || []).map((order) => ({
      ...order,
      customer: Array.isArray(order.customer) ? order.customer[0] : order.customer,
    }))

    setOrders(transformedData as OrderWithDetails[])
    setLoading(false)
  }, [])

  useEffect(() => {
    fetchOrders()
  }, [fetchOrders])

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

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="h-8 w-8 animate-spin text-accent" />
      </div>
    )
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
                  No hay pedidos {tab === "all" ? "asignados" : "en esta categoría"}
                </h2>
                <p className="text-muted-foreground">
                  {tab === "all"
                    ? "Cuando te asignen pedidos, aparecerán aquí"
                    : "Los pedidos aparecerán cuando cambien a este estado"}
                </p>
              </div>
            ) : (
              <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                {filterOrders(tab === "all" ? null : tab).map((order) => (
                  <OrderCard key={order.id} order={order} onStatusUpdate={fetchOrders} />
                ))}
              </div>
            )}
          </TabsContent>
        ))}
      </Tabs>
    </div>
  )
}
