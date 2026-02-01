import { useEffect, useState } from 'react'
import { Card, Col, Empty, Row, Typography } from 'antd'
import { Link, useNavigate } from 'react-router-dom'
import { useAdminApi } from '../../api/admin'
import { ErrorState } from '../../components/ErrorState'
import { LoadingState } from '../../components/LoadingState'
import type { TenantMembership } from '../../types'

const { Title, Paragraph, Text } = Typography

export const AppHomePage = () => {
  const adminApi = useAdminApi()
  const navigate = useNavigate()
  const [tenants, setTenants] = useState<TenantMembership[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    setLoading(true)
    adminApi
      .getMyTenants()
      .then((data) => {
        setTenants(data || [])
        setError(null)
      })
      .catch(() => setError('Unable to load tenants.'))
      .finally(() => setLoading(false))
  }, [adminApi])

  if (loading) return <LoadingState label="Loading tenants..." />
  if (error) return <ErrorState message={error} />

  return (
    <div className="page">
      <div className="page-header">
        <Title level={2}>Your tenants</Title>
        <Paragraph>Select a tenant to manage products and orders.</Paragraph>
      </div>

      {tenants.length === 0 ? (
        <Empty
          description="You don't belong to any tenant yet."
        >
          <Text type="secondary">
            Ask a platform owner to grant access or use a self-serve onboarding endpoint if available.
          </Text>
        </Empty>
      ) : (
        <Row gutter={[16, 16]}>
          {tenants.map((tenant) => (
            <Col xs={24} md={12} lg={8} key={tenant.tenantId || tenant.tenantSlug}>
              <Card
                title={tenant.tenantName || tenant.tenantSlug}
                onClick={() => navigate(`/app/${tenant.tenantSlug}/products`)}
                hoverable
              >
                <Paragraph>{tenant.tenantSlug}</Paragraph>
                {tenant.role && <Paragraph type="secondary">Role: {tenant.role}</Paragraph>}
                <div className="actions">
                  <Link to={`/app/${tenant.tenantSlug}/orders`}>Orders</Link>
                  <Link to={`/app/${tenant.tenantSlug}/products`}>Products</Link>
                </div>
              </Card>
            </Col>
          ))}
        </Row>
      )}
    </div>
  )
}
