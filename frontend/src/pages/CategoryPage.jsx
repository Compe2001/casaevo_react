import { Link, useParams } from 'react-router-dom'
import { categories, getCategory } from '../services/catalog'
import Collection from '../components/catalog/Collection'

export default function CategoryPage() {
  const { slug } = useParams()
  const category = getCategory(slug)
  if (!category)
    return (
      <main className="container">
        <h1>Categoría no encontrada</h1>
        <Link to="/">Inicio</Link>
      </main>
    )
  const { name, description, photo, products } = category
  return (
    <main className="category-page" id="contenido">
      <title>{name + ' | Casaevo'}</title>
      <meta name="description" content={description} />
      <section className="category-hero">
        <div className="container category-hero-inner">
          <div className="category-intro">
            <nav aria-label="Ruta de navegación" className="breadcrumb">
              <Link to="/">Inicio</Link> <span aria-hidden="true">/</span>{' '}
              <span aria-current="page">{name}</span>
            </nav>
            <h1>{name}</h1>
            <p>{description}</p>
            <a href="#modelos" className="btn-primary">
              Explorar modelos
            </a>
          </div>
          <div className="category-photo">
            <img {...photo} fetchPriority="high" />
          </div>
        </div>
      </section>
      <Collection products={products} />
      <section className="category-footer-cta">
        <div className="container category-cta-content">
          <div>
            <h2>¿Te interesa algún modelo?</h2>
            <p>
              Contáctanos para consultar disponibilidad y condiciones
              comerciales.
            </p>
          </div>
          <div className="cta-actions">
            <Link to="/#contacto" className="btn-primary">
              Contactar
            </Link>
            <a
              href="/assets/CATALOGO_MODELOS_CASAEVO_2027_WHATSAPP-2.pdf"
              target="_blank"
              rel="noopener"
              className="btn-secondary"
            >
              Catálogo completo ↗
            </a>
          </div>
        </div>
      </section>
      <nav className="container other-categories" aria-label="Otras categorías">
        <h2>Explora también</h2>
        <div>
          {categories
            .filter((item) => item.slug !== slug)
            .map((item) => (
              <Link key={item.slug} to={'/categorias/' + item.slug}>
                {item.name}
              </Link>
            ))}
        </div>
      </nav>
    </main>
  )
}
