import Button from 'react-bootstrap/Button'
import Container from 'react-bootstrap/Container'
import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <Container className="py-5 text-center">
      <p className="display-6 mb-2">404</p>
      <h1 className="h4 mb-3">This page does not exist</h1>
      <p className="text-body-secondary mb-4">
        The link may be stale, or the document was renamed.
      </p>
      <Button as={Link} to="/" variant="primary">
        Back to all posts
      </Button>
    </Container>
  )
}
