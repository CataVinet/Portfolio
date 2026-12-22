# Portafolio — Catalina Vinet

Sitio estático hecho con [Eleventy](https://www.11ty.dev/) a partir del diseño en Figma.

## Uso

```bash
npm install      # una sola vez
npm start        # servidor local en http://localhost:8080 (se recarga solo)
npm run build    # genera el sitio final en _site/
```

## Dónde está cada cosa

| Qué quieres cambiar | Archivo |
| --- | --- |
| Correo, teléfono, LinkedIn, CV, nombre | `src/_data/site.json` |
| Proyectos (Home y listado) | `src/_data/casos.json` |
| Textos de presentación, recorrido, enfoque y comunidad | `src/_data/home.json` |
| Titular del hero y títulos de la Home | `src/index.njk` |
| Listado de proyectos | `src/proyectos.njk` |
| Contenido del caso Crédito digital | `src/casos/credito-digital-tapp.njk` |
| Página provisoria de los casos en preparación | `src/casos/en-preparacion.njk` |
| Estructura de una página de caso | `src/_includes/layouts/caso.njk` |
| Header, footer, `<head>`, fuentes | `src/_includes/layouts/base.njk` |
| Íconos y recorte de la fotografía | `src/_includes/simbolos.njk` |
| Colores, tipografía, estilos | `src/css/styles.css` (las variables de Figma están al inicio) |

### Datos de contacto y CV

En `site.json`, `telefono` va en formato internacional y solo con dígitos (se usa en
WhatsApp y en la llamada) y `telefonoVisible` es el texto que se lee en el footer.
"Copiar correo" usa el mismo `correo`. Mientras `cv` esté vacío, "Ver currículum" no se muestra.
Para activarlo, guarda el PDF en `src/img/` y pon su ruta en `cv`, por ejemplo
`"cv": "/img/cv-catalina-vinet.pdf"`. El botón abre el PDF directamente.

### Agregar imágenes

Guarda el archivo en `src/img/` y completa `src` y `alt` en `casos.json` o `home.json`,
por ejemplo `"src": "/img/webpay.jpg"`. Mientras `src` esté vacío se muestra un
placeholder con el texto de `etiqueta` (`etiquetaCorta` es la versión para celular).

| Imagen | Proporción | Tamaño sugerido |
| --- | --- | --- |
| Fotografía personal (rostro al centro; el recorte quita la esquina superior izquierda y la inferior derecha) | 4:5 vertical | 1040 × 1300 |
| Crédito digital (2) | vertical | 640 × 1400 |
| Postcrédito 3R | 16:9 | 1280 × 720 |
| Webpay | cerca de 2:1 | 1280 × 640 |
| Mercadito, escritorio | 16:9 | 1600 × 900 |
| Mercadito, checkout | 1:2 vertical | 480 × 960 |
| Comunidad y docencia | 5:4 | 1200 × 960 |

### Agregar un caso nuevo

1. Copia `src/casos/credito-digital-tapp.njk` con otro nombre y cambia `permalink` y los textos.
2. En `src/_data/casos.json`, pon esa ruta en el `url` del proyecto y quita `"enPreparacion": true` y `bajada`.

`descripcion` es el texto de la tarjeta; `bajada`, el de la página provisoria del caso.

## Publicar en GitHub Pages

Si el sitio queda en `usuario.github.io/nombre-repo/`, compila con el prefijo de la carpeta:

```bash
PATH_PREFIX=/nombre-repo/ npm run build
```
