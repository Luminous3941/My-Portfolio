import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <span>© {new Date().getFullYear()} Abubakr Lawal</span>
        <a href="https://github.com/Luminous3941">GitHub</a>
        <Link to="/contact-me">Contact</Link>
      </div>
    </footer>
  )
}
