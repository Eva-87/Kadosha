
const WHATSAPP_NUMBER = '5493410000000'

function WhatsAppButton() {

  const message = encodeURIComponent(
    'Hola! Estoy visitando su tienda online y quisiera realizar una consulta.'
  )

  const whatsappLink =
    `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`

  return (
    <a
      href={whatsappLink}
      className="floating-whatsapp"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contactar por WhatsApp"
      title="Contactanos por WhatsApp"
    >
      <svg
        viewBox="0 0 32 32"
        width="30"
        height="30"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M16 .5C7.45.5.5 7.45.5 16c0 2.73.72 5.4 2.08 7.77L.5 31.5l7.94-2.08A15.4 15.4 0 0 0 16 31.5c8.55 0 15.5-6.95 15.5-15.5S24.55.5 16 .5Zm0 28.2c-2.34 0-4.64-.63-6.64-1.83l-.48-.28-4.71 1.23 1.26-4.59-.31-.5A12.7 12.7 0 1 1 16 28.7Zm6.98-9.52c-.38-.19-2.23-1.1-2.57-1.22-.34-.13-.59-.19-.83.19-.25.38-.96 1.22-1.17 1.47-.22.25-.43.28-.8.09-.38-.19-1.6-.59-3.05-1.88-1.13-1.01-1.89-2.25-2.11-2.63-.22-.38-.02-.58.17-.77.17-.17.38-.43.57-.65.19-.22.25-.38.38-.63.12-.25.06-.47-.03-.66-.09-.19-.83-2.01-1.14-2.75-.3-.72-.61-.62-.83-.63h-.71c-.25 0-.66.09-1 .47-.34.38-1.31 1.28-1.31 3.1 0 1.82 1.34 3.58 1.53 3.83.19.25 2.64 4.03 6.4 5.65.9.39 1.6.62 2.15.79.9.29 1.72.25 2.37.15.72-.11 2.23-.91 2.54-1.79.31-.88.31-1.63.22-1.79-.09-.16-.34-.25-.72-.44Z"/>
      </svg>

      <span>¿Necesitás ayuda?</span>
    </a>
  )
}

export default WhatsAppButton
