# Los Espejitos · web y carta digital

Sitio informativo de una cafetería de La Laguna, Tenerife. La portada ayuda a decidir qué pedir, consultar horario y ubicación y llamar al local. La carta digital permite encontrar un plato o una bebida sin recorrer un PDF ni instalar una aplicación. Es un escaparate: no cursa pedidos, no guarda reservas, no cobra y no incluye un panel para editar la carta.

## Estado real · 8 de diciembre de 2026

| Superficie | Estado |
|---|---|
| [Producción Vercel](https://bar-los-espejitos.vercel.app/) | Despliegue de producción marcado READY y asociado al dominio público. El despliegue revisado corresponde al commit `43f394d` de `mejora-carta-independiente`. |
| [Carta publicada](https://bar-los-espejitos.vercel.app/carta/) | Entrada independiente del mismo despliegue. Permite buscar por nombre, categoría o descripción. |
| Rama `main` | Contiene la versión anterior, con la carta integrada en la portada. No es equivalente al código que sirve el dominio público a la fecha de esta revisión. |
| [PR #1](https://github.com/Midjax003/Bar-los-espejitos/pull/1) | Traslada la carta a su URL propia y está abierta. No se fusionó como parte de esta actualización documental. |
| Rediseño posterior | Existe como vista previa separada. No sustituye a producción ni su URL forma parte de este repositorio. |

Se han contrastado el árbol Git, las entradas de la rama y el registro de despliegue. El estado READY no equivale por sí solo a validar horarios, precios, derechos de imagen, datos de reseñas ni todos los recorridos en teléfonos reales.

## Qué incluye

- **Portada:** presentación del local, información práctica, servicios, selección de carta, galería ampliable, reseñas, reservas por teléfono, localización, horario e información de aparcamiento. El material de galería procede de las siete fotos de la web original; no se debe sustituir sin revisar el inventario.
- **Carta:** 19 entradas con precio en seis categorías: bocadillos, hamburguesas, croissants, arepas, cachapas y bebidas. Las entradas son datos del repositorio, no una sincronización con el local.
- **Búsqueda en la carta independiente:** reacciona al escribir, filtra la lista y ofrece sugerencias; la normalización elimina tildes y diferencias de mayúsculas. Se combinan filtros de categoría y consulta. Conviene verificar también los controles de teclado y el cierre en móvil.
- **Contacto:** el sitio deriva las llamadas al teléfono del local y la ubicación a un enlace/mapa. Una llamada no implica una reserva confirmada. No hay un sistema de aforo ni manejo de datos de clientes por la app.

## Piezas del código

| Ruta | Función y precaución |
|---|---|
| `index.html`, `src/main.tsx` | Documento de entrada y montaje de React. |
| `src/App.tsx`, `src/pages/Website.tsx` | Shell y portada. En `main`, la carta y sus datos todavía están dentro de `Website.tsx`. |
| `carta/index.html`, `src/pages/Carta.tsx`, `src/pages/menuData.ts` | Solo en la rama con carta independiente: documento, UI de búsqueda y catálogo de productos. Centralizar cambios de carta en el catálogo en lugar de duplicarlos en la portada. |
| `public/images/` | Cuatro archivos de comida y tres de bebidas. Hay rutas de imagen absolutas; revisar si el sitio se aloja en un subdirectorio. |
| `src/index.css`, `src/components/ui/` | Estilos y componentes reutilizables; el inventario de UI no implica que todos estén activos. |
| `vite.config.ts`, `vercel.json` | Build Vite, salida `dist/public`; en la rama de carta se declaran dos entradas. El hosting debe servir ambas. |

Stack real: React 19 según el manifiesto, TypeScript, Vite 7, Tailwind CSS 4 y Lucide. No hace falta base de datos ni credencial para compilar. El tema, las imágenes y los datos están en el frontend. La web depende de proveedores externos para algunas fuentes y mapas.

## Desarrollo y revisión local

Usar Node 22 LTS reciente (por ejemplo 22.12 o posterior) y npm. Para reproducir la versión de producción, ir a la rama con la carta; para revisar el estado histórico del repositorio, usar `main`.

```bash
git clone https://github.com/Midjax003/Bar-los-espejitos.git
cd Bar-los-espejitos
git switch mejora-carta-independiente
npm install
npm run dev
npm run build
npm run preview
```

Vite usa el puerto 3000 si no se configura `PORT` y la base `/` salvo que se cambie `BASE_PATH`. Tras el build, comprobar que existen `dist/public/index.html` y `dist/public/carta/index.html` en la rama independiente. No hay lockfile en el árbol revisado; antes de exigir compilaciones idénticas, incorporar uno y pasar a `npm ci`. No publicar un build de `main` viejo sobre el dominio: antes hay que sincronizar código y despliegue mediante el PR pertinente.

## Checklist de puesta en producción

1. Abrir la portada y seguir todos los botones a la carta. Pegar `/carta/` en una pestaña nueva y recargar: debe aparecer la carta, no la portada ni un error.
2. Buscar «café» y «cafe», seleccionar una sugerencia por toque y por teclado, cambiar categoría, borrar y verificar el estado sin resultados. Probar una frase larga y anchos de 320–430 px.
3. Abrir y cerrar las siete fotos; comprobar foco, Escape y navegación con teclado. Probar mapa, llamada, horario y regreso a inicio sin efectuar una llamada de prueba real.
4. Cruzar las 19 entradas, precios y horarios con el local, pedir permiso antes de publicar fotos/reseñas no autorizadas y no inventar alérgenos.
5. Hacer revisión separada del rediseño: preservar todas las secciones y comprobar el mismo enlace público para que un QR impreso no quede obsoleto.

## Próximas mejoras, ordenadas por impacto

- **P0.** Reconciliar `main` con la versión pública conservando `/carta/` y añadir una prueba de ruta directa al proceso de release. Fijar dependencias y añadir QA móvil.
- **P1.** Separar información del local y catálogo de la vista. Asegurar precios formateados de forma uniforme, estado «no disponible» y alérgenos confirmados. No anunciar un editor persistente hasta verificar editar → publicar → abrir en un segundo dispositivo.
- **P1.** Probar un QR con la URL estable de la carta desde otro móvil antes de imprimir. Preparar una versión de alto contraste para mesas y definir quién verifica cambios.
- **P2.** Reducir peso de imágenes en móvil, usar dimensiones y formatos modernos, mejorar accesibilidad del visor, revisar tarjetas de redes y añadir datos estructurados solo con información validada.
