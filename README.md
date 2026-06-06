# 🛍️ Tienda Virtual — Examen Final

**Desarrollo de Aplicaciones Web**
Universidad Francisco de Paula Santander Ocaña — Ingeniería de Sistemas

---

## 👥 Integrantes

| Nombre | Código |
|---|---|
| Jesús David Sánchez Abril | 0192586 |
| Abner Abdul Florez Moreno | 0192666 |

**Docente:** Cristian Afanador
**Semestre:** III — 2025

---

## 📌 Descripción del Proyecto

Aplicación web desarrollada con **React + Vite** que consume la API pública de **Platzi Fake Store** para mostrar un catálogo de productos y un listado de usuarios registrados.

La app cuenta con tres vistas principales:

- **Lista de productos** — muestra todos los productos en una grilla de tarjetas
- **Detalle de producto** — vista al estilo Mercado Libre con galería de imágenes, categoría, precio y botones de acción
- **Lista de usuarios** — muestra los usuarios registrados con su avatar, nombre y correo

---

## 🧰 Tecnologías Utilizadas

| Tecnología | Uso |
|---|---|
| [React](https://react.dev/) | Librería principal de UI |
| [Vite](https://vitejs.dev/) | Herramienta de construcción y servidor de desarrollo |
| [React Router DOM](https://reactrouter.com/) | Manejo de rutas y navegación entre páginas |
| [Axios](https://axios-http.com/) | Consumo de la API REST |
| CSS Vanilla | Estilos por componente |

---

## 🌐 API Consumida

**Platzi Fake Store API** — `https://api.escuelajs.co/api/v1`

| Endpoint | Descripción |
|---|---|
| `GET /products` | Obtiene el listado completo de productos |
| `GET /products/{id}` | Obtiene el detalle de un producto por su ID |
| `GET /users` | Obtiene el listado completo de usuarios |

---

## 📁 Estructura del Proyecto

```
src/
├── main.jsx                        # Punto de entrada de la app
├── index.css                       # Estilos globales
├── App.jsx                         # Componente raíz con el BrowserRouter
│
├── routes/
│   └── AppRoutes.jsx               # Definición de todas las rutas
│
├── layouts/
│   ├── MainLayout.jsx              # Header azul + sidebar lateral
│   └── MainLayout.css
│
├── shared/
│   └── utils.js                    # Función auxiliar para limpiar URLs de imágenes
│
└── features/
    ├── producto/
    │   ├── service/
    │   │   └── productoService.js  # Peticiones Axios para productos
    │   ├── pages/
    │   │   ├── ProductList.jsx     # Vista: listado de productos
    │   │   ├── ProductList.css
    │   │   ├── ProductDetail.jsx   # Vista: detalle de un producto
    │   │   └── ProductDetail.css
    │   └── components/
    │       ├── ProductCard.jsx     # Tarjeta individual de producto
    │       └── ProductCard.css
    │
    └── usuarios/
        ├── service/
        │   └── usuarioService.js   # Peticiones Axios para usuarios
        ├── pages/
        │   ├── UserList.jsx        # Vista: listado de usuarios
        │   └── UserList.css
        └── components/
            ├── UserCard.jsx        # Tarjeta individual de usuario
            └── UserCard.css
```

---

## 🚀 Cómo ejecutar el proyecto

### 1. Clonar el repositorio

```bash
git clone https://github.com/usuario/tienda-examen.git
cd tienda-examen
```

### 2. Instalar dependencias

```bash
npm install
```

### 3. Instalar las librerías del proyecto

```bash
npm install react-router-dom axios
```

### 4. Iniciar el servidor de desarrollo

```bash
npm run dev
```

### 5. Abrir en el navegador

```
http://localhost:5173
```

---

## 🗺️ Rutas de la Aplicación

| Ruta | Descripción |
|---|---|
| `/` | Redirige automáticamente a `/productos` |
| `/productos` | Lista todos los productos disponibles |
| `/producto/:id` | Muestra el detalle de un producto específico |
| `/usuarios` | Lista todos los usuarios registrados |

---

## ✨ Funcionalidades Implementadas

- [x] Layout global con header y sidebar colapsable
- [x] Listado de productos consumido desde la API
- [x] Tarjetas de producto con imagen, título, descripción y precio
- [x] Detalle de producto con galería de miniaturas interactiva
- [x] Badge de categoría en el detalle del producto
- [x] Botones "Comprar ahora" y "Agregar al carrito"
- [x] Listado de usuarios con avatar circular
- [x] Manejo de imágenes rotas con imagen de respaldo (placeholder)
- [x] Ítem activo resaltado en el sidebar según la ruta actual
- [x] Sidebar ocultable con el botón hamburguesa

---

## 📸 Vistas de la Aplicación

### Lista de Productos
Muestra todos los productos en una grilla de 3 columnas con tarjetas que incluyen imagen, título, descripción corta y precio.

### Detalle de Producto
Vista de dos columnas: galería de imágenes a la izquierda (miniatura + imagen grande) e información completa a la derecha (categoría, precio, descripción y botones de acción).

### Lista de Usuarios
Muestra los usuarios registrados en tarjetas con avatar circular, nombre en negrita y correo electrónico.

---

## 📝 Notas Técnicas

- El manejo de estado se realizó con `useState` y los efectos secundarios con `useEffect`, sin librerías externas de gestión de estado.
- Las peticiones HTTP se centralizaron en archivos de servicio dedicados (`productoService.js`, `usuarioService.js`) para separar la lógica de la UI.
- Se incluyó una función utilitaria (`limpiarImagen`) en `shared/utils.js` para normalizar las URLs de imágenes que la API de Platzi ocasionalmente devuelve con formato incorrecto.
- El enrutamiento se implementó con React Router DOM v6 usando rutas anidadas bajo un layout compartido.

---

## 📄 Licencia

Proyecto académico desarrollado para el Examen Final de la materia **Desarrollo de Aplicaciones Web**.
Universidad Francisco de Paula Santander Ocaña — 2025. 
