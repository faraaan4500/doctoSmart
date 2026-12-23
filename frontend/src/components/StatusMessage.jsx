import Alert from 'react-bootstrap/Alert'

export default function StatusMessage({ type = 'info', children }) {
  if (type === 'error') {
    return (
      <Alert variant="danger" className="text-center py-4">
        {children}
      </Alert>
    )
  }

  return (
    <div role="status" className="bg-white border rounded text-center text-secondary py-5">
      {children}
    </div>
  )
}