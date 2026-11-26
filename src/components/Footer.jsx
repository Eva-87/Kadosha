
function Footer({ openCatalog, openHome }) {
  const year = new Date().getFullYear()

  return (
    <footer className="footer">

      <div className="footer-container">

        <div className="footer-brand">
          <button className="footer-logo" onClick={openHome}>
            <span className="brand-icon">M</span>
            <span>
              MI TIENDA
              <small>MULTIRUBRO</small>
            </span>
          </button>

          <p>
            Todo lo que buscás en un solo lugar.
            Descubrí nuestros productos y consultanos
            directamente por WhatsApp.
          </p>
        </div>

        <div className="footer-column">
          <h3>Navegación</h3>

          <button onClick={openHome}>Inicio</button>
          <button onClick={openCatalog}>Catálogo</button>
          <button onClick={openCatalog}>Productos</button>
        </div>

        <div className="footer-column">
          <h3>Categorías</h3>

          <button onClick={openCatalog}>Perfumería</button>
          <button onClick={openCatalog}>Cosmética</button>
          <button onClick={openCatalog}>Limpieza</button>
          <button onClick={openCatalog}>Hogar</button>
          <button onClick={openCatalog}>Tecnología</button>
          <button onClick={openCatalog}>Accesorios</button>
          <button onClick={openCatalog}>Cocina y organización</button>
        </div>

        <div className="footer-column">
          <h3>Contacto</h3>

          <p>Rosario, Santa Fe, Argentina</p>

          <a
            href="https://wa.me/"
            target="_blank"
            rel="noreferrer"
          >
            WhatsApp ↗
          </a>

          <p>Atención personalizada</p>
        </div>

      </div>

      <div className="footer-bottom">
        <p>
          © {year} Mi Tienda Multirubro.
          Todos los derechos reservados.
        </p>

        <span>Diseñado con dedicación.</span>
      </div>

    </footer>
  )
}

export default Footer
