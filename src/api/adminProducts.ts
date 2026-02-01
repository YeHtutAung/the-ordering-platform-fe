import { useMemo } from 'react'
import { useAuthedHttp } from './authedHttp'

export type AdminProduct = {
  id: string
  title: string
  slug: string
  description?: string
  priceAmount?: number
  currency?: string
  isActive?: boolean
}

export type AdminProductPayload = {
  title: string
  slug: string
  description?: string
  priceAmount?: number
  currency?: string
  isActive?: boolean
}

export const useAdminProductsApi = () => {
  const authedHttp = useAuthedHttp()

  return useMemo(() => {
    return {
      listProductsAdmin: (tenantSlug: string) =>
        authedHttp<AdminProduct[]>(`/api/t/${tenantSlug}/products`),
      createProduct: (tenantSlug: string, payload: AdminProductPayload) =>
        authedHttp<AdminProduct>(`/api/t/${tenantSlug}/admin/products`, {
          method: 'POST',
          body: JSON.stringify(payload),
        }),
      updateProduct: (tenantSlug: string, productId: string, payload: AdminProductPayload) =>
        authedHttp<AdminProduct>(`/api/t/${tenantSlug}/admin/products/${productId}`, {
          method: 'PATCH',
          body: JSON.stringify(payload),
        }),
    }
  }, [authedHttp])
}
