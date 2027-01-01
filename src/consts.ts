import fluxPreview from "@/assets/flux.webp";
import lightspeedPreview from "@/assets/lightspeed.webp";
import pebblyPreview from "@/assets/pebbly.webp";

export type IconName =
	| "cloudkaptan"
	| "flux"
	| "lightspeed"
	| "pebbly"
	| "github"
	| "linkedin"
	| "email";

export const site = {
	name: "Swastik Dan",
	firstName: "Swastik",
	url: "https://swastikdan.in/",
	email: "hello@swastikdan.in",
	timeZone: "Asia/Kolkata",
	github_profile: "@Swastikdan",
	github_url: "https://github.com/Swastikdan",
	linkdin_profile: "@swastikdan",
	linkdin_url: "https://www.linkedin.com/in/swastikdan",
	logo: "https://ik.imagekit.io/swastikdan/tr:q-50,pr-true/Portfolio/logo.svg",
	profile_image:
		"https://ik.imagekit.io/swastikdan/tr:q-50,pr-true/Portfolio/profile.jpg",
};

export const home = {
	title: "Swastik Dan | Software Engineer",
	description:
		"Software engineer from India. At CloudKaptan I build on Salesforce and wire it up to everything around it. On my own time, I make web, mobile, and AI-powered apps.",
	intro:
		"Software engineer from India. At CloudKaptan I build on Salesforce and wire it up to everything around it; on my own time I make web, mobile, and AI-powered apps.",
};

export const notFound = {
	title: "404 | Page Not Found",
	description: "Page not found.",
};

export const work = [
	{
		company: "CloudKaptan",
		icon: "cloudkaptan" as IconName,
		role: "Software Engineer",
		url: "https://www.cloudkaptan.com/",
		period: "2024 – Present",
	},
];

export const projects = [
	{
		title: "Flux",
		icon: "flux" as IconName,
		tagline: "Local-first player for macOS and Android",
		summary:
			"Plays the films and shows already in your folders, with no account and no server. Add the optional Rust server to stream them across your network.",
		platforms: ["macOS", "Android", "Web"],
		tags: ["Rust", "GPUI", "libmpv", "SQLite", "FFmpeg"],
		github_url: "https://github.com/Swastikdan/Flux",
		live_url: "https://github.com/Swastikdan/Flux/releases/latest",
		preview: fluxPreview,
		preview_alt: "Flux movie library showing a grid of film posters",
	},
	{
		title: "Lightspeed",
		icon: "lightspeed" as IconName,
		tagline: "File sharing for Mac, Windows and Android",
		summary:
			"Sends files straight between nearby devices, with no cloud and no account. Plug in a USB cable and it bonds with Wi-Fi for bigger transfers.",
		platforms: ["macOS", "Windows", "Android"],
		tags: ["Swift", "SwiftUI", "Java", "WPF", "Go"],
		github_url: "https://github.com/Swastikdan/lightspeed",
		live_url: "https://lightspeedapp.vercel.app/",
		preview: lightspeedPreview,
		preview_alt:
			"Lightspeed for Mac sending a 9 GB file to a phone at 91.5 MB/s over USB and Wi-Fi",
	},
	{
		title: "Pebbly",
		icon: "pebbly" as IconName,
		tagline: "Movie and TV discovery with AI picks",
		summary:
			"Keeps your watchlist and episode progress, and lets you share collections. Ask for something to watch by mood, genre or a film you liked.",
		platforms: ["Web"],
		tags: ["TanStack Start", "Cloudflare Workers"],
		github_url: "https://github.com/Swastikdan/Pebbly",
		live_url: "https://pebbly.swastik.workers.dev/",
		preview: pebblyPreview,
		preview_alt: "Pebbly home page with search and a row of trending titles",
	},
];

export const socials = [
	{
		name: "GitHub",
		icon: "github" as IconName,
		handle: "@Swastikdan",
		url: "https://github.com/Swastikdan",
	},
	{
		name: "LinkedIn",
		icon: "linkedin" as IconName,
		handle: "@swastikdan",
		url: "https://www.linkedin.com/in/swastikdan",
	},
];

export const quote = {
	text: "The people who are crazy enough to think they can change the world are the ones who do.",
	author: "Steve Jobs",
};
