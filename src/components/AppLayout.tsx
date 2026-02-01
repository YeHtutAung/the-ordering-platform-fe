import { Layout, Button, Typography, Space } from 'antd'
import { Outlet } from 'react-router-dom'
import { useAuth } from 'react-oidc-context'

const { Header, Content, Footer } = Layout
const { Title } = Typography

export const AppLayout = () => {
  const auth = useAuth()

  const handleLogin = () => {
    auth.signinRedirect().catch(() => undefined)
  }

  const handleLogout = () => {
    if (auth.signoutRedirect) {
      auth.signoutRedirect().catch(() => auth.removeUser())
      return
    }
    auth.removeUser()
  }

  return (
    <Layout className="app-shell">
      <Header className="app-header">
        <Title level={3} className="app-title">Pre-order Platform</Title>
        <Space size="middle">
          {!auth.isAuthenticated ? (
            <Button type="primary" onClick={handleLogin} loading={auth.isLoading}>
              Admin Login
            </Button>
          ) : (
            <>
              <span>{auth.user?.profile?.email || auth.user?.profile?.name}</span>
              <Button onClick={handleLogout}>Logout</Button>
            </>
          )}
        </Space>
      </Header>
      <Content className="app-content">
        <div className="content-container">
          <Outlet />
        </div>
      </Content>
      <Footer className="app-footer">© 2026 Pre-order Platform</Footer>
    </Layout>
  )
}
