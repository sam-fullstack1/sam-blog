import Badge from 'react-bootstrap/Badge'
import Button from 'react-bootstrap/Button'
import Col from 'react-bootstrap/Col'
import Container from 'react-bootstrap/Container'
import Row from 'react-bootstrap/Row'
import ReactMarkdown from 'react-markdown'
import { Link, useParams } from 'react-router-dom'
import remarkGfm from 'remark-gfm'
import { getPostBySlug } from '../content'
import { formatDate } from '../lib/posts'

const markdownComponents = {
  a({ node: _node, href, children, ...props }) {
    const isExternal = typeof href === 'string' && /^https?:\/\//i.test(href)
    return (
      <a href={href} {...(isExternal ? { target: '_blank', rel: 'noreferrer' } : {})} {...props}>
        {children}
      </a>
    )
  },
  img({ node: _node, src, alt, ...props }) {
    return <img src={src} alt={alt ?? ''} className="img-fluid rounded" {...props} />
  },
  table({ node: _node, children, ...props }) {
    return (
      <div className="table-responsive">
        <table className="table table-sm table-bordered align-middle" {...props}>
          {children}
        </table>
      </div>
    )
  },
}

export default function PostPage() {
  const { slug } = useParams()
  const post = getPostBySlug(slug)

  if (!post) {
    return (
      <Container>
        <h1 className="h3">Post not found</h1>
        <p className="text-body-secondary">
          There is no document called <code>{slug}</code>. It may have been renamed or removed.
        </p>
        <Button as={Link} to="/" variant="primary">
          Back to all posts
        </Button>
      </Container>
    )
  }

  return (
    <Container>
      <Row className="justify-content-center">
        <Col xs={12} lg={10} xl={8}>
          <nav aria-label="breadcrumb">
            <ol className="breadcrumb small">
              <li className="breadcrumb-item">
                <Link to="/">Posts</Link>
              </li>
              <li className="breadcrumb-item active" aria-current="page">
                {post.slug}
              </li>
            </ol>
          </nav>

          <article>
            <header className="mb-4 pb-3 border-bottom">
              <h1 className="h2 fw-semibold mb-2">{post.title}</h1>
              <div className="d-flex flex-wrap align-items-center gap-2 small text-body-secondary">
                {post.date ? (
                  <time dateTime={post.date}>{formatDate(post.date)}</time>
                ) : null}
                {post.tags.map((tag) => (
                  <Badge key={tag} bg="secondary" className="fw-normal">
                    {tag}
                  </Badge>
                ))}
              </div>
              {post.summary ? <p className="lead mt-3 mb-0">{post.summary}</p> : null}
            </header>

            <div className="markdown-body">
              <ReactMarkdown remarkPlugins={[remarkGfm]} components={markdownComponents}>
                {post.body}
              </ReactMarkdown>
            </div>
          </article>

          <div className="mt-5 pt-3 border-top">
            <Button as={Link} to="/" variant="outline-secondary" size="sm">
              ← All documents
            </Button>
          </div>
        </Col>
      </Row>
    </Container>
  )
}
