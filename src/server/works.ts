import { createServerFn } from "@tanstack/react-start";

export interface WorkRepo {
	id: string;
	name: string;
	owner: "untrustnova" | "AndraZero121";
	repoFullName: string;
	title: string;
	jpTitle: string;
	description: string;
	language: string;
	languageColor: string;
	stars: number;
	forks: number;
	topics: string[];
	techStack: string[];
	githubUrl: string;
	liveUrl?: string | null;
	image?: string | null;
	updatedAt: string;
}

export const DEFAULT_WORKS: WorkRepo[] = [
	{
		id: "kuzunoha",
		name: "kuzunoha",
		owner: "AndraZero121",
		repoFullName: "AndraZero121/kuzunoha",
		title: "kuzunoha",
		jpTitle: "リアルタイム監視基盤",
		description:
			"A Self-Hosted Real-Time Uptime & Log Telemetry Dashboard powered by a Rust telemetry engine, SQLite, and React.",
		language: "TypeScript",
		languageColor: "#3178c6",
		stars: 1,
		forks: 0,
		topics: [
			"dashboard",
			"log-telementry",
			"realtime",
			"realtime-uptime",
			"rust",
			"sqlite",
			"vite-react",
		],
		techStack: ["TypeScript", "Rust", "React", "Vite", "SQLite", "Docker"],
		githubUrl: "https://github.com/AndraZero121/kuzunoha",
		liveUrl: null,
		updatedAt: "2026-12-01T03:40:31Z",
	},
	{
		id: "andra-portfolio",
		name: "andra-portfolio",
		owner: "AndraZero121",
		repoFullName: "AndraZero121/portfolio",
		title: "andra-portfolio",
		jpTitle: "本ポートフォリオサイト",
		description:
			"Official Repo For My Portfolio Website built with TanStack Start, React, Tailwind CSS, Motion, Lenis, and Bun.",
		language: "TypeScript",
		languageColor: "#3178c6",
		stars: 1,
		forks: 0,
		topics: [
			"lenis",
			"motion",
			"portfolio",
			"portfolio-website",
			"react",
			"tailwindcss",
			"tanstack",
		],
		techStack: [
			"TypeScript",
			"React",
			"TanStack",
			"Tailwind CSS",
			"Motion",
			"Lenis",
			"Bun",
			"Vite",
		],
		githubUrl: "https://github.com/AndraZero121/portfolio",
		liveUrl: "https://andrazero121.my.id",
		image: "/andrazero121-portfolio.png",
		updatedAt: "2026-12-08T02:08:15Z",
	},
	{
		id: "shiroko-nn-code-php",
		name: "shiroko-nn-code-php",
		owner: "AndraZero121",
		repoFullName: "AndraZero121/shiroko-nn-code-php",
		title: "shiroko-nn-code-php",
		jpTitle: "ASCIIエンコードエンジン",
		description:
			"Convert the String Text into ASCII Based structural representations with custom Shiroko behavior.",
		language: "PHP",
		languageColor: "#777bb4",
		stars: 3,
		forks: 0,
		topics: ["ascii", "asciidoc", "converter", "php"],
		techStack: ["PHP", "HTML5", "CSS3"],
		githubUrl: "https://github.com/AndraZero121/shiroko-nn-code-php",
		liveUrl: "https://shiroko-converter.rf.gd/?i=1",
		image: "/shirokolang-converter.png",
		updatedAt: "2026-12-04T02:15:05Z",
	},
	{
		id: "zarman-creative-showcase",
		name: "zarman-creative-showcase",
		owner: "untrustnova",
		repoFullName: "untrustnova/zarman-creative-showcase",
		title: "zarman-creative-showcase",
		jpTitle: "クリエイティブポートフォリオ",
		description:
			"Interactive showcase portfolio website crafted for @AsiffZR with React, Vite, Motion, and high-polish transitions.",
		language: "TypeScript",
		languageColor: "#3178c6",
		stars: 0,
		forks: 0,
		topics: [
			"motion",
			"portfolio",
			"portfolio-website",
			"react",
			"showcase",
			"vite",
		],
		techStack: [
			"TypeScript",
			"React",
			"Vite",
			"Tailwind CSS",
			"Motion",
			"Three.js",
			"GSAP",
		],
		githubUrl: "https://github.com/untrustnova/zarman-creative-showcase",
		liveUrl: "https://zarman-creative.vercel.app",
		image: "/zarman.png",
		updatedAt: "2026-09-10T10:12:18Z",
	},
	{
		id: "rusters-core",
		name: "rusters-core",
		owner: "untrustnova",
		repoFullName: "untrustnova/rusters-core",
		title: "rusters-core",
		jpTitle: "コアエンジン",
		description:
			"The high-performance core runtime engine for the Rusters ecosystem, engineered in Rust.",
		language: "Rust",
		languageColor: "#dea584",
		stars: 0,
		forks: 0,
		topics: ["core", "engine", "rust", "system"],
		techStack: ["Rust"],
		githubUrl: "https://github.com/untrustnova/rusters-core",
		liveUrl: null,
		updatedAt: "2026-08-09T10:36:45Z",
	},
	{
		id: "rusters-cli",
		name: "rusters-cli",
		owner: "untrustnova",
		repoFullName: "untrustnova/rusters-cli",
		title: "rusters-cli",
		jpTitle: "CLIフレームワーク",
		description:
			"Rust-based developer CLI and web framework inspired by the Laravel artisan workflow.",
		language: "Rust",
		languageColor: "#dea584",
		stars: 0,
		forks: 0,
		topics: ["cli", "framework", "rust", "rust-cli", "rusters"],
		techStack: ["Rust", "Vue", "CSS3", "Go Template"],
		githubUrl: "https://github.com/untrustnova/rusters-cli",
		liveUrl: null,
		updatedAt: "2026-08-09T10:36:50Z",
	},
	{
		id: "nova",
		name: "nova",
		owner: "untrustnova",
		repoFullName: "untrustnova/nova",
		title: "nova",
		jpTitle: "バックエンドフレームワーク",
		description:
			"Nova.js is a lightweight web framework built on JavaScript and Bun, powered by Seishiro core.",
		language: "JavaScript",
		languageColor: "#f7df1e",
		stars: 0,
		forks: 0,
		topics: ["framework", "nova", "novajs", "seishiro", "seishiroapi"],
		techStack: ["JavaScript", "Bun", "Vue"],
		githubUrl: "https://github.com/untrustnova/nova",
		liveUrl: "https://untrustnova.github.io/novaweb",
		updatedAt: "2026-07-22T12:52:30Z",
	},
	{
		id: "vite-study-finance-dashboard",
		name: "vite-study-finance-dashboard",
		owner: "AndraZero121",
		repoFullName: "AndraZero121/vite-study-finance-dashboard",
		title: "vite-study-finance-dashboard",
		jpTitle: "家計管理学習ダッシュボード",
		description:
			"My Source Code for helping beginners to know about Vite React.",
		language: "JavaScript",
		languageColor: "#f7df1e",
		stars: 0,
		forks: 0,
		topics: ["finance", "financial-analysis", "vite"],
		techStack: ["JavaScript", "React", "Vite", "CSS3", "HTML5"],
		githubUrl: "https://github.com/AndraZero121/vite-study-finance-dashboard",
		liveUrl: null,
		updatedAt: "2026-12-04T02:20:00Z",
	},
	{
		id: "az-chat-ai",
		name: "az-chat-ai",
		owner: "AndraZero121",
		repoFullName: "AndraZero121/az-chat-ai",
		title: "az-chat-ai",
		jpTitle: "AIチャットアプリ",
		description: "My first time using Next.js and making my first Chat AI.",
		language: "CSS",
		languageColor: "#663399",
		stars: 1,
		forks: 0,
		topics: ["nextjs", "chat-ai", "javascript"],
		techStack: ["Next.js", "JavaScript", "CSS3"],
		githubUrl: "https://github.com/AndraZero121/az-chat-ai",
		liveUrl: null,
		updatedAt: "2026-12-04T02:20:59Z",
	},
];

const TOPIC_TO_STACK: Record<string, string[]> = {
	rust: ["Rust"],
	sqlite: ["SQLite"],
	"vite-react": ["Vite", "React"],
	react: ["React"],
	vite: ["Vite"],
	tailwindcss: ["Tailwind CSS"],
	tanstack: ["TanStack"],
	motion: ["Motion"],
	lenis: ["Lenis"],
	php: ["PHP"],
	docker: ["Docker"],
	css: ["CSS3"],
	css3: ["CSS3"],
	electron: ["Electron"],
	elysia: ["Elysia.js"],
	elysiajs: ["Elysia.js"],
	drizzle: ["Drizzle"],
	"drizzle-orm": ["Drizzle"],
};

const LANG_NORMALIZE: Record<string, string> = {
	CSS: "CSS3",
	HTML: "HTML5",
	Dockerfile: "Docker",
};

function cleanRepoDescription(
	raw: string | null | undefined,
	fallback: string,
) {
	if (!raw || typeof raw !== "string") return fallback;
	const cleaned = raw
		.replace(
			/^[\p{Emoji_Presentation}\p{Extended_Pictographic}[\]\s😛|¦•·]+/gu,
			"",
		)
		.trim();
	return cleaned.length > 0 ? cleaned : fallback;
}

function mergeTechStacks(
	baseStack: string[],
	languagesObj: Record<string, number> | null,
	topics: string[],
): string[] {
	const result: string[] = [...baseStack];
	const add = (label: string) => {
		const normalized = LANG_NORMALIZE[label] ?? label;
		if (!result.includes(normalized)) result.push(normalized);
	};

	if (languagesObj) {
		for (const lang of Object.keys(languagesObj)) {
			add(lang);
		}
	}
	for (const topic of topics) {
		const mapped = TOPIC_TO_STACK[topic.toLowerCase()];
		if (mapped) {
			for (const entry of mapped) add(entry);
		}
	}
	return result.slice(0, 8);
}

let worksCache: { timestamp: number; data: WorkRepo[] } | null = null;
const CACHE_TTL_MS = 5 * 60 * 1000;

export const getWorksFn = createServerFn({ method: "GET" }).handler(
	async (): Promise<WorkRepo[]> => {
		if (worksCache && Date.now() - worksCache.timestamp < CACHE_TTL_MS) {
			return worksCache.data;
		}
		try {
			const headers: Record<string, string> = {
				"User-Agent": "andra-portfolio-app",
				Accept: "application/vnd.github.v3+json",
			};

			if (process.env.GITHUB_TOKEN) {
				headers.Authorization = `token ${process.env.GITHUB_TOKEN}`;
			}

			const updatedWorks = await Promise.all(
				DEFAULT_WORKS.map(async (work) => {
					const controller = new AbortController();
					const timeoutId = setTimeout(() => controller.abort(), 3500);
					try {
						const [repoRes, langsRes] = await Promise.all([
							fetch(`https://api.github.com/repos/${work.repoFullName}`, {
								headers,
								signal: controller.signal,
							}),
							fetch(
								`https://api.github.com/repos/${work.repoFullName}/languages`,
								{
									headers,
									signal: controller.signal,
								},
							),
						]);

						if (!repoRes.ok) {
							return work;
						}

						const data = await repoRes.json();
						const langsData: Record<string, number> | null = langsRes.ok
							? await langsRes.json()
							: null;

						const nextTopics =
							Array.isArray(data.topics) && data.topics.length > 0
								? data.topics
								: work.topics;

						const detectedLang =
							data.language && data.language !== "HTML"
								? data.language
								: work.language;

						return {
							...work,
							stars:
								typeof data.stargazers_count === "number"
									? data.stargazers_count
									: work.stars,
							forks:
								typeof data.forks_count === "number"
									? data.forks_count
									: work.forks,
							language: detectedLang,
							description: cleanRepoDescription(
								data.description,
								work.description,
							),
							topics: nextTopics,
							techStack: mergeTechStacks(work.techStack, langsData, nextTopics),
							liveUrl: data.homepage
								? data.homepage.startsWith("http")
									? data.homepage
									: `https://${data.homepage}`
								: work.liveUrl,
							updatedAt: data.updated_at || work.updatedAt,
						};
					} catch {
						return work;
					} finally {
						clearTimeout(timeoutId);
					}
				}),
			);

			worksCache = { timestamp: Date.now(), data: updatedWorks };
			return updatedWorks;
		} catch (err) {
			console.warn("GitHub API fetch fallback to static dataset:", err);
			return DEFAULT_WORKS;
		}
	},
);
