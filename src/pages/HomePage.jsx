import Col from 'react-bootstrap/Col'
import Container from 'react-bootstrap/Container'
import Row from 'react-bootstrap/Row'
import Alert from 'react-bootstrap/Alert'
import PostCard from '../components/PostCard.jsx'
import { posts } from '../content.js'
import { formatDate } from '../lib/posts'

export default function HomePage() {
  const newest = posts[0]

  return (
    <Container>
      <header className="mb-4 mb-md-5">
        <Row className="align-items-end g-3">
          <Col>
            <h1 className="display-6 fw-semibold mb-2">Documents for review</h1>
            <p className="lead text-body-secondary mb-1">
              Long-form notes, proposals and runbooks written by Sam as Markdown files in this
              repo&apos;s <code>content/</code> directory.
            </p>
            {newest ? (
              <p className="small text-body-secondary mb-0">
                {posts.length} {posts.length === 1 ? 'post' : 'posts'} · latest {formatDate(newest.date)}
              </p>
            ) : null}
          </Col>
        </Row>
      </header>

      {posts.length === 0 ? (
        <Alert variant="secondary">
          No posts yet. Drop a Markdown file into <code>content/</code> and push to <code>main</code>.
        </Alert>
      ) : (
        <Row xs={1} md={2} lg={3} className="g-3 g-md-4">
          {posts.map((post) => (
            <Col key={post.slug}>
              <PostCard post={post} />
            </Col>
          ))}
        </Row>
      )}
    </Container>
  )
}
