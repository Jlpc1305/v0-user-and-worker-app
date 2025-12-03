export type UserRole = "customer" | "worker"

export interface Profile {
  id: string
  email: string
  full_name: string | null
  role: UserRole
  created_at: string
}

export interface Product {
  id: string
  name: string
  description: string | null
  price: number
  category: string
  image_url: string | null
  stock: number
  created_at: string
}

export interface Order {
  id: string
  customer_id: string
  worker_id: string | null
  status: "pending" | "assigned" | "in_progress" | "completed" | "cancelled"
  total: number
  created_at: string
  updated_at: string
}

export interface OrderItem {
  id: string
  order_id: string
  product_id: string
  quantity: number
  price: number
}

export interface CartItem {
  product: Product
  quantity: number
}
