import { API_BASE_URL, isDev } from '../config/env'

export type ApiError = {
  status: number
  message: string
  details?: unknown
}

const buildUrl = (path: string) => {
  if (path.startsWith('http')) return path
  if (path.startsWith('/api')) return path
  if (isDev) return `/api${path.startsWith('/') ? '' : '/'}${path}`
  return `${API_BASE_URL}${path.startsWith('/') ? '' : '/'}${path}`
}

const parseBody = async (response: Response) => {
  const contentType = response.headers.get('content-type') || ''
  if (contentType.includes('application/json')) {
    return response.json()
  }
  return response.text()
}

export const http = async <T>(
  path: string,
  options: RequestInit = {},
  timeoutMs = 15000
): Promise<T> => {
  const controller = new AbortController()
  const timeoutId = window.setTimeout(() => controller.abort(), timeoutMs)

  try {
    const headers = new Headers(options.headers)
    if (options.body && !headers.has('Content-Type')) {
      headers.set('Content-Type', 'application/json')
    }

    const response = await fetch(buildUrl(path), {
      ...options,
      headers,
      signal: controller.signal,
    })

    if (!response.ok) {
      const details = await parseBody(response).catch(() => undefined)
      const error: ApiError = {
        status: response.status,
        message: response.statusText || 'Request failed',
        details,
      }
      throw error
    }

    if (response.status === 204) {
      return undefined as T
    }

    return (await parseBody(response)) as T
  } catch (error) {
    if (error instanceof DOMException && error.name === 'AbortError') {
      throw { status: 408, message: 'Request timeout' } satisfies ApiError
    }
    if (typeof error === 'object' && error && 'status' in error && 'message' in error) {
      throw error as ApiError
    }
    throw { status: 500, message: 'Unexpected error', details: error } satisfies ApiError
  } finally {
    window.clearTimeout(timeoutId)
  }
}
