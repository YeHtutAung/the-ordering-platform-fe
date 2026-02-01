import { useCallback, useEffect, useState } from 'react'
import { Alert, Button, Card, Col, Row, Skeleton, Typography } from 'antd'
import { Link, useParams } from 'react-router-dom'
import { listProducts } from '../../api/products'
import type { ProductSummary } from '../../types'

const { Title, Paragraph, Text } = Typography

export const StorefrontPage = () => {
  const { tenantSlug } = useParams()
  const [products, setProducts] = useState<ProductSummary[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const loadProducts = useCallback(async () => {
    if (!tenantSlug) return
    setLoading(true)
    setError(null)

    try {
      const data = await listProducts(tenantSlug)
      setProducts(data || [])
    } catch {
      setError('Unable to load products. Please try again.')
    } finally {
      setLoading(false)
    }
  }, [tenantSlug])

  useEffect(() => {
    loadProducts()
  }, [loadProducts])

  return (
    <div>
      <div className="page-header">
        <Title level={2}>Storefront</Title>
        <Paragraph>Tenant: <Text code>{tenantSlug}</Text></Paragraph>
      </div>

      {error && (
        <Alert
          type="error"
          message={error}
          action={
            <Button size="small" onClick={loadProducts}>
              Retry
            </Button>
          }
          style={{ marginBottom: 16 }}
          showIcon
        />
      )}

      {loading ? (
        <Row gutter={[16, 16]}>
          {Array.from({ length: 6 }).map((_, index) => (
            <Col xs={24} md={12} lg={8} key={`skeleton-${index}`}>
              <Card>
                <Skeleton active paragraph={{ rows: 3 }} />
              </Card>
            </Col>
          ))}
        </Row>
      ) : (
        <Row gutter={[16, 16]}>
          {products.map((product) => (
            <Col xs={24} md={12} lg={8} key={product.id || product.slug}>
              <Card
                title={product.title}
                actions={[
                  <Link
                    key="view"
                    to={`/t/${tenantSlug}/p/${product.slug}`}
                  >
                    View
                  </Link>,
                ]}
              >
                <Paragraph ellipsis={{ rows: 3 }}>
                  {product.description || 'No description provided.'}
                </Paragraph>
                <Text strong>
                  {product.currency || 'USD'}{' '}
                  {product.priceAmount != null ? product.priceAmount.toFixed(2) : '—'}
                </Text>
              </Card>
            </Col>
          ))}
        </Row>
      )}
    </div>
  )
}
