import { useMemo } from 'react'
import { useAuth } from 'react-oidc-context'
import { http } from './http'

export const useAuthedHttp = () => {
  const auth = useAuth()

  return useMemo(() => {
    return async <T>(path: string, options: RequestInit = {}, timeoutMs?: number): Promise<T> => {
      const token = auth.user?.access_token
      if (!token) {
        throw { status: 401, message: 'Missing access token' }
      }

      const headers = new Headers(options.headers)
      headers.set('Authorization', `Bearer ${token}`)
      return http<T>(path, { ...options, headers }, timeoutMs)
    }
  }, [auth.user?.access_token])
}
