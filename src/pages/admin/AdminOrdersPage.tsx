import { useEffect, useMemo, useState } from 'react'
import {
  Alert,
  Button,
  Card,
  Form,
  Input,
  Modal,
  Select,
  Table,
  Tag,
  Typography,
  message,
} from 'antd'
import { useParams } from 'react-router-dom'
import dayjs from 'dayjs'
import {
  useAdminOrdersApi,
  type AdminOrderRow,
  type OrderListResponse,
  type OrderUpdatePayload,
} from '../../api/adminOrders'
import { ErrorState } from '../../components/ErrorState'
import { LoadingState } from '../../components/LoadingState'

const { Title, Paragraph } = Typography

const STATUS_OPTIONS = ['ALL', 'PENDING_PAYMENT', 'PAID', 'FULFILLED', 'CANCELLED']

export const AdminOrdersPage = () => {
  const { tenantSlug } = useParams()
  const adminApi = useAdminOrdersApi()
  const [orders, setOrders] = useState<AdminOrderRow[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [statusFilter, setStatusFilter] = useState<string>('ALL')
  const [page, setPage] = useState(1)
  const [size, setSize] = useState(10)
  const [total, setTotal] = useState(0)
  const [serverPagination, setServerPagination] = useState(false)
  const [modalOpen, setModalOpen] = useState(false)
  const [modalError, setModalError] = useState<string | null>(null)
  const [saving, setSaving] = useState(false)
  const [editingOrder, setEditingOrder] = useState<AdminOrderRow | null>(null)
  const [form] = Form.useForm<OrderUpdatePayload>()

  const columns = useMemo(
    () => [
      {
        title: 'Created',
        dataIndex: 'createdAt',
        render: (value: string | undefined) => (value ? dayjs(value).format('MMM D, YYYY h:mm A') : '—'),
      },
      {
        title: 'Order Code',
        dataIndex: 'orderCode',
      },
      {
        title: 'Status',
        dataIndex: 'status',
        render: (value: string | undefined) => (
          <Tag color={value === 'CANCELLED' ? 'red' : value === 'PAID' ? 'green' : 'blue'}>
            {value || '—'}
          </Tag>
        ),
      },
      {
        title: 'Customer',
        dataIndex: 'customerName',
        render: (value: string | undefined) => value || '—',
      },
      {
        title: 'Product',
        dataIndex: 'productTitle',
        render: (value: string | undefined) => value || '—',
      },
      {
        title: 'Action',
        render: (_: unknown, record: AdminOrderRow) => (
          <Button type="link" onClick={() => openEdit(record)}>
            Update
          </Button>
        ),
      },
    ],
    []
  )

  const loadOrders = () => {
    if (!tenantSlug) return
    setLoading(true)
    adminApi
      .listOrders(tenantSlug, { status: statusFilter, page, size })
      .then((data: OrderListResponse) => {
        if (Array.isArray(data)) {
          setServerPagination(false)
          setTotal(data.length)
          setOrders(data)
        } else {
          const items = data.items || data.data || []
          const totalValue = data.total ?? items.length
          setServerPagination(true)
          setTotal(totalValue)
          setOrders(items)
        }
        setError(null)
      })
      .catch(() => {
        setError('Unable to load orders.')
        message.error('Unable to load orders.')
      })
      .finally(() => setLoading(false))
  }

  useEffect(() => {
    loadOrders()
  }, [tenantSlug, statusFilter, page, size, adminApi])

  const openEdit = (order: AdminOrderRow) => {
    setEditingOrder(order)
    setModalError(null)
    form.resetFields()
    form.setFieldsValue({ status: order.status })
    setModalOpen(true)
  }

  const handleSubmit = async () => {
    if (!tenantSlug || !editingOrder) return
    try {
      const values = await form.validateFields()
      setSaving(true)
      setModalError(null)
      await adminApi.updateOrder(tenantSlug, editingOrder.id, values)
      message.success('Order updated')
      setModalOpen(false)
      loadOrders()
    } catch (err) {
      if (err && typeof err === 'object' && 'errorFields' in err) {
        return
      }
      const messageText = typeof err === 'object' && err && 'message' in err
        ? String(err.message)
        : 'Something went wrong. Please try again.'
      setModalError(messageText)
      message.error(messageText)
    } finally {
      setSaving(false)
    }
  }

  const clientPagedData = useMemo(() => {
    if (serverPagination) return orders
    const start = (page - 1) * size
    return orders.slice(start, start + size)
  }, [orders, page, size, serverPagination])

  if (!tenantSlug) return <ErrorState message="Missing tenant" />
  if (loading) return <LoadingState label="Loading orders..." />
  if (error) return <ErrorState message={error} />

  return (
    <div className="page">
      <div className="page-header">
        <Title level={2}>Orders</Title>
        <Paragraph>Review and update tenant orders.</Paragraph>
      </div>

      <Card className="form-card">
        <div className="filter-row">
          <Select
            value={statusFilter}
            className="filter-select"
            options={STATUS_OPTIONS.map((status) => ({ value: status, label: status }))}
            onChange={(value) => {
              setStatusFilter(value)
              setPage(1)
            }}
          />
          <Button onClick={loadOrders}>Refresh</Button>
        </div>
      </Card>

      <Card className="detail-card">
        <Table
          rowKey={(record) => record.id || record.orderCode}
          dataSource={clientPagedData}
          columns={columns}
          pagination={{
            current: page,
            pageSize: size,
            total,
            onChange: (nextPage, nextSize) => {
              setPage(nextPage)
              if (nextSize) setSize(nextSize)
            },
          }}
        />
      </Card>

      <Modal
        title="Update Order"
        open={modalOpen}
        onCancel={() => setModalOpen(false)}
        onOk={handleSubmit}
        okText="Save"
        confirmLoading={saving}
        destroyOnClose
      >
        {modalError && (
          <Alert type="error" message={modalError} style={{ marginBottom: 12 }} showIcon />
        )}
        <Form form={form} layout="vertical">
          <Form.Item label="Status" name="status">
            <Select
              options={STATUS_OPTIONS.filter((status) => status !== 'ALL').map((status) => ({
                value: status,
                label: status,
              }))}
            />
          </Form.Item>
          <Form.Item label="Payment Reference" name="paymentReference">
            <Input placeholder="Stripe charge id" />
          </Form.Item>
          <Form.Item label="Admin Note" name="adminNote">
            <Input.TextArea rows={3} />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  )
}
