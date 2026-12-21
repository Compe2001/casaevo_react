import ProductCard from './ProductCard'

export default function ProductGrid({ products }) {
  return (
    <div className="product-grid" id="productGrid">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  )
}
