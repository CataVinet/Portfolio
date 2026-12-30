import { HtmlBasePlugin } from "@11ty/eleventy";

export default function (eleventyConfig) {
  // Copia los estilos y las imágenes tal cual al sitio generado
  eleventyConfig.addPassthroughCopy("src/css");
  eleventyConfig.addPassthroughCopy("src/img");
  eleventyConfig.addPassthroughCopy("src/js");
  eleventyConfig.addPassthroughCopy("src/fonts");

  // Ajusta las rutas que empiezan con "/" si el sitio vive en una subcarpeta
  // (por ejemplo GitHub Pages en usuario.github.io/portafolio/)
  eleventyConfig.addPlugin(HtmlBasePlugin);
}

export const config = {
  dir: {
    input: "src",
    output: "_site",
  },
  // Para publicar en una subcarpeta: PATH_PREFIX=/portafolio/ npm run build
  pathPrefix: process.env.PATH_PREFIX || "/",
  templateFormats: ["njk", "md", "html"],
  htmlTemplateEngine: "njk",
  markdownTemplateEngine: "njk",
};
