export type OrderStatus = 'PENDING' | 'CONFIRMED' | 'READY' | 'FULFILLED' | 'CANCELLED' | 'UNKNOWN'

export type Tenant = {
  id?: string
  name?: string
  slug: string
}

export type TenantMembership = {
  tenantId: string
  tenantSlug: string
  tenantName?: string
  role?: string
}

export type Product = {
  id?: string
  name: string
  slug: string
  description?: string
  price?: number
  currency?: string
  imageUrl?: string
  isActive?: boolean
  [key: string]: unknown
}

export type ProductSummary = {
  id: string
  slug: string
  title: string
  description?: string
  priceAmount?: number
  currency?: string
}

export type OrderItem = {
  productSlug?: string
  productName?: string
  quantity?: number
  unitPrice?: number
  lineTotal?: number
}

export type Order = {
  id?: string
  orderCode?: string
  status?: OrderStatus
  total?: number
  currency?: string
  customerName?: string
  items?: OrderItem[]
  createdAt?: string
  [key: string]: unknown
}

export type AdminOrder = Order & {
  tenantSlug?: string
}
