// Sitemap gerado no build (/sitemap.xml). O site tem só duas páginas, então a lista é escrita
// à mão, sem dependência extra. Página nova? Acrescente o caminho aqui (com a barra final,
// igual à URL canônica de cada página).
import type { APIRoute } from 'astro';

const paginas = ['/', '/links/'];

export const GET: APIRoute = ({ site }) => {
  const urls = paginas
    .map((caminho) => `  <url><loc>${new URL(caminho, site)}</loc></url>`)
    .join('\n');

  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
  );
};
