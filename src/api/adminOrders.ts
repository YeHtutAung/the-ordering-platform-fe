import { useMemo } from 'react'
import { useAuthedHttp } from './authedHttp'

export type AdminOrderRow = {
  id: string
  orderCode: string
  status?: string
  customerName?: string
  productTitle?: string
  createdAt?: string
}

export type OrderUpdatePayload = {
  status?: string
  paymentReference?: string
  adminNote?: string
}

export type OrderQuery = {
  status?: string
  page?: number
  size?: number
}

export type OrderListResponse =
  | AdminOrderRow[]
  | {
      items?: AdminOrderRow[]
      data?: AdminOrderRow[]
      total?: number
    }

export const useAdminOrdersApi = () => {
  const authedHttp = useAuthedHttp()

  return useMemo(() => {
    return {
      listOrders: (tenantSlug: string, query: OrderQuery) => {
        const params = new URLSearchParams()
        if (query.status && query.status !== 'ALL') params.set('status', query.status)
        if (query.page != null) params.set('page', String(query.page))
        if (query.size != null) params.set('size', String(query.size))
        const qs = params.toString()
        return authedHttp<OrderListResponse>(`/api/t/${tenantSlug}/admin/orders${qs ? `?${qs}` : ''}`)
      },
      updateOrder: (tenantSlug: string, orderId: string, payload: OrderUpdatePayload) =>
        authedHttp(`/api/t/${tenantSlug}/admin/orders/${orderId}`, {
          method: 'PATCH',
          body: JSON.stringify(payload),
        }),
    }
  }, [authedHttp])
}
