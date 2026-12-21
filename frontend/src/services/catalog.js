import catalog from '../data/catalog.json'

export const categories = catalog.map(({ slug, name }) => ({
  slug,
  name: slug === 'mesas' ? 'Mesas' : name,
}))
export const getCategory = (slug) =>
  catalog.find((category) => category.slug === slug)

function normalize(text) {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
}

export function filterProducts(products, query, group) {
  const search = normalize(query)
  return products.filter((product) => {
    const text = [product.name, product.type, product.description].join(' ')
    return (
      (!group || product.group === group) && normalize(text).includes(search)
    )
  })
}
