import { useEffect } from 'react'
import { Result } from 'antd'
import { useNavigate } from 'react-router-dom'
import { useAuth } from 'react-oidc-context'

export const CallbackPage = () => {
  const auth = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    auth
      .signinRedirectCallback()
      .then(() => navigate('/app', { replace: true }))
      .catch(() => navigate('/app', { replace: true }))
  }, [auth, navigate])

  return <Result status="info" title="Signing you in..." />
}
