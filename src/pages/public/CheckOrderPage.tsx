import { useEffect, useState } from 'react'
import { Alert, Button, Card, Descriptions, Form, Input, Typography } from 'antd'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import dayjs from 'dayjs'
import { getOrderByCode, type OrderDetail } from '../../api/orders'

const { Title, Paragraph, Text } = Typography

export const CheckOrderPage = () => {
  const { tenantSlug } = useParams()
  const [searchParams] = useSearchParams()
  const [form] = Form.useForm()
  const [order, setOrder] = useState<OrderDetail | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const code = searchParams.get('code')
    if (code) {
      form.setFieldsValue({ orderCode: normalizeCode(code) })
    }
  }, [form, searchParams])

  const normalizeCode = (value: string) => value.trim().toUpperCase()

  const onFinish = async (values: { orderCode: string }) => {
    if (!tenantSlug) return
    const code = normalizeCode(values.orderCode)
    setLoading(true)
    setError(null)
    setOrder(null)

    try {
      const data = await getOrderByCode(tenantSlug, code)
      setOrder(data)
    } catch (err) {
      if (typeof err === 'object' && err && 'status' in err) {
        if (err.status === 404) {
          setError('We could not find an order with that code.')
          setLoading(false)
          return
        }
        if (err.status === 429) {
          setError('Too many requests. Please wait a moment and try again.')
          setLoading(false)
          return
        }
      }
      setError('Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <Card>
      <Title level={2}>Check Order</Title>
      <Paragraph>Enter your order code to check status.</Paragraph>
      <Text code>tenantSlug: {tenantSlug}</Text>
      <Form form={form} layout="vertical" style={{ marginTop: 16 }} onFinish={onFinish}>
        <Form.Item
          label="Order code"
          name="orderCode"
          rules={[{ required: true, message: 'Enter your order code' }]}
        >
          <Input placeholder="ORD-123456" />
        </Form.Item>
        <Button type="primary" htmlType="submit" loading={loading}>
          Check status
        </Button>
      </Form>
      {error && (
        <Alert
          type="error"
          message={error}
          style={{ marginTop: 16 }}
          showIcon
        />
      )}
      {order && (
        <Card style={{ marginTop: 16 }}>
          <Descriptions column={1} bordered>
            <Descriptions.Item label="Order code">{order.orderCode}</Descriptions.Item>
            <Descriptions.Item label="Status">{order.status || 'PENDING'}</Descriptions.Item>
            <Descriptions.Item label="Created">
              {order.createdAt ? dayjs(order.createdAt).format('MMM D, YYYY h:mm A') : '—'}
            </Descriptions.Item>
            {order.customerName && (
              <Descriptions.Item label="Customer name">{order.customerName}</Descriptions.Item>
            )}
            {(order.productTitle || order.productSlug) && (
              <Descriptions.Item label="Product">
                {order.productTitle || order.productSlug}
              </Descriptions.Item>
            )}
            {(order.priceAmount != null || order.currency) && (
              <Descriptions.Item label="Price">
                {order.currency || 'USD'}{' '}
                {order.priceAmount != null ? order.priceAmount.toFixed(2) : '—'}
              </Descriptions.Item>
            )}
          </Descriptions>
        </Card>
      )}
      <Button type="link" style={{ paddingLeft: 0, marginTop: 8 }}>
        <Link to={`/t/${tenantSlug}`}>Back to storefront</Link>
      </Button>
    </Card>
  )
}
