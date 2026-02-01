import { useEffect, useMemo, useState } from 'react'
import {
  Alert,
  Button,
  Card,
  Form,
  Input,
  InputNumber,
  Modal,
  Switch,
  Table,
  Tag,
  Typography,
  message,
} from 'antd'
import { useParams } from 'react-router-dom'
import { useAdminProductsApi, type AdminProduct, type AdminProductPayload } from '../../api/adminProducts'
import { ErrorState } from '../../components/ErrorState'
import { LoadingState } from '../../components/LoadingState'

const { Title, Paragraph } = Typography

const currencyRule = { pattern: /^[A-Z]{3}$/, message: 'Currency must be 3 letters (e.g. USD)' }

export const AdminProductsPage = () => {
  const { tenantSlug } = useParams()
  const adminApi = useAdminProductsApi()
  const [products, setProducts] = useState<AdminProduct[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [modalOpen, setModalOpen] = useState(false)
  const [editingProduct, setEditingProduct] = useState<AdminProduct | null>(null)
  const [saving, setSaving] = useState(false)
  const [modalError, setModalError] = useState<string | null>(null)
  const [form] = Form.useForm<AdminProductPayload>()

  const columns = useMemo(
    () => [
      {
        title: 'Title',
        dataIndex: 'title',
      },
      {
        title: 'Slug',
        dataIndex: 'slug',
      },
      {
        title: 'Price',
        dataIndex: 'priceAmount',
        render: (value: number | undefined) => (value != null ? value.toFixed(2) : '—'),
      },
      {
        title: 'Currency',
        dataIndex: 'currency',
        render: (value: string | undefined) => value || '—',
      },
      {
        title: 'Active',
        dataIndex: 'isActive',
        render: (value: boolean | undefined) => (
          <Tag color={value === false ? 'red' : 'green'}>{value === false ? 'Inactive' : 'Active'}</Tag>
        ),
      },
      {
        title: 'Actions',
        render: (_: unknown, record: AdminProduct) => (
          <Button type="link" onClick={() => openEdit(record)}>
            Edit
          </Button>
        ),
      },
    ],
    []
  )

  const loadProducts = () => {
    if (!tenantSlug) return
    setLoading(true)
    adminApi
      .listProductsAdmin(tenantSlug)
      .then((data) => {
        setProducts(data || [])
        setError(null)
      })
      .catch(() => {
        setError('Unable to load products.')
        message.error('Unable to load products.')
      })
      .finally(() => setLoading(false))
  }

  useEffect(() => {
    loadProducts()
  }, [tenantSlug, adminApi])

  const openCreate = () => {
    setEditingProduct(null)
    setModalError(null)
    form.resetFields()
    form.setFieldsValue({ currency: 'USD', isActive: true })
    setModalOpen(true)
  }

  const openEdit = (product: AdminProduct) => {
    setEditingProduct(product)
    setModalError(null)
    form.setFieldsValue({
      title: product.title,
      slug: product.slug,
      description: product.description,
      priceAmount: product.priceAmount,
      currency: product.currency || 'USD',
      isActive: product.isActive ?? true,
    })
    setModalOpen(true)
  }

  const handleSubmit = async () => {
    if (!tenantSlug) return
    try {
      const values = await form.validateFields()
      setSaving(true)
      setModalError(null)

      if (editingProduct) {
        await adminApi.updateProduct(tenantSlug, editingProduct.id, values)
        message.success('Product updated')
      } else {
        await adminApi.createProduct(tenantSlug, values)
        message.success('Product created')
      }
      setModalOpen(false)
      loadProducts()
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

  if (!tenantSlug) return <ErrorState message="Missing tenant" />
  if (loading) return <LoadingState label="Loading products..." />
  if (error) return <ErrorState message={error} />

  return (
    <div className="page">
      <div className="page-header">
        <Title level={2}>Products</Title>
        <Paragraph>Create and update products for this tenant.</Paragraph>
      </div>

      <Card className="form-card">
        <Button type="primary" onClick={openCreate}>
          Create Product
        </Button>
      </Card>

      <Card className="detail-card">
        <Table
          rowKey={(record) => record.id || record.slug}
          dataSource={products}
          columns={columns}
        />
      </Card>

      <Modal
        title={editingProduct ? 'Edit Product' : 'Create Product'}
        open={modalOpen}
        onCancel={() => setModalOpen(false)}
        onOk={handleSubmit}
        okText={editingProduct ? 'Save Changes' : 'Create'}
        confirmLoading={saving}
        destroyOnClose
      >
        {modalError && (
          <Alert
            type="error"
            message={modalError}
            style={{ marginBottom: 12 }}
            showIcon
          />
        )}
        <Form form={form} layout="vertical">
          <Form.Item
            label="Title"
            name="title"
            rules={[{ required: true, message: 'Title is required' }]}
          >
            <Input placeholder="Spring preorder bundle" />
          </Form.Item>
          <Form.Item
            label="Slug"
            name="slug"
            rules={[{ required: true, message: 'Slug is required' }]}
          >
            <Input placeholder="spring-bundle" />
          </Form.Item>
          <Form.Item label="Description" name="description">
            <Input.TextArea rows={3} />
          </Form.Item>
          <Form.Item label="Price" name="priceAmount">
            <InputNumber className="full-width" min={0} />
          </Form.Item>
          <Form.Item label="Currency" name="currency" rules={[currencyRule]}>
            <Input placeholder="USD" maxLength={3} />
          </Form.Item>
          <Form.Item label="Active" name="isActive" valuePropName="checked" initialValue={true}>
            <Switch />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  )
}
