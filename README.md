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
| Correo, LinkedIn, CV, nombre, ciudad | `src/_data/site.json` |
| Tarjetas de casos de la Home | `src/_data/casos.json` |
| Especialidades, principios, trayectoria, comunidad | `src/_data/home.json` |
| Textos del hero, títulos de la Home | `src/index.njk` |
| Contenido del caso Crédito Digital TAPP | `src/casos/credito-digital-tapp.njk` |
| Estructura de una página de caso | `src/_includes/layouts/caso.njk` |
| Navegación, `<head>`, fuentes | `src/_includes/layouts/base.njk` |
| Colores, tipografía, estilos | `src/css/styles.css` (las variables de Figma están al inicio) |

### Agregar imágenes

Guarda el archivo en `src/img/` y pon su ruta en el campo `imagen` / `src`
correspondiente, por ejemplo `"imagen": "/img/credito-tapp.jpg"`.
Mientras el campo esté vacío se muestra el placeholder lila del diseño.

### Agregar un caso nuevo

1. Copia `src/casos/credito-digital-tapp.njk` con otro nombre y cambia `permalink` y los textos.
2. En `src/_data/casos.json`, pon esa ruta en el `url` de la tarjeta.

## Publicar en GitHub Pages

Si el sitio queda en `usuario.github.io/nombre-repo/`, compila con el prefijo de la carpeta:

```bash
PATH_PREFIX=/nombre-repo/ npm run build
```
