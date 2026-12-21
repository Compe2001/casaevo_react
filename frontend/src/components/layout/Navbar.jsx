import { useState, useRef, useEffect } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { categories } from '../../services/catalog'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const button = useRef(null)
  useEffect(() => {
    if (!open) return
    function close(event) {
      if (event.key === 'Escape') {
        setOpen(false)
        button.current.focus()
      }
    }
    document.addEventListener('keydown', close)
    return () => document.removeEventListener('keydown', close)
  }, [open])
  return (
    <header className="navbar">
      <div className="container nav-container">
        <Link to="/" className="brand" aria-label="Casaevo, inicio">
          <img className="logo" src="/assets/LOGO CASAEVO.png" alt="Casaevo" />
        </Link>
        <button
          ref={button}
          type="button"
          className="hamburger"
          id="hamburger"
          aria-controls="navLinks"
          aria-expanded={open}
          aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
          onClick={() => setOpen(!open)}
        >
          ☰
        </button>
        <nav
          className={open ? 'nav-links active' : 'nav-links'}
          id="navLinks"
          aria-label="Navegación principal"
          onClick={() => setOpen(false)}
        >
          {categories.map(({ slug, name }) => (
            <NavLink key={slug} to={'/categorias/' + slug}>
              {name}
            </NavLink>
          ))}
          <Link to="/#contacto" className="btn-contacto">
            Contacto
          </Link>
        </nav>
      </div>
    </header>
  )
}
