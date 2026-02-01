import { Button, Card, Typography } from 'antd'
import { Link } from 'react-router-dom'

const { Title, Paragraph } = Typography

export const LandingPage = () => (
  <div className="page">
    <div className="page-header">
      <Title level={2}>Pre-order platform</Title>
      <Paragraph>Choose your path: browse as a guest or manage as a tenant admin.</Paragraph>
    </div>
    <div className="card-grid">
      <Card title="Storefront" className="landing-card">
        <Paragraph>Open a tenant storefront with /t/:tenantSlug.</Paragraph>
        <Button type="primary">
          <Link to="/t/demo">Open demo tenant</Link>
        </Button>
      </Card>
      <Card title="Admin portal" className="landing-card">
        <Paragraph>Sign in with IAS to manage tenants, products, and orders.</Paragraph>
        <Button>
          <Link to="/app">Go to admin portal</Link>
        </Button>
      </Card>
    </div>
  </div>
)
