# Multirubro - catálogo online en React

## Requisitos
- Node.js (versión LTS)
- Visual Studio Code

## Ejecutar en tu computadora
1. Descomprimí la carpeta.
2. Abrila desde VS Code: Archivo > Abrir carpeta.
3. Abrí Terminal > Nueva terminal.
4. Ejecutá:

```bash
npm install
npm run dev
```

5. Abrí en el navegador la dirección que muestra Vite (normalmente http://localhost:5173).

## Personalizar WhatsApp
Abrí `src/App.jsx` y buscá:

```js
const WHATSAPP_NUMBER = '5493410000000';
```

Reemplazá el número de ejemplo por tu número real, con código de país y área, sin `+`, espacios ni guiones. Ejemplo de formato para Argentina: `5493411234567`.

## Editar productos
Abrí `src/products.js`. Cada producto tiene:
- `name`: nombre
- `category`: categoría
- `description`: descripción
- `price`: precio de ejemplo en pesos
- `image`: URL de imagen

Los 60 productos son datos de demostración. Cambiá nombres, descripciones, precios e imágenes por los de tu negocio. Las imágenes se cargan desde Unsplash y requieren conexión a Internet.

## Publicar gratis
1. Creá una cuenta en GitHub y un repositorio nuevo.
2. Subí todos los archivos de esta carpeta al repositorio.
3. Entrá en https://vercel.com/ y conectá GitHub.
4. Importá el repositorio. Vercel detecta Vite automáticamente.
5. Presioná Deploy. Te dará una dirección pública terminada en `.vercel.app`.

Nota: el plan gratuito de Vercel Hobby está pensado para proyectos personales y no comerciales. Si la tienda se usa para una actividad comercial, revisá los términos vigentes de Vercel y considerá Cloudflare Pages o Netlify según sus condiciones.
