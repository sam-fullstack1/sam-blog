import Badge from 'react-bootstrap/Badge'
import Card from 'react-bootstrap/Card'
import { Link } from 'react-router-dom'
import { formatDate, postPath } from '../lib/posts'

export default function PostCard({ post }) {
  return (
    <Card className="h-100 post-card shadow-sm">
      <Card.Body className="d-flex flex-column">
        <div className="d-flex justify-content-between align-items-baseline gap-2 mb-2">
          <Card.Title as="h2" className="h5 mb-0">
            <Link to={postPath(post.slug)} className="stretched-link text-decoration-none">
              {post.title}
            </Link>
          </Card.Title>
          {post.date ? (
            <time
              dateTime={post.date}
              className="text-body-secondary small text-nowrap flex-shrink-0"
            >
              {formatDate(post.date)}
            </time>
          ) : null}
        </div>
        {post.summary ? (
          <Card.Text className="text-body-secondary mb-3">{post.summary}</Card.Text>
        ) : null}
        {post.tags.length > 0 ? (
          <div className="d-flex flex-wrap gap-1 mt-auto pt-2">
            {post.tags.map((tag) => (
              <Badge key={tag} bg="secondary" className="fw-normal">
                {tag}
              </Badge>
            ))}
          </div>
        ) : null}
      </Card.Body>
    </Card>
  )
}
