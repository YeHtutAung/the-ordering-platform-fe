import { Layout, Menu, Typography, Button, Space, Breadcrumb } from 'antd'
import { NavLink, Outlet, useLocation, useParams } from 'react-router-dom'
import { useAuth } from 'react-oidc-context'

const { Header, Content, Sider } = Layout
const { Title, Text } = Typography

export const AdminLayout = () => {
  const auth = useAuth()
  const { tenantSlug } = useParams()
  const location = useLocation()

  const menuItems = tenantSlug
    ? [
        {
          key: 'products',
          label: <NavLink to={`/app/${tenantSlug}/products`}>Products</NavLink>,
        },
        {
          key: 'orders',
          label: <NavLink to={`/app/${tenantSlug}/orders`}>Orders</NavLink>,
        },
        {
          key: 'tenants',
          label: <NavLink to="/app">Back to Tenants</NavLink>,
        },
      ]
    : []

  const selectedKey = location.pathname.includes('/orders')
    ? 'orders'
    : location.pathname.includes('/products')
    ? 'products'
    : ''

  const breadcrumbItems = tenantSlug
    ? [
        { title: <NavLink to="/app">Tenants</NavLink> },
        { title: tenantSlug },
        { title: selectedKey ? selectedKey[0].toUpperCase() + selectedKey.slice(1) : 'Overview' },
      ]
    : [{ title: 'Tenants' }]

  return (
    <Layout className="admin-shell">
      <Header className="admin-header">
        <div className="admin-brand">
          <Title level={3}>Pre-order Admin</Title>
          <Text type="secondary">Tenant ops for sellers</Text>
        </div>
        <Space size="middle" className="admin-actions">
          <NavLink to="/app">Tenants</NavLink>
          {auth.user?.profile?.email && (
            <Text type="secondary">{String(auth.user.profile.email)}</Text>
          )}
          <Button
            onClick={() => auth.signoutRedirect({ post_logout_redirect_uri: window.location.origin })}
          >
            Sign out
          </Button>
        </Space>
      </Header>
      <Layout className="admin-body">
        {tenantSlug && (
          <Sider width={220} className="admin-sider">
            <Menu
              mode="inline"
              selectedKeys={selectedKey ? [selectedKey] : []}
              className="admin-menu"
              items={menuItems}
            />
          </Sider>
        )}
        <Content className="admin-content">
          <Breadcrumb className="admin-breadcrumb" items={breadcrumbItems} />
          <Outlet />
        </Content>
      </Layout>
    </Layout>
  )
}
