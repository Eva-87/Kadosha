
import { useMemo } from 'react'
import products from '../data/products'
import ProductCard from './ProductCard'

function ProductGrid({
  category,
  setCategory,
  search,
  setSearch
}) {

  const categories = [
    'Todos',
    ...new Set(products.map(product => product.category))
  ]

  const filteredProducts = useMemo(() => {
    return products.filter(product => {

      const matchesCategory =
        category === 'Todos' || product.category === category

      const searchText = search.toLowerCase().trim()

      const matchesSearch =
        product.name.toLowerCase().includes(searchText) ||
        product.description.toLowerCase().includes(searchText) ||
        product.category.toLowerCase().includes(searchText)

      return matchesCategory && matchesSearch
    })
  }, [category, search])

  return (
    <section className="products-section">

      <div className="catalog-toolbar">

        <div className="search-box">
          <span>⌕</span>

          <input
            type="search"
            placeholder="¿Qué producto estás buscando?"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <span className="products-count">
          {filteredProducts.length} productos encontrados
        </span>

      </div>

      <div className="category-filters">

        {categories.map(item => (
          <button
            key={item}
            className={
              category === item
                ? 'category-button selected'
                : 'category-button'
            }
            onClick={() => setCategory(item)}
          >
            {item}
          </button>
        ))}

      </div>

      {filteredProducts.length > 0 ? (

        <div className="products-grid">

          {filteredProducts.map(product => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))}

        </div>

      ) : (

        <div className="empty-results">
          <span>⌕</span>
          <h3>No encontramos productos</h3>
          <p>
            Probá con otra palabra o seleccioná otra categoría.
          </p>

          <button
            className="primary-button"
            onClick={() => {
              setSearch('')
              setCategory('Todos')
            }}
          >
            Ver todos los productos
          </button>
        </div>

      )}

    </section>
  )
}

export default ProductGrid
