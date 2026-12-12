import { useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'

const links = [
  ['/', 'Home'],
  ['/about', 'About'],
  ['/skills', 'Skills'],
  ['/projects', 'Projects'],
  ['/contact-me', 'Contact'],
]

function Navigation() {
  const [open, setOpen] = useState(false)
  return (
    <header className="site-header">
      <div className="container header-inner" onKeyDown={(event) => {
        if (event.key === 'Escape' && open) {
          document.getElementById('menu-toggle').focus()
          setOpen(false)
        }
      }}>
        <Link className="brand" to="/" onClick={() => setOpen(false)}>
          <span aria-hidden="true">AL</span> Abubakr Lawal
        </Link>
        <button id="menu-toggle" className="menu-toggle" type="button" aria-expanded={open} aria-controls="navigation" onClick={() => setOpen(!open)}>
          {open ? 'Close' : 'Menu'}
        </button>
        <nav id="navigation" aria-label="Main navigation" data-open={open}>
          {links.map(([path, label]) => <NavLink key={path} to={path} end onClick={() => setOpen(false)}>{label}</NavLink>)}
        </nav>
      </div>
    </header>
  )
}

export default function Landing() {
  const { pathname } = useLocation()
  return <Navigation key={pathname} />
}
