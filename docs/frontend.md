# 21 de diciembre de 2026 · Primera versión del frontend

El monorepo usa npm workspaces. Solo frontend está registrado. Las aplicaciones admin y backend se añadirán cuando tengan su propio package.json.

## Sigue una tarjeta desde la URL

- main.jsx monta React en el elemento root y activa BrowserRouter.
- App.jsx mantiene Navbar y Footer alrededor de las páginas y traduce /bancos.html a /categorias/bancos.
- pages/CategoryPage.jsx lee el parámetro slug. En esa URL vale bancos. Pide la categoría a services/catalog.js, que por ahora lee data/catalog.json.
- components/catalog/Collection.jsx recibe products. Guarda la búsqueda y el tipo con useState. Al cambiar cualquiera de ellos React vuelve a ejecutar el componente y filterProducts calcula la lista visible.
- ProductGrid.jsx transforma cada elemento de esa lista en una tarjeta mediante map. La clave key permite a React identificar cada ficha dentro de su lista.
- ProductCard.jsx recibe product como propiedad (prop). Usa sus datos para mostrar la foto, nombre, descripción, especificaciones y enlace opcional al PDF. El identificador actual proviene del HTML y no constituye un SKU.
- pages/HomePage.jsx compone las cinco secciones de inicio desde components/home. Los estilos están en styles. Las imágenes y el PDF se sirven desde public/assets.

## Comprobaciones y pendientes

Se conservaron 29 fichas de sillones, 7 de bancos, 2 de sofás cama, 7 de comedores y 2 de mesas. Prueba una búsqueda inexistente y pulsa Ver todos. Cambia de categoría y comprueba que los filtros se reinician. Prism conserva la ficha web sin enlace individual al PDF.

Queda por revisar el contenido comercial original, especialmente las etiquetas de Dayton y Moren en destacados. Comprobar Safari y dispositivos físicos. Antes de sustituir el JSON definir variantes, SKU, contrato de API y estados de carga y error. El servidor y el panel siguen pendientes.
