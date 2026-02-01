import { Layout, Typography } from 'antd'
import { Outlet, useParams } from 'react-router-dom'

const { Header, Content } = Layout
const { Title, Text } = Typography

export const PublicLayout = () => {
  const { tenantSlug } = useParams()

  return (
    <Layout className="public-shell">
      <Header className="public-header">
        <div className="public-brand">
          <Title level={3}>Pre-order</Title>
          <Text type="secondary">{tenantSlug ? `Tenant: ${tenantSlug}` : 'Multi-tenant storefront'}</Text>
        </div>
      </Header>
      <Content className="public-content">
        <Outlet />
      </Content>
    </Layout>
  )
}
