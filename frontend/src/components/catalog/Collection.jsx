import { useRef, useState } from 'react'
import { filterProducts } from '../../services/catalog'
import ProductGrid from './ProductGrid'

export default function Collection({ products }) {
  const [query, setQuery] = useState('')
  const [group, setGroup] = useState('')
  const search = useRef(null)
  const groups = [...new Set(products.map((product) => product.group))]
  // Los resultados se calculan a partir de los filtros en cada render.
  const results = filterProducts(products, query, group)
  function reset() {
    setQuery('')
    setGroup('')
    search.current.focus()
  }
  return (
    <section className="product-section" id="modelos">
      <div className="container">
        <div className="collection-toolbar">
          <div>
            <h2>Modelos de la colección</h2>
            <p id="resultCount" aria-live="polite">
              {results.length} {results.length === 1 ? 'modelo' : 'modelos'}
            </p>
          </div>
          <div className="catalog-filters" id="catalogFilters">
            <label>
              <span>Buscar modelo</span>
              <input
                id="modelSearch"
                ref={search}
                type="search"
                placeholder="Nombre del modelo"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </label>
            <label>
              <span>Tipo</span>
              <select
                id="typeFilter"
                value={group}
                onChange={(e) => setGroup(e.target.value)}
              >
                <option value="">Todos los tipos</option>
                {groups.map((type) => (
                  <option key={type}>{type}</option>
                ))}
              </select>
            </label>
          </div>
        </div>
        <ProductGrid products={results} />
        {results.length === 0 && (
          <p className="empty-state" id="emptyState">
            No encontramos modelos con esa búsqueda.{' '}
            <button type="button" id="clearFilters" onClick={reset}>
              Ver todos
            </button>
          </p>
        )}
      </div>
    </section>
  )
}
