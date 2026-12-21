import { useEffect } from 'react'
import { Routes, Route, Navigate, useLocation, Link } from 'react-router-dom'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import HomePage from './pages/HomePage'
import CategoryPage from './pages/CategoryPage'
import { categories } from './services/catalog'

export default function App() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    const target = document.getElementById(hash.slice(1))
    if (target) target.scrollIntoView()
    else window.scrollTo(0, 0)
  }, [pathname, hash])
  return (
    <>
      <Navbar key={pathname} />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route
          path="/categorias/:slug"
          element={<CategoryPage key={pathname} />}
        />
        {/* Conservar los enlaces del sitio anterior, incluso las anclas de producto. */}
        <Route
          path="/index.html"
          element={<Navigate replace to={'/' + hash} />}
        />
        {categories.map(({ slug }) => (
          <Route
            key={slug}
            path={'/' + slug + '.html'}
            element={<Navigate replace to={'/categorias/' + slug + hash} />}
          />
        ))}
        <Route
          path="*"
          element={
            <main className="container">
              <h1>Página no encontrada</h1>
              <Link to="/">Inicio</Link>
            </main>
          }
        />
      </Routes>
      <Footer />
    </>
  )
}
