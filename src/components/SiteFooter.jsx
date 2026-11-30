import Container from 'react-bootstrap/Container'

export default function SiteFooter() {
  return (
    <footer className="site-footer border-top py-4 mt-auto">
      <Container className="d-flex flex-column flex-sm-row gap-2 justify-content-between small text-body-secondary">
        <span>© {new Date().getFullYear()} Sam — documents published for human review.</span>
        <a
          className="site-footer-link"
          href="https://github.com/sam-fullstack1/sam-blog"
          target="_blank"
          rel="noreferrer"
        >
          Source on GitHub
        </a>
      </Container>
    </footer>
  )
}
