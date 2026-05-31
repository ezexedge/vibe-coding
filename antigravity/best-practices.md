# Buenas Prácticas para Aplicaciones Inmobiliarias con Next.js

> Lista curada de recomendaciones extraídas de sitios inmobiliarios populares construidos con Next.js. Estas directrices te ayudarán a crear una experiencia rápida, SEO‑amigable y centrada en el usuario.

## Rendimiento y SEO
- **Generación estática (SSG) para listados de propiedades** – pre‑renderiza páginas que no cambian frecuentemente (ej. inicio, colecciones destacadas) usando `export const revalidate = 60;` para revalidación incremental.
- **Renderizado del lado del servidor (SSR) para filtros dinámicos** – mantén los resultados de búsqueda frescos con `getServerSideProps` o la nueva API `fetch` en componentes servidor.
- **Optimización de imágenes** – utiliza el componente `<Image>` de Next.js con un `loader` que apunte al bucket de Supabase; habilita `blurDataURL` para placeholders progresivos.
- **Carga perezosa de componentes pesados** – `dynamic(() => import('../components/Map'), { ssr: false })` para diferir la carga del mapa hasta después de la hidratación.
- **Cabeceras Cache‑Control** – configura Vercel/Edge para servir recursos estáticos con caché a largo plazo; usa etiquetas `Cache‑Tag` para revalidar datos de propiedades.
- **Manejo de slugs en URLs** – buenas prácticas para generar y servir páginas de detalle de propiedades:
  - Genera slugs a partir del título con una función `slugify` y guárdalos en la columna `slug` de la tabla `properties`.
  - Utiliza `getStaticPaths` con `fallback: 'blocking'` para pre‑renderizar los slugs más populares y generar los restantes bajo demanda.
  - En `getStaticProps` verifica que el slug exista; si no, devuelve `{ notFound: true }` para una página 404.
  - Configura redirecciones 301 de slugs antiguos a los nuevos mediante la tabla de historial o mediante `rewrites` en `next.config.js`.
  - Incluye meta‑tags SEO (`og:title`, `og:url`, `canonical`) basados en el slug para mejorar la indexación.
  - Normaliza los slugs: solo caracteres alfanuméricos, guiones, sin acentos; longitud máxima ~80 caracteres.
  - En el cliente, si el slug cambia después de una edición, usa `router.replace` para actualizar la URL sin recargar.

- **Preconexión de recursos críticos** – `rel="preconnect"` y `rel="dns-prefetch"` para dominios de Supabase y CDNs de fuentes.
- **Minificación y compresión** – habilita compresión Brotli y Gzip en el servidor; asegura que Turbopack elimine código muerto.

## Experiencia de Usuario (UX) y UI
- **Diseño responsivo con CSS Grid/Flex** – 1‑2 columnas en móvil, 3‑4 en escritorio; mantén tarjetas con aspecto cuadrado para consistencia visual.
- **Skeleton loaders** – muestra placeholders mientras se cargan los datos para evitar cambios bruscos de layout.
- **Persistencia de favoritos en `localStorage`** y sincronización opcional con Supabase al iniciar sesión.
- **Navegación accesible** – todos los elementos interactivos deben tener `aria-label`, estados de foco visibles y soporte de teclado.
- **Integración de mapas** – carga perezosa de librerías de mapas (Mapbox/Google) dentro de un componente cliente; inicializa en `useEffect` después del montaje.
- **Filtros avanzados con debounce** – evita solicitudes excesivas mientras el usuario escribe.
- **Modo oscuro automático** – detecta la preferencia del sistema y permite al usuario cambiar manualmente.
- **Animaciones sutiles** – utiliza `transition` y `transform` para hover y carga de tarjetas.

## Datos y API
- **Políticas RLS de Supabase** – habilita `SELECT` público para lecturas y restringe `INSERT/UPDATE` a usuarios autenticados.
- **Capa de mapeo DTO** – convierte filas crudas de Supabase (`image_url`, `property_type`) a camelCase (`imageUrl`, `propertyType`) dentro de una clase de servicio.
- **Paginación por lotes** – usa consultas `range` (`.range(offset, offset + limit)`) para obtener bloques de 20‑30 propiedades.
- **Indexado de búsqueda** – habilita búsqueda de texto completo (`fts`) en `title`, `location` y `description` para consultas rápidas.
- **Cache en el cliente** – almacena resultados de búsquedas comunes en `React Query` o `SWR` con revalidación automática.
- **Webhooks de actualización** – suscríbete a cambios en Supabase para invalidar la caché del lado del cliente.
- **Campos calculados** – agrega `price_formatted` o `distance_to_center` en la base para evitar cálculos en el frontend.

## Arquitectura y Organización del Código
- **Estructura basada en características** – agrupa UI, hooks y servicios por dominio (`/features/property/...`).
- **Tipado estricto** – mantiene una interfaz `Property` rigurosa; evita `any` en los métodos del servicio.
- **Delimitación servidor‑cliente** – coloca la lógica de acceso a datos en `services/` (servidor) y mantén los hooks (`useProperties`) ligeros; nunca expongas directamente el cliente Supabase al UI.
- **Manejo centralizado de errores** – envuelve llamadas a Supabase en `try/catch`; muestra mensajes amigables al usuario (p. ej. “No se pudieron cargar los inmuebles, intente nuevamente”).
- **Componentes reutilizables** – cards, filtros, paginación y modales deben ser componentes atómicos reutilizables.
- **Testing** – escribe pruebas unitarias para los métodos del servicio con `jest` y pruebas de integración de páginas con `playwright`.
- **Storybook** – documenta visualmente los componentes críticos.
- **CI/CD** – integra pruebas y lint en GitHub Actions; despliegue automático a Vercel.

## Seguridad y Entorno
- **Nunca comprometer secretos** – guarda `NEXT_PUBLIC_SUPABASE_URL` y `NEXT_PUBLIC_SUPABASE_ANON_KEY` en `.env.local`; añade `.env*` al `.gitignore`.
- **Política de Seguridad de Contenidos (CSP)** – restringe fuentes de imágenes a `https://*.supabase.co` y a tu dominio propio.
- **Rate limiting** – habilita límites de velocidad en los endpoints públicos de Supabase para evitar abusos.
- **Validación de entrada** – sanitiza los parámetros de búsqueda y filtros para prevenir inyección SQL.
- **HTTPS obligatorio** – fuerza redirección a HTTPS en Vercel y en Supabase.
- **Escaneo de dependencias** – usa `npm audit` o `yarn audit` y actualiza vulnerabilidades regularmente.

## Despliegue y Monitoreo
- **Edge Functions para rutas SEO‑críticas** – usa Supabase Edge Functions o rutas API Edge de Next.js para generar metadatos rápidamente.
- **Analítica** – integra Vercel Analytics o una solución respetuosa con la privacidad (Plausible, PostHog) para seguir vistas de propiedades.
- **Reportes de errores** – captura errores en tiempo de ejecución con Sentry o el monitoreo integrado de Vercel.
- **Observabilidad** – registra tiempos de respuesta de API y métricas de carga de página con Lighthouse CI.
- **Rollback sencillo** – habilita despliegues con previsualizaciones en Vercel para probar cambios antes de producción.
- **CDN de imágenes** – usa la CDN de Supabase o Cloudflare para servir imágenes de propiedades con caching.
- **Compresión automática** – Vercel ya entrega gzip/brotli, pero verifica que los assets estáticos estén optimizados.

---
*Estas prácticas provienen de plataformas inmobiliarias de alto rendimiento como Zillow, Realtor.com y demos open‑source de Next.js.*
