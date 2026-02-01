import { useEffect, useRef } from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from 'react-oidc-context'
import { LoadingState } from './LoadingState'

export const ProtectedRoute = ({ children }: { children: JSX.Element }) => {
  const auth = useAuth()
  const location = useLocation()
  const redirectingRef = useRef(false)

  useEffect(() => {
    if (!auth.isLoading && !auth.isAuthenticated && !redirectingRef.current) {
      redirectingRef.current = true
      auth.signinRedirect({ state: { from: location.pathname } }).catch(() => {
        redirectingRef.current = false
      })
    }
  }, [auth, location.pathname])

  if (auth.isLoading) {
    return <LoadingState label="Checking session..." />
  }

  if (!auth.isAuthenticated) {
    return <LoadingState label="Redirecting to login..." />
  }

  return children
}
