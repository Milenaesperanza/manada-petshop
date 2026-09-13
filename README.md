# Manada Pet Shop

E-commerce de productos para mascotras, desarrollado como Proyecto Final del curso de React de Coderhouse

## Tecnologías

- React 19
- Vite

## Instalación y ejecución

\`\`\`bash
npm install
npm run dev
\`\`\`

## Pre-entrega 2 — Layout inicial

Se agregó la estructura visual base del e-commerce:

- **Navbar**: branding "Manada" + categorías (Perros / Gatos) + CartWidget.
- **CartWidget**: ícono de carrito con cantidad de ítems (hardcodeada por ahora).
- **ItemListContainer**: contenedor principal que recibe un mensaje de bienvenida vía props (`greeting`) y lo muestra en pantalla.

Estilos base aplicados a la Navbar con paleta provisoria (terracota, marrón, crema).

## Pre-entrega 3 — Listado dinámico de productos

Se transformó el catálogo estático en un listado dinámico conectado a un flujo asíncrono simulado:

- **products.js**: mock de datos con 5 productos (id, título, descripción, precio, imagen) y la función `getProducts`, que simula una petición a una API devolviendo una `Promise` con un retraso de 2 segundos.
- **ItemListContainer**: obtiene los productos con `useEffect` + `async/await` al montar el componente, y los guarda en el estado `items` mediante `useState`.
- **ItemList**: recibe `items` por props y los recorre con `.map()`, renderizando un componente `Item` por cada producto con `key` única (`item.id`).
- **Item**: componente de presentación que muestra la card de cada producto (imagen, título, descripción, precio).

Se aplicó una grilla de 3 columnas para el listado de productos.