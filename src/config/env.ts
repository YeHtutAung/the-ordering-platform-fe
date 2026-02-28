export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8081'
export const IAS_AUTHORITY = import.meta.env.VITE_IAS_AUTHORITY || 'http://localhost:9000'
export const OIDC_CLIENT_ID = import.meta.env.VITE_OIDC_CLIENT_ID || 'preorder-web'
export const REDIRECT_URI = import.meta.env.VITE_REDIRECT_URI || `${window.location.origin}/callback`

export const isDev = import.meta.env.DEV
