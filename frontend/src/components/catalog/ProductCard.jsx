export default function ProductCard({ product }) {
  const { id, name, type, description, photo, details, specs, pdf } = product
  return (
    <article className="product-card" id={id}>
      <div className="product-image">
        <img {...photo} loading="lazy" decoding="async" />
      </div>
      <div className="product-information">
        <p className="product-type">{type}</p>
        <h3>{name}</h3>
        <p className="product-description">{description}</p>
        <details className="product-details">
          <summary>Ver detalles y medidas</summary>
          <div className="details-content">
            <div className="detail-images">
              {details.map((image) => (
                <img
                  key={image.src}
                  {...image}
                  loading="lazy"
                  decoding="async"
                />
              ))}
            </div>
            <dl className="technical-data">
              {specs.map(([label, value], i) => (
                <div key={i}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
            {pdf && (
              <a
                className="catalog-link"
                href={pdf}
                target="_blank"
                rel="noopener"
              >
                Ver ficha en el catálogo PDF ↗
              </a>
            )}
          </div>
        </details>
      </div>
    </article>
  )
}
