import type { APIRoute } from 'astro';

export const prerender = true;

export const GET: APIRoute = () => {
	const es = 'https://mrezk84.github.io/presentacion_page/';
	const en = 'https://mrezk84.github.io/presentacion_page/en/';
	const lastmod = new Date().toISOString();
	// Cada idioma es una URL propia y las dos se declaran alternativas entre sí.
	const pages = [
		{ url: es, lastmod, changefreq: 'weekly', priority: 1.0 },
		{ url: en, lastmod, changefreq: 'weekly', priority: 0.9 },
	];

	const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
		xmlns:xhtml="http://www.w3.org/1999/xhtml">
	${pages
		.map(
			(page) => `
	<url>
		<loc>${page.url}</loc>
		<lastmod>${page.lastmod}</lastmod>
		<changefreq>${page.changefreq}</changefreq>
		<priority>${page.priority}</priority>
		<xhtml:link rel="alternate" hreflang="es" href="${es}" />
		<xhtml:link rel="alternate" hreflang="en" href="${en}" />
	</url>`
		)
		.join('')}
</urlset>`;

	return new Response(sitemap, {
		headers: {
			'Content-Type': 'application/xml',
			'Cache-Control': 'public, max-age=3600',
		},
	});
};
