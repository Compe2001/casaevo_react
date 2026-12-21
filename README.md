# Casaevo · Frontend React

Usa Node.js 24 con npm. Abre la carpeta CASAEVO en tu editor. Desde esa raíz, donde están package-lock.json y frontend, ejecuta

```bash
npm ci
npm run dev
```

Abre la dirección local indicada por Vite. Para detenerlo usa Ctrl+C. Para comprobar el resultado optimizado ejecuta primero `npm run build` y después `npm run preview`. El resultado queda en frontend/dist. El alojamiento deberá servir index.html para rutas de navegación que no correspondan a archivos, incluidas las antiguas .html.

## Primera práctica

1. Abre /categorias/bancos. Busca Altivo y despliega sus medidas.
2. En frontend/src/data/catalog.json busca Altivo y cambia temporalmente una palabra de su descripción. Guarda y observa el resultado. Deshaz el cambio.
3. En frontend/src/components/catalog/ProductCard.jsx cambia “Ver detalles y medidas” por “Consultar medidas”. Comprueba que afecta a todas las tarjetas de las cinco categorías. Deshaz el cambio.
4. Lee docs/frontend.md para entender por qué cada edición tiene un alcance diferente.

No publiques todavía. Los datos de contacto, destacados y testimonios originales requieren revisión. El formulario no envía mensajes. Las fuentes e iconos externos requieren internet.
