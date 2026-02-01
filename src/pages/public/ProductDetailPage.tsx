import { useEffect, useState } from 'react'
import { Button, Card, Descriptions, Typography } from 'antd'
import { Link, useParams } from 'react-router-dom'
import { apiFetch } from '../../api/client'
import { ErrorState } from '../../components/ErrorState'
import { LoadingState } from '../../components/LoadingState'
import { Product } from '../../types'

const { Title, Paragraph } = Typography

export const ProductDetailPage = () => {
  const { tenantSlug, productSlug } = useParams()
  const [product, setProduct] = useState<Product | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!tenantSlug || !productSlug) return
    setLoading(true)
    apiFetch<Product>(`/api/t/${tenantSlug}/products/${productSlug}`)
      .then((data) => {
        setProduct(data)
        setError(null)
      })
      .catch(() => setError('Unable to load product.'))
      .finally(() => setLoading(false))
  }, [tenantSlug, productSlug])

  if (!tenantSlug || !productSlug) {
    return <ErrorState message="Missing product" description="Provide a tenant and product slug." />
  }

  if (loading) return <LoadingState label="Loading product..." />
  if (error) return <ErrorState message={error} />
  if (!product) return <ErrorState message="Product not found" />

  return (
    <div className="page">
      <div className="page-header">
        <Title level={2}>{product.name}</Title>
        <Paragraph>{product.description}</Paragraph>
      </div>
      <Card className="product-card">
        {product.imageUrl && (
          <img className="product-image" src={product.imageUrl} alt={product.name} />
        )}
        <Descriptions column={1} bordered>
          <Descriptions.Item label="Price">
            {product.price != null ? `${product.currency || 'USD'} ${Number(product.price).toFixed(2)}` : 'N/A'}
          </Descriptions.Item>
          <Descriptions.Item label="Status">
            {product.isActive === false ? 'Paused' : 'Open for pre-order'}
          </Descriptions.Item>
        </Descriptions>
        <div className="actions">
          <Button type="primary">
            <Link to={`/t/${tenantSlug}/checkout/${product.slug}`}>Start pre-order</Link>
          </Button>
          <Button type="link">
            <Link to={`/t/${tenantSlug}`}>Back to storefront</Link>
          </Button>
        </div>
      </Card>
    </div>
  )
}
