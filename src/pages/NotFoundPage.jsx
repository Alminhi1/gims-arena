// Shown when someone opens an address that does not exist.
import { useNavigate } from 'react-router'
import { Container } from 'react-bootstrap'
import EmptyState from '../components/EmptyState'

export default function NotFoundPage() {
  const navigate = useNavigate()
  return (
    <Container className="py-5 my-5" style={{ maxWidth: 640 }}>
      <EmptyState
        title="Page Not Found"
        description="This page does not exist yet, or the link is wrong."
        actionLabel="Back to Home"
        onAction={() => navigate('/')}
      />
    </Container>
  )
}