import { http } from './http'
import type { ProductSummary } from '../types'

export const listProducts = (tenantSlug: string) =>
  http<ProductSummary[]>(`/api/t/${tenantSlug}/products`)

export const getProduct = (tenantSlug: string, productSlug: string) =>
  http<ProductSummary>(`/api/t/${tenantSlug}/products/${productSlug}`)
