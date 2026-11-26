
import { useState } from 'react'
import './App.css'

import Navbar from './components/Navbar'
import Hero from './components/Hero'
import ProductGrid from './components/ProductGrid'
import Footer from './components/Footer'
import WhatsAppButton from './components/WhatsAppButton'

function App() {
  const [page, setPage] = useState('home')
  const [category, setCategory] = useState('Todos')
  const [search, setSearch] = useState('')

  const openCatalog = () => {
    setPage('catalog')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const openHome = () => {
    setPage('home')
    setCategory('Todos')
    setSearch('')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <>
      <Navbar
        page={page}
        setPage={setPage}
        openHome={openHome}
        openCatalog={openCatalog}
      />

      <main>
        {page === 'home' ? (
          <Hero openCatalog={openCatalog} />
        ) : (
          <section className="catalog-page">
            <div className="catalog-heading">
              <span className="eyebrow">NUESTRA TIENDA</span>
              <h1>Explorá nuestro catálogo</h1>
              <p>Encontrá lo que necesitás en un solo lugar.</p>
            </div>

            <ProductGrid
              category={category}
              setCategory={setCategory}
              search={search}
              setSearch={setSearch}
            />
          </section>
        )}
      </main>

      <Footer openCatalog={openCatalog} openHome={openHome} />

      <WhatsAppButton />
    </>
  )
}

export default App
