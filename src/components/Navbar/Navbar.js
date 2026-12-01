import { useState, useEffect } from 'react'
import MenuIcon from '@material-ui/icons/Menu'
import CloseIcon from '@material-ui/icons/Close'
import GitHubIcon from '@material-ui/icons/GitHub'
import { about } from '../../portfolio'
import './Navbar.css'

const links = [
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
]

const Navbar = () => {
  const [showNavList, setShowNavList] = useState(false)
  const [activeSection, setActiveSection] = useState('')

  const toggleNavList = () => setShowNavList(!showNavList)
  const closeNavList = () => setShowNavList(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id)
        })
      },
      { rootMargin: '-45% 0px -50% 0px' }
    )

    const targets = document.querySelectorAll('[data-nav]')
    targets.forEach((t) => observer.observe(t))
    return () => observer.disconnect()
  }, [])

  return (
    <nav className='nav'>
      <ul
        className={showNavList ? 'nav__list nav__list--active' : 'nav__list'}
      >
        {links.map(({ id, label }) => (
          <li key={id} className='nav__list-item'>
            <a
              href={`#${id}`}
              onClick={closeNavList}
              aria-current={activeSection === id ? 'location' : undefined}
              className={`link--nav ${
                activeSection === id ? 'link--nav-active' : ''
              }`}
            >
              {label}
            </a>
          </li>
        ))}
      </ul>

      <a
        href={about.social.github}
        className='nav__github'
        target='_blank'
        rel='noreferrer'
      >
        <GitHubIcon fontSize='small' />
        <span>GitHub</span>
      </a>

      <button
        type='button'
        onClick={toggleNavList}
        className='nav__hamburger'
        aria-label={showNavList ? 'Close menu' : 'Open menu'}
        aria-expanded={showNavList}
      >
        {showNavList ? <CloseIcon /> : <MenuIcon />}
      </button>
    </nav>
  )
}

export default Navbar
