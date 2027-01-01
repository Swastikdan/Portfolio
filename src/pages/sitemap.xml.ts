import type { APIRoute } from "astro";

// The homepage is the only page to index. Add new pages here.
const paths = ["/"];

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths.map((path) => `	<url><loc>${new URL(path, import.meta.env.SITE).href}</loc></url>`).join("\n")}
</urlset>
`;

export const GET: APIRoute = () => {
	return new Response(sitemap, {
		headers: {
			"Content-Type": "application/xml; charset=utf-8",
		},
	});
};
