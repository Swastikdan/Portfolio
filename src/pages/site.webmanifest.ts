import type { APIRoute } from "astro";

import { home } from "@/consts";

const manifest = {
	name: "Swastik Dan | Portfolio",
	short_name: "Swastik Dan",
	description: home.description,
	start_url: "/",
	display: "standalone",
	background_color: "#f5f6f7",
	theme_color: "#f5f6f7",
	orientation: "portrait",
	categories: [
		"web developer",
		"web design",
		"website design",
		"web development services",
		"front-end web development",
	],
	lang: "en-US",
	icons: [
		{ src: "/icon-192x192.png", sizes: "192x192", type: "image/png" },
		{ src: "/icon-512x512.png", sizes: "512x512", type: "image/png" },
	],
};

export const GET: APIRoute = () => {
	return new Response(JSON.stringify(manifest), {
		headers: {
			"Content-Type": "application/json; charset=utf-8",
		},
	});
};
