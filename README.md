# VALSAA - E-commerce en React

Tienda online de ropa desarrollada con React y Firebase como proyecto final del curso de React de Coderhouse.

**Demo:** [valsaastore.netlify.app](https://valsaastore.netlify.app)

## Funcionalidades

- Catálogo de productos cargado desde Firestore.
- Filtro por categoría desde el menú (`/category/:category`).
- Página de detalle de cada producto (`/item/:id`), con selección de cantidad.
- Carrito compartido entre páginas con React Context y contador de unidades en la barra de navegación.
- Formulario de compra que guarda el pedido en Firestore.

## Tecnologías

- React 19 y Vite
- React Router
- Material UI (MUI)
- Firebase (Cloud Firestore)

## Cómo correrlo

Requiere Node.js 20 o superior.

```bash
git clone https://github.com/flovaliente/Entrega-Final-React-Valiente.git
cd Entrega-Final-React-Valiente
npm install
npm run dev
```

La app queda en `http://localhost:5173`.

## Estructura

```
src/
├── components/   # Barra de navegación, catálogo, detalle y carrito
├── context/      # Estado global del carrito
├── customHooks/  # Hook para pedir datos
└── firebase/     # Conexión con Firestore
```

## Próximas mejoras

- Modificar cantidades y eliminar productos desde el carrito.
- Página de confirmación del pedido.

## Autora

Florencia Valiente Saavedra - [GitHub](https://github.com/flovaliente) · [LinkedIn](https://linkedin.com/in/florencia-valiente-saavedra)
