
function Hero({ openCatalog }) {
  return (
    <section className="hero">

      <div className="hero-container">

        <div className="hero-content">

          <span className="hero-label">
            ✦ TODO LO QUE BUSCÁS, EN UN SOLO LUGAR
          </span>

          <h1>
            Descubrí una nueva forma de
            <span> comprar.</span>
          </h1>

          <p>
            Explorá nuestro catálogo multirubro.
            Encontrá productos para tu día a día,
            conocé nuestros precios y consultanos
            directamente por WhatsApp.
          </p>

          <div className="hero-buttons">
            <button
              className="primary-button"
              onClick={openCatalog}
            >
              Explorar catálogo <span>→</span>
            </button>

            <a
              className="secondary-button"
              href="#categorias"
            >
              Descubrir más
            </a>
          </div>

          <div className="hero-benefits">
            <div>
              <strong>70+</strong>
              <span>Productos</span>
            </div>

            <div>
              <strong>Directo</strong>
              <span>Por WhatsApp</span>
            </div>

            <div>
              <strong>Simple</strong>
              <span>Y práctico</span>
            </div>
          </div>

        </div>

        <div className="hero-image-container">
          <img
            src="https://images.unsplash.com/photo-1607082349566-187342175e2f?w=1000"
            alt="Productos variados de nuestra tienda"
            className="hero-image"
          />

          <div className="hero-floating-card">
            <span>✦</span>
            <div>
              <strong>Todo en un lugar</strong>
              <small>Explorá nuestro catálogo</small>
            </div>
          </div>
        </div>

      </div>

      <div className="hero-bottom">
        <span>CALIDAD</span>
        <span>VARIEDAD</span>
        <span>COMODIDAD</span>
        <span>ATENCIÓN PERSONALIZADA</span>
      </div>

      <section id="categorias" className="intro-section">
        <span className="eyebrow">NUESTRA PROPUESTA</span>
        <h2>Mucho para descubrir.</h2>
        <p>
          Una selección de productos de diferentes categorías,
          pensada para que encuentres lo que necesitás
          de forma fácil y rápida.
        </p>

        <button
          className="text-button"
          onClick={openCatalog}
        >
          Ver todos los productos →
        </button>
      </section>

    </section>
  )
}

export default Hero
