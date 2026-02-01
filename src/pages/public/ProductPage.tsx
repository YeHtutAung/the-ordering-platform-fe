import { useCallback, useEffect, useState } from 'react'
import { Button, Card, Empty, Skeleton, Typography } from 'antd'
import { Link, useParams } from 'react-router-dom'
import { getProduct } from '../../api/products'
import type { ProductSummary } from '../../types'

const { Title, Paragraph, Text } = Typography

export const ProductPage = () => {
  const { tenantSlug, productSlug } = useParams()
  const [product, setProduct] = useState<ProductSummary | null>(null)
  const [loading, setLoading] = useState(true)
  const [notFound, setNotFound] = useState(false)

  const loadProduct = useCallback(async () => {
    if (!tenantSlug || !productSlug) return
    setLoading(true)
    setNotFound(false)

    try {
      const data = await getProduct(tenantSlug, productSlug)
      setProduct(data)
    } catch (error) {
      if (typeof error === 'object' && error && 'status' in error && error.status === 404) {
        setNotFound(true)
      }
    } finally {
      setLoading(false)
    }
  }, [tenantSlug, productSlug])

  useEffect(() => {
    loadProduct()
  }, [loadProduct])

  if (loading) {
    return (
      <Card>
        <Skeleton active paragraph={{ rows: 4 }} />
      </Card>
    )
  }

  if (notFound || !product) {
    return (
      <Card>
        <Empty
          description="We couldn't find that product."
        />
        <div style={{ marginTop: 16 }}>
          <Button type="primary">
            <Link to={`/t/${tenantSlug}`}>Back to storefront</Link>
          </Button>
        </div>
      </Card>
    )
  }

  return (
    <Card>
      <Title level={2}>{product.title}</Title>
      <Paragraph>{product.description || 'No description provided.'}</Paragraph>
      <Text strong>
        {product.currency || 'USD'}{' '}
        {product.priceAmount != null ? product.priceAmount.toFixed(2) : '—'}
      </Text>
      <div className="param-row" style={{ marginTop: 16 }}>
        <Button type="primary">
          <Link to={`/t/${tenantSlug}/checkout/${product.slug}`}>Pre-order</Link>
        </Button>
        <Button type="link">
          <Link to={`/t/${tenantSlug}/check-order`}>Check order</Link>
        </Button>
      </div>
    </Card>
  )
}
