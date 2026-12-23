import { servicos } from '../data/site.js';
import posts from '../data/posts.json';
export const GET = ({ site }) => {
  const rotas = ['/', '/servicos', ...servicos.map((s) => `/servicos/${s.slug}`), '/sobre-nos', '/plano-bem-estar-wulf', '/contato', '/blog', ...posts.map((p) => `/blog/${p.slug}`), '/politica-de-privacidade', '/termos-de-uso'];
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${rotas.map((r) => `<url><loc>${new URL(r, site)}</loc></url>`).join('')}</urlset>`, { headers: { 'Content-Type': 'application/xml' } });
};
