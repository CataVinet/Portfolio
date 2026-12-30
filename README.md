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
| Correo, WhatsApp, LinkedIn, CV, nombre | `src/_data/site.json` |
| Fotografías | `src/_data/fotos.json` |
| Proyectos seleccionados de la Home (textos y orden) | `src/_data/casos.json` |
| Hero y proyectos complementarios | `src/index.njk` |
| Página Sobre mí | `src/sobre-mi.njk` |
| Casos de estudio | `src/casos/` |
| Estructura común de los casos | `src/_includes/layouts/caso.njk` |
| Encabezado, menú, `<head>` | `src/_includes/layouts/base.njk` |
| Footer y contacto | `src/_includes/pie.njk` |
| Enlaces, fotos, capturas y otros componentes | `src/_includes/componentes.njk` |
| Colores, tipografía, estilos | `src/css/styles.css` (las variables de Figma están al inicio) |
| Páginas antiguas que redirigen a la Home | `src/redirecciones.njk` |

El diseño es la versión «V2 · Petróleo y mandarina» de Figma, en tres anchos: 1440, 768 y 390.
Space Grotesk y DM Sans están en `src/fonts/` con su licencia OFL.

### Contacto y CV

En `site.json`, `telefono` va en formato internacional y solo con dígitos (se usa en WhatsApp).
Mientras `cv` esté vacío, «CV», «Ver currículum» y «Descargar CV» no se muestran. Para activarlos,
guarda el PDF en `src/img/` y pon su ruta en `cv`, por ejemplo `"cv": "/img/cv-catalina-vinet.pdf"`.

### Agregar fotografías

Guarda el archivo en `src/img/` y completa `src` y `alt` en `fotos.json`, por ejemplo
`"src": "/img/retrato.jpg"`. `medida` indica el tamaño sugerido. Mientras `src` esté vacío se ve una
superficie neutra con el asterisco. Los retratos pasan a blanco y negro automáticamente.

### Agregar un caso nuevo

1. Copia un archivo de `src/casos/` con otro nombre y cambia `permalink`, los datos y los textos.
2. Agrégalo en `src/_data/casos.json` y su imagen de portada en `src/index.njk`.
3. Actualiza `siguiente` en el caso anterior.

## Publicar en GitHub Pages

Si el sitio queda en `usuario.github.io/nombre-repo/`, compila con el prefijo de la carpeta:

```bash
PATH_PREFIX=/nombre-repo/ npm run build
```
