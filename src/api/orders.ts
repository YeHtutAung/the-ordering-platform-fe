import { http } from './http'

export type CreateOrderPayload = {
  productSlug: string
  customerName: string
  customerEmail?: string
  customerPhone?: string
}

export type OrderResponse = {
  orderCode: string
  status?: string
  createdAt?: string
}

export const createOrder = (tenantSlug: string, payload: CreateOrderPayload) =>
  http<OrderResponse>(`/api/t/${tenantSlug}/orders`, {
    method: 'POST',
    body: JSON.stringify(payload),
  })

export type OrderDetail = {
  orderCode: string
  status?: string
  createdAt?: string
  customerName?: string
  productTitle?: string
  productSlug?: string
  productDescription?: string
  priceAmount?: number
  currency?: string
}

export const getOrderByCode = (tenantSlug: string, orderCode: string) =>
  http<OrderDetail>(`/api/t/${tenantSlug}/orders/by-code/${orderCode}`)
