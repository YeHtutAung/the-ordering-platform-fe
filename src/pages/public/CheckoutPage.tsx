import { useCallback, useEffect, useState } from 'react'
import { Button, Card, Form, Input, Skeleton, Typography, Alert, Result } from 'antd'
import { Link, useParams } from 'react-router-dom'
import dayjs from 'dayjs'
import { getProduct } from '../../api/products'
import { createOrder, type OrderResponse } from '../../api/orders'
import type { ProductSummary } from '../../types'

const { Title, Paragraph, Text } = Typography

type CheckoutFormValues = {
  customerName: string
  customerEmail?: string
  customerPhone?: string
}

export const CheckoutPage = () => {
  const { tenantSlug, productSlug } = useParams()
  const [product, setProduct] = useState<ProductSummary | null>(null)
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [order, setOrder] = useState<OrderResponse | null>(null)

  const loadProduct = useCallback(async () => {
    if (!tenantSlug || !productSlug) return
    setLoading(true)
    setError(null)

    try {
      const data = await getProduct(tenantSlug, productSlug)
      setProduct(data)
    } catch {
      setError('Unable to load product.')
    } finally {
      setLoading(false)
    }
  }, [tenantSlug, productSlug])

  useEffect(() => {
    loadProduct()
  }, [loadProduct])

  const onFinish = async (values: CheckoutFormValues) => {
    if (!tenantSlug || !productSlug) return
    setSubmitting(true)
    setError(null)

    try {
      const result = await createOrder(tenantSlug, {
        productSlug,
        customerName: values.customerName,
        customerEmail: values.customerEmail || undefined,
        customerPhone: values.customerPhone || undefined,
      })
      setOrder(result)
    } catch {
      setError('Unable to place order. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) {
    return (
      <Card>
        <Skeleton active paragraph={{ rows: 4 }} />
      </Card>
    )
  }

  if (order?.orderCode) {
    const createdAt = order.createdAt ? dayjs(order.createdAt).format('MMM D, YYYY h:mm A') : '—'
    return (
      <Result
        status="success"
        title="Pre-order confirmed"
        subTitle="Keep your order code for tracking."
        extra={[
          <Button type="primary" key="check">
            <Link to={`/t/${tenantSlug}/check-order?code=${encodeURIComponent(order.orderCode)}`}>
              Check order status
            </Link>
          </Button>,
        ]}
      >
        <div>
          <Paragraph>
            <Text strong>Order code:</Text> <Text code>{order.orderCode}</Text>
          </Paragraph>
          <Paragraph>
            <Text strong>Status:</Text> {order.status || 'PENDING'}
          </Paragraph>
          <Paragraph>
            <Text strong>Created:</Text> {createdAt}
          </Paragraph>
        </div>
      </Result>
    )
  }

  return (
    <Card>
      <Title level={2}>Checkout</Title>
      <Paragraph>
        You are ordering <Text strong>{product?.title}</Text>
      </Paragraph>
      <Text strong>
        {product?.currency || 'USD'}{' '}
        {product?.priceAmount != null ? product.priceAmount.toFixed(2) : '—'}
      </Text>

      {error && (
        <Alert
          type="error"
          message={error}
          style={{ marginTop: 16 }}
          showIcon
        />
      )}

      <Form layout="vertical" onFinish={onFinish} style={{ marginTop: 16 }}>
        <Form.Item
          label="Full name"
          name="customerName"
          rules={[{ required: true, message: 'Enter your name' }]}
        >
          <Input placeholder="Alex Lee" />
        </Form.Item>
        <Form.Item
          label="Email"
          name="customerEmail"
          rules={[{ type: 'email', message: 'Enter a valid email' }]}
        >
          <Input placeholder="alex@email.com" />
        </Form.Item>
        <Form.Item label="Phone" name="customerPhone">
          <Input placeholder="Optional" />
        </Form.Item>
        <Button type="primary" htmlType="submit" loading={submitting}>
          Place pre-order
        </Button>
      </Form>
    </Card>
  )
}
