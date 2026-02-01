import { Result, Button } from 'antd'
import { Link } from 'react-router-dom'

export const NotFoundPage = () => (
  <Result
    status="404"
    title="Page not found"
    subTitle="We couldn't find that route."
    extra={[
      <Button type="primary" key="home">
        <Link to="/">Go home</Link>
      </Button>,
    ]}
  />
)
