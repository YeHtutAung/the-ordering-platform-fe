import { Spin, Typography } from 'antd'

const { Text } = Typography

type LoadingStateProps = {
  label?: string
}

export const LoadingState = ({ label = 'Loading...' }: LoadingStateProps) => (
  <div className="state-block">
    <Spin size="large" />
    <Text>{label}</Text>
  </div>
)
