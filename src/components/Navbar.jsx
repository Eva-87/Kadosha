
function Navbar({ page, openHome, openCatalog }) {
  return (
    <header className="navbar">
      <div className="navbar-container">

        <button className="brand" onClick={openHome}>
          <span className="brand-icon">M</span>
          <span className="brand-name">
            KADOSHA
            <small>MULTIRUBRO</small>
          </span>
        </button>

        <nav className="nav-links">
          <button
            className={page === 'home' ? 'nav-link active' : 'nav-link'}
            onClick={openHome}
          >
            Inicio
          </button>

          <button
            className={page === 'catalog' ? 'nav-link active' : 'nav-link'}
            onClick={openCatalog}
          >
            Catálogo
          </button>

          <a
            className="nav-contact"
            href="https://wa.me/"
            target="_blank"
            rel="noreferrer"
          >
            Contactanos
            <span>↗</span>
          </a>
        </nav>

      </div>
    </header>
  )
}

export default Navbar
