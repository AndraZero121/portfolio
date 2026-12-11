import type { CSSProperties } from "react";
import {
	siApache,
	siArchlinux,
	siBun,
	siClaude,
	siComposer,
	siCss,
	siDebian,
	siDocker,
	siElectron,
	siExpress,
	siFilament,
	siFramer,
	siGit,
	siGithub,
	siGo,
	siGooglegemini,
	siGsap,
	siHtml5,
	siHyprland,
	siJavascript,
	siJsonwebtokens,
	siLaravel,
	siMariadb,
	siMongodb,
	siMysql,
	siNextdotjs,
	siNginx,
	siNgrok,
	siNodedotjs,
	siOpencode,
	siPhp,
	siPodman,
	siPostgresql,
	siPostman,
	siPusher,
	siReact,
	siRedis,
	siRust,
	siSqlite,
	siSupabase,
	siTailwindcss,
	siTanstack,
	siThreedotjs,
	siTypescript,
	siUbuntu,
	siVite,
	siVuedotjs,
	siZedindustries,
} from "simple-icons";
import type { Localized } from "./copy.ts";

export type TechIcon = {
	path: string;
	src?: string;
	monochrome?: boolean;
	limeTint?: boolean;
	onDark: string;
	onLight: string;
};

const DRIZZLE_PATH =
	"M6.5 18.8l3.9-6.8c.4-.7 1.3-.9 2-.5.7.4.9 1.3.5 2l-3.9 6.8c-.4.7-1.3.9-2 .5-.7-.4-.9-1.3-.5-2zm4.8-8.3l3.9-6.8c.4-.7 1.3-.9 2-.5.7.4.9 1.3.5 2l-3.9 6.8c-.4.7-1.3.9-2 .5-.7-.4-.9-1.3-.5-2zm7.4 0l3.9-6.8c.4-.7 1.3-.9 2-.5.7.4.9 1.3.5 2l-3.9 6.8c-.4.7-1.3.9-2 .5-.7-.4-.9-1.3-.5-2zm-4.8 8.3l3.9-6.8c.4-.7 1.3-.9 2-.5.7.4.9 1.3.5 2l-3.9 6.8c-.4.7-1.3.9-2 .5-.7-.4-.9-1.3-.5-2z";

const ELYSIA_PATH =
	"M12 2.2c-4.9 0-8.9 3.6-9.6 8.3-.2 1.3.7 2.5 2 2.5.9 0 1.7-.6 1.9-1.5.5-2.6 2.8-4.5 5.7-4.5 3.3 0 5.9 2.5 5.9 5.6 0 2.7-1.9 4.9-4.5 5.4-1 .2-1.7 1.1-1.6 2.1.2 1.1 1.2 1.8 2.3 1.6 4.7-.9 8.1-4.9 8.1-9.8C22.2 6.5 17.6 2.2 12 2.2zm0 6.6a3.4 3.4 0 1 0 0 6.8 3.4 3.4 0 0 0 0-6.8z";

const LENIS_PATH =
	"M4.2 16.8L15.4 5.6c.9-.9 2.4-.9 3.3 0 .9.9.9 2.4 0 3.3L7.5 20.1c-.9.9-2.4.9-3.3 0-.9-.9-.9-2.4 0-3.3zm2.6-10l3.7-3.7c.8-.8 2.2-.8 3 0 .8.8.8 2.2 0 3L9.8 9.8c-.8.8-2.2.8-3 0-.8-.8-.8-2.2 0-3zm7.4 11.4l3.7-3.7c.8-.8 2.2-.8 3 0 .8.8.8 2.2 0 3l-3.7 3.7c-.8.8-2.2.8-3 0-.8-.8-.8-2.2 0-3z";

const VSCODE_PATH =
	"M17.5 2.1L9.2 9.7 4.7 6.3 2.5 7.4v9.2l2.2 1.1 4.5-3.4 8.3 7.6 4-1.9V4l-4-1.9zm0 4.5v10.8L12 12l5.5-5.4zM4.7 14.3V9.7L7.3 12l-2.6 2.3z";

const ANTIGRAVITY_PATH =
	"M12 2.4L3.2 20.2h3.4l2.2-4.6h6.4l2.2 4.6h3.4L12 2.4zm0 5.9l2.2 4.7H9.8L12 8.3z";

const CHATGPT_PATH =
	"M21.4 10.1a5.4 5.4 0 0 0-.5-4.4 5.5 5.5 0 0 0-5.9-2.6 5.4 5.4 0 0 0-4.1-1.8 5.5 5.5 0 0 0-5.2 3.8 5.4 5.4 0 0 0-3.6 2.6 5.5 5.5 0 0 0 .7 6.4 5.4 5.4 0 0 0 .5 4.4 5.5 5.5 0 0 0 5.9 2.6 5.4 5.4 0 0 0 4.1 1.8 5.5 5.5 0 0 0 5.2-3.8 5.4 5.4 0 0 0 3.6-2.6 5.5 5.5 0 0 0-.7-6.4zm-9.4 11.1a4 4 0 0 1-2.6-.9l.1-.1 4.3-2.5c.2-.1.3-.3.3-.6v-6l1.8 1v4.9a4.1 4.1 0 0 1-3.9 4.2zm-8.4-3.6a4 4 0 0 1-.5-2.7l.1.1 4.3 2.5c.2.1.5.1.7 0l5.2-3v2.1l-4.2 2.4a4.1 4.1 0 0 1-5.6-1.4zm-1.1-9a4 4 0 0 1 2.1-1.8v5.1c0 .3.1.5.4.6l5.2 3-1.8 1-4.3-2.5a4.1 4.1 0 0 1-1.6-5.4zm14.9 3.4l-5.2-3 1.8-1 4.3 2.5a4.1 4.1 0 0 1-.6 7.3v-5.2c0-.2-.1-.5-.3-.6zm1.8-2.7l-.1-.1-4.3-2.5c-.2-.1-.5-.1-.7 0l-5.2 3V7.6l4.2-2.4a4.1 4.1 0 0 1 6.1 4.1zm-11.4 3.7l-1.8-1v-4.9a4.1 4.1 0 0 1 6.6-3.3l-.1.1-4.3 2.5c-.2.1-.4.3-.4.6v6zm1-2.2L12 9.4l2.2 1.3v2.6L12 14.6l-2.2-1.3v-2.5z";

const CAELESTIA_PATH =
	"M13.6 2.5a9.6 9.6 0 1 0 7.9 14.9 7.8 7.8 0 0 1-9.9-9.9c.5-1.9 1.2-3.6 2-5zm4.9 1.3l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7.7-2z";

const WINDOWS_PATH =
	"M2 2h9.3v9.3H2V2zm10.7 0H22v9.3h-9.3V2zM2 12.7h9.3V22H2v-9.3zm10.7 0H22V22h-9.3v-9.3z";

const ICONS: Record<string, TechIcon> = {
	Go: { path: siGo.path, onDark: "#00D8FF", onLight: "#007D9C" },
	"Go Template": { path: siGo.path, onDark: "#00D8FF", onLight: "#007D9C" },
	PHP: { path: siPhp.path, onDark: "#9DA2EA", onLight: "#5B5EA6" },
	JavaScript: {
		path: siJavascript.path,
		onDark: "#F7DF1E",
		onLight: "#B07D00",
	},
	TypeScript: {
		path: siTypescript.path,
		onDark: "#60A5FA",
		onLight: "#1E5FB4",
	},
	Laravel: { path: siLaravel.path, onDark: "#FF4D42", onLight: "#D91C10" },
	React: { path: siReact.path, onDark: "#61DAFB", onLight: "#087EA4" },
	"Next.js": { path: siNextdotjs.path, onDark: "#FFFFFF", onLight: "#111111" },
	Rust: { path: siRust.path, onDark: "#EA8C55", onLight: "#B7410E" },
	"Elysia.js": {
		path: ELYSIA_PATH,
		src: "/elysiajs.svg",
		onDark: "#F472B6",
		onLight: "#BE185D",
	},
	Vue: { path: siVuedotjs.path, onDark: "#42B883", onLight: "#1B8554" },
	TanStack: { path: siTanstack.path, onDark: "#38BDF8", onLight: "#0369A1" },
	"Express.js": {
		path: siExpress.path,
		onDark: "#E4E4E7",
		onLight: "#18181B",
	},
	HTML: { path: siHtml5.path, onDark: "#FF6A45", onLight: "#C83D17" },
	HTML5: { path: siHtml5.path, onDark: "#FF6A45", onLight: "#C83D17" },
	CSS: {
		path: siCss.path,
		src: "/css.svg",
		onDark: "#A78BFA",
		onLight: "#663399",
	},
	CSS3: {
		path: siCss.path,
		src: "/css.svg",
		onDark: "#A78BFA",
		onLight: "#663399",
	},
	Electron: {
		path: siElectron.path,
		src: "/electronjs.svg",
		monochrome: true,
		onDark: "#9FEAF9",
		onLight: "#2C6B78",
	},
	"Node.js": { path: siNodedotjs.path, onDark: "#74C365", onLight: "#3E7A30" },
	Bun: { path: siBun.path, onDark: "#FBF0DF", onLight: "#78350F" },
	Composer: { path: siComposer.path, onDark: "#D69E73", onLight: "#7A4823" },
	Vite: { path: siVite.path, onDark: "#BD7CFF", onLight: "#7928CA" },
	"Tailwind CSS": {
		path: siTailwindcss.path,
		onDark: "#38BDF8",
		onLight: "#0284C7",
	},
	Motion: { path: siFramer.path, onDark: "#60A5FA", onLight: "#0055FF" },
	"Framer Motion": {
		path: siFramer.path,
		onDark: "#60A5FA",
		onLight: "#0055FF",
	},
	Lenis: {
		path: LENIS_PATH,
		src: "/lenis.png",
		onDark: "#FF98A2",
		onLight: "#D6285A",
	},
	Podman: { path: siPodman.path, onDark: "#C87AE0", onLight: "#7A2091" },
	Git: { path: siGit.path, onDark: "#F85E4F", onLight: "#D42D1E" },
	GitHub: { path: siGithub.path, onDark: "#FFFFFF", onLight: "#181717" },
	Postman: { path: siPostman.path, onDark: "#FF8559", onLight: "#C94616" },
	ngrok: { path: siNgrok.path, onDark: "#94A3FF", onLight: "#1F1E37" },
	Zed: { path: siZedindustries.path, onDark: "#60A5FA", onLight: "#084CCF" },
	Docker: { path: siDocker.path, onDark: "#60A5FA", onLight: "#1D63ED" },
	Dockerfile: { path: siDocker.path, onDark: "#60A5FA", onLight: "#1D63ED" },
	"Three.js": {
		path: siThreedotjs.path,
		onDark: "#F4F4F5",
		onLight: "#111111",
	},
	GSAP: { path: siGsap.path, onDark: "#0AE448", onLight: "#048A2D" },
	Pusher: { path: siPusher.path, onDark: "#A78BFA", onLight: "#300D4F" },
	Filament: { path: siFilament.path, onDark: "#FDAE4B", onLight: "#B45309" },
	JWT: { path: siJsonwebtokens.path, onDark: "#EB6AFF", onLight: "#A21CAF" },
	Apache: { path: siApache.path, onDark: "#F2575D", onLight: "#B91C22" },
	Nginx: { path: siNginx.path, onDark: "#24C960", onLight: "#007A2E" },
	"VS Code": {
		path: VSCODE_PATH,
		src: "/visual-studio-code.svg",
		onDark: "#38BDF8",
		onLight: "#0066B8",
	},
	Antigravity: {
		path: ANTIGRAVITY_PATH,
		src: "/google-antigravity.svg",
		onDark: "#60A5FA",
		onLight: "#1A73E8",
	},
	Claude: { path: siClaude.path, onDark: "#E68A6B", onLight: "#B8522E" },
	Gemini: { path: siGooglegemini.path, onDark: "#B49CE0", onLight: "#654799" },
	ChatGPT: { path: CHATGPT_PATH, onDark: "#19C37D", onLight: "#0D7C51" },
	OpenCode: { path: siOpencode.path, onDark: "#F4F4F5", onLight: "#18181B" },
	MySQL: { path: siMysql.path, onDark: "#6AA4CF", onLight: "#2C5E85" },
	PostgreSQL: {
		path: siPostgresql.path,
		onDark: "#7096FF",
		onLight: "#3358CC",
	},
	MariaDB: { path: siMariadb.path, onDark: "#5BBCE0", onLight: "#005570" },
	Supabase: { path: siSupabase.path, onDark: "#3FCF8E", onLight: "#0E8752" },
	MongoDB: { path: siMongodb.path, onDark: "#58C959", onLight: "#2B7A2C" },
	SQLite: { path: siSqlite.path, onDark: "#66B8E8", onLight: "#005882" },
	Drizzle: {
		path: DRIZZLE_PATH,
		src: "/drizzle.svg",
		limeTint: true,
		onDark: "#C5F74F",
		onLight: "#4D7C0F",
	},
	"Drizzle ORM": {
		path: DRIZZLE_PATH,
		src: "/drizzle.svg",
		limeTint: true,
		onDark: "#C5F74F",
		onLight: "#4D7C0F",
	},
	Redis: { path: siRedis.path, onDark: "#FF5C52", onLight: "#C82319" },
	"Arch Linux": {
		path: siArchlinux.path,
		onDark: "#38B6F0",
		onLight: "#1275A6",
	},
	Hyprland: { path: siHyprland.path, onDark: "#58E1FF", onLight: "#0284C7" },
	"Caelestia Shell": {
		path: CAELESTIA_PATH,
		onDark: "#C084FC",
		onLight: "#6D28D9",
	},
	Debian: { path: siDebian.path, onDark: "#E64C65", onLight: "#A81D33" },
	Ubuntu: { path: siUbuntu.path, onDark: "#FF703D", onLight: "#C43E12" },
	"Windows 11": { path: WINDOWS_PATH, onDark: "#38BDF8", onLight: "#0067C0" },
};

export interface StackCategory {
	name: Localized;
	secondary: string;
	primary: string[];
	other: string[];
}

export const STACK: StackCategory[] = [
	{
		name: {
			id: "Bahasa Pemrograman & Frameworks",
			en: "Programming Languages & Frameworks",
			ja: "言語とフレームワーク",
		},
		secondary: "プログラミング言語とフレームワーク",
		primary: [
			"Go",
			"PHP",
			"JavaScript",
			"TypeScript",
			"Laravel",
			"React",
			"Next.js",
		],
		other: ["Rust", "Elysia.js", "Express.js", "HTML5", "CSS3", "Electron"],
	},
	{
		name: {
			id: "Tools & Library",
			en: "Tools & Libraries",
			ja: "ツールとライブラリ",
		},
		secondary: "ツールとライブラリ",
		primary: [
			"Node.js",
			"Bun",
			"Composer",
			"Vite",
			"Tailwind CSS",
			"Framer Motion",
			"Lenis",
			"Podman",
			"Git",
			"Postman",
			"ngrok",
			"Zed",
		],
		other: [
			"Docker",
			"Three.js",
			"GSAP",
			"Pusher",
			"Filament",
			"JWT",
			"Apache",
			"Nginx",
			"VS Code",
		],
	},
	{
		name: {
			id: "AI & Asisten Cerdas",
			en: "AI & Intelligent Assistants",
			ja: "AIとインテリジェントアシスタント",
		},
		secondary: "AIとインテリジェントアシスタント",
		primary: ["Antigravity", "Claude", "Gemini"],
		other: ["ChatGPT", "OpenCode"],
	},
	{
		name: {
			id: "Database & Storage",
			en: "Database & Storage",
			ja: "データベースとストレージ",
		},
		secondary: "データベースとストレージ",
		primary: ["MySQL", "PostgreSQL", "MariaDB", "Supabase"],
		other: ["MongoDB", "SQLite", "Redis"],
	},
	{
		name: {
			id: "Sistem Operasi & Environment",
			en: "Operating Systems & Environment",
			ja: "OSと開発環境",
		},
		secondary: "OSと開発環境",
		primary: ["Arch Linux", "Hyprland", "Caelestia Shell"],
		other: ["Debian", "Ubuntu", "Windows 11"],
	},
];

export const iconFor = (name: string): TechIcon | undefined => ICONS[name];

export const iconCssVars = (icon?: TechIcon): CSSProperties | undefined =>
	icon
		? ({
				"--brand-on-dark": icon.onDark,
				"--brand-on-light": icon.onLight,
			} as CSSProperties)
		: undefined;
