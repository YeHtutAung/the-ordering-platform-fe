import { useMemo } from 'react'
import { useAuthedHttp } from './authedHttp'
import type { TenantMembership } from '../types'

export const useAdminApi = () => {
  const authedHttp = useAuthedHttp()

  return useMemo(() => {
    return {
      getMyTenants: () => authedHttp<TenantMembership[]>('/api/me/tenants'),
    }
  }, [authedHttp])
}
