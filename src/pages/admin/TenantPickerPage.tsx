import { useEffect, useState } from 'react'
import { Card, Col, Empty, Row, Typography } from 'antd'
import { Link } from 'react-router-dom'
import { useAuthedHttp } from '../../api/authedHttp'
import { ErrorState } from '../../components/ErrorState'
import { LoadingState } from '../../components/LoadingState'
import { Tenant } from '../../types'

const { Title, Paragraph } = Typography

export const TenantPickerPage = () => {
  const authedHttp = useAuthedHttp()
  const [tenants, setTenants] = useState<Tenant[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    setLoading(true)
    authedHttp<Tenant[]>('/api/me/tenants')
      .then((data) => {
        setTenants(data || [])
        setError(null)
      })
      .catch(() => setError('Unable to load tenants.'))
      .finally(() => setLoading(false))
  }, [authedHttp])

  if (loading) return <LoadingState label="Loading tenants..." />
  if (error) return <ErrorState message={error} />

  return (
    <div className="page">
      <div className="page-header">
        <Title level={2}>Your tenants</Title>
        <Paragraph>Select a tenant to manage products and orders.</Paragraph>
      </div>

      {tenants.length === 0 ? (
        <Empty description="No tenants assigned" />
      ) : (
        <Row gutter={[16, 16]}>
          {tenants.map((tenant) => (
            <Col xs={24} md={12} lg={8} key={tenant.slug}>
              <Card title={tenant.name || tenant.slug}>
                <Paragraph>{tenant.slug}</Paragraph>
                <div className="actions">
                  <Link to={`/app/${tenant.slug}/orders`}>Manage orders</Link>
                </div>
              </Card>
            </Col>
          ))}
        </Row>
      )}
    </div>
  )
}
