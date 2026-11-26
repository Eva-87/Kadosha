
const WHATSAPP_NUMBER = '5493410000000'

function ProductCard({ product }) {

  const message = encodeURIComponent(
    `Hola! Estoy interesado/a en el producto: ${product.name}. ¿Me podrían informar si está disponible?`
  )

  const whatsappLink =
    `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`

  return (
    <article className="product-card">

      <div className="product-image-container">

        <img
          src={product.image}
          alt={product.name}
          className="product-image"
          loading="lazy"
        />

        {product.featured && (
          <span className="product-badge">
            DESTACADO
          </span>
        )}

        {product.isNew && (
          <span className="product-badge new-badge">
            NUEVO
          </span>
        )}

      </div>

      <div className="product-info">

        <span className="product-category">
          {product.category}
        </span>

        <h3>{product.name}</h3>

        <p className="product-description">
          {product.description}
        </p>

        <div className="product-bottom">

          <div className="product-price">
            {product.price.toLocaleString('es-AR', {
              style: 'currency',
              currency: 'ARS',
              maximumFractionDigits: 0
            })}
          </div>

          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="product-whatsapp"
          >
            Consultar por WhatsApp
            <span>↗</span>
          </a>

        </div>

      </div>

    </article>
  )
}

export default ProductCard
