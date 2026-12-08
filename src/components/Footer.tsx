import { useLenis } from "lenis/react";
import { ArrowUp, ArrowUpRight, Building2, MapPin } from "lucide-react";
import {
	siBun,
	siReact,
	siTailwindcss,
	siTanstack,
	siTypescript,
	siVite,
} from "simple-icons";
import type { Locale } from "#/content/copy.ts";
import { getLocale } from "#/paraglide/runtime";

const GithubIcon = ({ className }: { className?: string }) => (
	<svg
		aria-hidden="true"
		className={className || "w-4 h-4 fill-current"}
		viewBox="0 0 24 24"
	>
		<path
			fill="currentColor"
			d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"
		/>
	</svg>
);

const TECH_STACK = [
	{ name: "React", icon: siReact },
	{ name: "TypeScript", icon: siTypescript },
	{ name: "TanStack", icon: siTanstack },
	{ name: "Tailwind CSS", icon: siTailwindcss },
	{ name: "Bun", icon: siBun },
	{ name: "Vite", icon: siVite },
] as const;

const FOOTER_COPY: Record<
	Locale,
	{
		role: string;
		navTitle: string;
		connTitle: string;
		sysTitle: string;
		backTop: string;
		backTopTitle: string;
		rights: string;
		nav: readonly { label: string; href: string; index: string }[];
	}
> = {
	id: {
		role: "(AndraZero121), Backend Developer dan DevOps di Novarsity Digital Indonesia. Menulis API, CLI, dan layanan web dari Semarang.",
		navTitle: "Navigasi",
		connTitle: "Koneksi",
		sysTitle: "Sistem",
		backTop: "KEMBALI KE ATAS",
		backTopTitle: "Kembali ke bagian atas halaman",
		rights: "All rights reserved.",
		nav: [
			{ label: "Home", href: "#home", index: "01" },
			{ label: "About Me", href: "#about", index: "02" },
			{ label: "Journey", href: "#experience", index: "03" },
			{ label: "Works", href: "#works", index: "04" },
			{ label: "Tech Stack", href: "#stack", index: "05" },
		],
	},
	en: {
		role: "(AndraZero121), Backend Developer and DevOps Engineer at Novarsity Digital Indonesia. Crafting APIs, CLIs, and resilient web services from Semarang.",
		navTitle: "Navigation",
		connTitle: "Connections",
		sysTitle: "Stack",
		backTop: "BACK TO TOP",
		backTopTitle: "Scroll back to top of page",
		rights: "All rights reserved.",
		nav: [
			{ label: "Home", href: "#home", index: "01" },
			{ label: "About Me", href: "#about", index: "02" },
			{ label: "Journey", href: "#experience", index: "03" },
			{ label: "Works", href: "#works", index: "04" },
			{ label: "Tech Stack", href: "#stack", index: "05" },
		],
	},
	ja: {
		role: "(AndraZero121)、Novarsity Digital Indonesiaのバックエンド開発者・DevOpsエンジニア。スマランを拠点にAPIやCLI、堅牢なWeb基盤を開発しています。",
		navTitle: "ナビゲーション",
		connTitle: "リンク",
		sysTitle: "構成",
		backTop: "トップへ戻る",
		backTopTitle: "ページの先頭へ戻る",
		rights: "All rights reserved.",
		nav: [
			{ label: "ホーム", href: "#home", index: "01" },
			{ label: "概要", href: "#about", index: "02" },
			{ label: "経歴", href: "#experience", index: "03" },
			{ label: "実績", href: "#works", index: "04" },
			{ label: "技術スタック", href: "#stack", index: "05" },
		],
	},
};

export default function Footer() {
	const lenis = useLenis();
	const locale = getLocale() as Locale;
	const copy = FOOTER_COPY[locale] ?? FOOTER_COPY.en;

	const handleScrollToTop = () => {
		if (lenis) {
			lenis.scrollTo(0, {
				duration: 1.4,
				easing: (t) => Math.min(1, 1.001 - 2 ** (-10 * t)),
			});
		} else {
			window.scrollTo({ top: 0, behavior: "smooth" });
		}
	};

	const handleNavClick = (href: string) => {
		if (href.startsWith("#")) {
			if (lenis) {
				lenis.scrollTo(href, {
					duration: 1.2,
					easing: (t) => Math.min(1, 1.001 - 2 ** (-10 * t)),
				});
			} else {
				document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
			}
		}
	};

	return (
		<footer
			id="footer"
			className="relative w-full border-t border-line bg-paper text-ink transition-colors duration-500"
		>
			<div className="wrap pt-12 sm:pt-16 pb-24 md:pb-16">
				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-10 sm:pb-12 border-b border-line">
					{/* Column 1: Identity */}
					<div className="lg:col-span-5 flex flex-col justify-between gap-6">
						<div>
							<div className="flex items-center gap-3">
								<img
									src="/logoandranew.png"
									alt="Logo Andra"
									width={36}
									height={36}
									className="w-8 h-8 sm:w-9 sm:h-9 object-contain shrink-0"
								/>
								<div className="flex items-baseline gap-2">
									<span className="font-sans font-bold tracking-tight text-lg sm:text-xl text-ink">
										ANDRA
									</span>
									<span
										lang="ja"
										className="text-xs sm:text-sm font-normal font-jp tracking-wide text-hanko"
									>
										/ アンドラ
									</span>
								</div>
							</div>

							<p className="mt-4 text-xs sm:text-sm text-mute leading-[1.75] max-w-md">
								<strong className="font-semibold text-ink">
									Diandra Anursa Syabandira
								</strong>{" "}
								{copy.role}
							</p>
						</div>

						<div className="flex items-center gap-2.5 text-xs font-mono text-mute">
							<span className="inline-flex items-center justify-center w-6 h-6 rounded-none border border-line bg-ghost shrink-0">
								<MapPin className="w-3.5 h-3.5 text-hanko" aria-hidden="true" />
							</span>
							<span>Semarang, Jawa Tengah, Indonesia</span>
						</div>
					</div>

					{/* Column 2: Navigation */}
					<div className="lg:col-span-2 space-y-3">
						<h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-ink">
							{copy.navTitle}{" "}
							<span lang="ja" className="text-hanko font-normal font-jp">
								/ 案内
							</span>
						</h3>
						<ul className="space-y-1 text-xs sm:text-sm">
							{copy.nav.map((item) => (
								<li key={item.href}>
									<button
										type="button"
										onClick={() => handleNavClick(item.href)}
										className="text-mute hover:text-ink transition-colors duration-150 inline-flex items-center gap-2 cursor-pointer bg-transparent border-0 p-0 min-h-[44px] sm:min-h-[30px] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-hanko"
									>
										<span>{item.label}</span>
										<span className="text-[10px] text-mute font-mono">
											/ {item.index}
										</span>
									</button>
								</li>
							))}
						</ul>
					</div>

					{/* Column 3: Connections */}
					<div className="lg:col-span-3 space-y-3">
						<h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-ink">
							{copy.connTitle}{" "}
							<span lang="ja" className="text-hanko font-normal font-jp">
								/ リンク
							</span>
						</h3>
						<ul className="space-y-1 text-xs sm:text-sm">
							<li>
								<a
									href="https://github.com/AndraZero121"
									target="_blank"
									rel="noopener noreferrer"
									className="group/link text-mute hover:text-ink transition-colors duration-150 inline-flex items-center gap-2 no-underline min-h-[44px] sm:min-h-[32px] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-hanko"
								>
									<GithubIcon className="w-3.5 h-3.5 shrink-0 text-ink" />
									<span>GitHub (@AndraZero121)</span>
									<ArrowUpRight
										className="w-3 h-3 text-hanko opacity-80 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform"
										aria-hidden="true"
									/>
								</a>
							</li>
							<li>
								<a
									href="https://github.com/untrustnova"
									target="_blank"
									rel="noopener noreferrer"
									className="group/link text-mute hover:text-ink transition-colors duration-150 inline-flex items-center gap-2 no-underline min-h-[44px] sm:min-h-[32px] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-hanko"
								>
									<Building2
										className="w-3.5 h-3.5 shrink-0 text-ink"
										aria-hidden="true"
									/>
									<span>Novarsity Digital ID</span>
									<ArrowUpRight
										className="w-3 h-3 text-hanko opacity-80 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform"
										aria-hidden="true"
									/>
								</a>
							</li>
						</ul>
					</div>

					{/* Column 4: System / Stack */}
					<div className="lg:col-span-2 space-y-3">
						<h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-ink">
							{copy.sysTitle}{" "}
							<span lang="ja" className="text-hanko font-normal font-jp">
								/ 構成
							</span>
						</h3>
						<div className="flex flex-wrap gap-1.5">
							{TECH_STACK.map((tech) => (
								<span
									key={tech.name}
									className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium px-2.5 py-1 rounded-none bg-ghost text-ink border border-line"
								>
									<svg
										aria-hidden="true"
										viewBox="0 0 24 24"
										className="w-3 h-3 fill-current shrink-0 text-mute"
									>
										<path d={tech.icon.path} />
									</svg>
									<span>{tech.name}</span>
								</span>
							))}
						</div>
					</div>
				</div>

				{/* Sub-Footer */}
				<div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-mute">
					<p className="text-center sm:text-left m-0">
						&copy; {new Date().getFullYear()}{" "}
						<strong className="font-semibold text-ink">
							Diandra Anursa Syabandira
						</strong>
						. {copy.rights}
					</p>

					<button
						type="button"
						onClick={handleScrollToTop}
						className="group inline-flex items-center justify-center gap-2 min-h-[44px] sm:min-h-[38px] px-4 py-2 rounded-none border border-line bg-paper hover:bg-ink hover:text-paper hover:border-ink text-ink transition-colors duration-200 cursor-pointer text-[11px] font-mono tracking-[0.12em] uppercase whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-hanko"
						title={copy.backTopTitle}
					>
						<span>{copy.backTop}</span>
						<span
							lang="ja"
							className="text-[10px] text-hanko group-hover:text-paper font-jp transition-colors duration-200"
						>
							/ 頂点
						</span>
						<ArrowUp
							className="w-3.5 h-3.5 transition-transform duration-200 group-hover:-translate-y-0.5"
							aria-hidden="true"
						/>
					</button>
				</div>
			</div>
		</footer>
	);
}
