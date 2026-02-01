import { Alert } from 'antd'

type ErrorStateProps = {
  message?: string
  description?: string
}

export const ErrorState = ({
  message = 'Something went wrong',
  description,
}: ErrorStateProps) => (
  <div className="state-block">
    <Alert type="error" showIcon message={message} description={description} />
  </div>
)
