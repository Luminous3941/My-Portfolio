import { useState } from 'react'
import { motion } from 'framer-motion'
import { NavLink } from 'react-router-dom'
import './landing.css'

const links = [
  ['/', 'Home'],
  ['/about', 'About'],
  ['/skills', 'Skills'],
  ['/projects', 'Projects'],
  ['/contact-me', 'Contact'],
]

const Landing = () => {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className='fixed top-0 left-0 w-full py-3 px-[6%] lg:px-[10%] flex flex-wrap justify-between items-center bg-[#1f242d] lg:opacity-90 z-50'>
      <div className='text-white text-[25px] font-semibold cursor-default'>
        <motion.p
          initial={{ x: "-100px", opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 2, ease: "easeIn" }}
          className='logo'
        >Portfolio</motion.p>
      </div>
      <button
        type="button"
        className="lg:hidden border border-[#0ef] rounded-lg px-3 py-2 text-white"
        aria-expanded={menuOpen}
        aria-controls="portfolio-navigation"
        onClick={() => setMenuOpen(!menuOpen)}
      >{menuOpen ? 'Close' : 'Menu'}</button>
      <motion.nav
        id="portfolio-navigation"
        aria-label="Main navigation"
        initial={{ y: 0, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 2, ease: "easeIn" }}
        className={`${menuOpen ? 'flex' : 'hidden'} w-full flex-col pt-2 text-[18px] font-medium text-white lg:ml-9 lg:flex lg:w-1/2 lg:flex-row lg:justify-between lg:pt-0`}
      >
        {links.map(([path, label]) => (
          <NavLink
            key={path}
            to={path}
            end
            onClick={() => setMenuOpen(false)}
            className={({ isActive }) => `py-2 lg:py-0 nav-link${isActive ? ' active-link' : ''}`}
          >{label}</NavLink>
        ))}
      </motion.nav>
    </header>
  )
}

export default Landing
