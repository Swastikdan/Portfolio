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
		"Swastik Dan is a software engineer from India who builds on Salesforce at CloudKaptan and makes web, mobile and AI-powered apps.",
	intro:
		"I’m a software engineer from India. At CloudKaptan, I build on Salesforce and connect it to other systems. In my own time, I make web, mobile and AI-powered apps.",
};

export const notFound = {
	title: "Page not found | Swastik Dan",
	description: "This page doesn’t exist.",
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
		tagline: "Media player for your own video files",
		summary:
			"Plays films and shows from folders on your Mac or Android phone, without an account or a server. Add the optional server to watch in a browser or on other devices at home.",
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
			"Sends files directly between devices on the same network, without a cloud service or an account. On a Mac, you can add a USB cable to speed up large transfers to an Android phone.",
		platforms: ["macOS", "Windows", "Android"],
		tags: ["Swift", "SwiftUI", "Java", "WPF", "Go"],
		github_url: "https://github.com/Swastikdan/lightspeed",
		live_url: "https://lightspeedapp.vercel.app/",
		preview: lightspeedPreview,
		preview_alt:
			"Lightspeed on a Mac, sending a large video to an Android phone over USB and Wi-Fi",
	},
	{
		title: "Pebbly",
		icon: "pebbly" as IconName,
		tagline: "Find and track films and TV shows",
		summary:
			"Search films and shows, keep a watchlist and mark the episodes you’ve seen. You can also make collections and share them. Some accounts get AI suggestions.",
		platforms: ["Web"],
		tags: ["TanStack Start", "Cloudflare Workers"],
		github_url: "https://github.com/Swastikdan/Pebbly",
		live_url: "https://pebbly.swastik.workers.dev/",
		preview: pebblyPreview,
		preview_alt: "Pebbly home page with search and a row of trending titles",
	},
];

export const skills = [
	"Apex",
	"Lightning Web Components",
	"TypeScript",
	"React",
	"Next.js",
	"Node.js",
	"React Native",
	"Expo",
	"Java",
	"Swift",
	"Rust",
	"Postgres",
	"Cloudflare Workers",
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
	author_url: "https://en.wikipedia.org/wiki/Steve_Jobs",
	source: "“Think different”",
	source_url: "https://en.wikipedia.org/wiki/Think_different",
};
