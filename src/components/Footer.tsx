import { useLenis } from "lenis/react";
import { ArrowUp, ExternalLink, MapPin } from "lucide-react";
import { useEffect, useRef } from "react";
import {
	siBun,
	siReact,
	siTailwindcss,
	siTanstack,
	siTypescript,
	siVite,
} from "simple-icons";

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
];

const NAV_LINKS = [
	{ label: "Home", href: "#home", index: "01" },
	{ label: "About Me", href: "#about", index: "02" },
	{ label: "Works", href: "#works", index: "03" },
	{ label: "Tech Stack", href: "#skills", index: "04" },
	{ label: "Experience", href: "#experience", index: "05" },
];

export default function Footer() {
	const lenis = useLenis();
	const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

	useEffect(() => {
		return () => {
			if (timerRef.current !== null) {
				clearTimeout(timerRef.current);
				timerRef.current = null;
			}
		};
	}, []);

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
			className="relative w-full border-t border-hairline bg-paper text-ink transition-colors duration-500 overflow-hidden"
		>
			<div className="relative z-10 max-w-6xl w-full mx-auto px-6 sm:px-10 lg:px-12 pt-14 sm:pt-16 pb-10">
				{/* 1. Main Footer Grid */}
				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12 sm:pb-16 border-b border-hairline">
					{/* Identity */}
					<div className="lg:col-span-5 flex flex-col justify-between space-y-5">
						<div>
							<div className="flex items-center gap-3">
								<img
									src="/logoandranew.png"
									alt="Logo Andra"
									width={36}
									height={36}
									className="w-8 h-8 sm:w-9 sm:h-9 object-contain"
								/>
								<div className="flex items-baseline gap-2">
									<span className="font-display font-bold tracking-tight text-lg sm:text-xl text-ink">
										ANDRA
									</span>
									<span
										lang="ja"
										className="text-xs sm:text-sm font-normal font-sans tracking-wide text-hanko"
									>
										/ アンドラ
									</span>
								</div>
							</div>

							<p className="mt-3 text-xs sm:text-sm text-mute leading-[1.8] max-w-sm">
								<strong className="font-medium text-ink">
									Diandra Anursa Syabandira
								</strong>{" "}
								(AndraZero121), Backend Developer dan DevOps di Novarsity
								Digital Indonesia. Menulis API, CLI, dan layanan web dari
								Semarang.
							</p>
						</div>

						<div className="pt-1 flex items-center gap-2.5 text-xs font-jetbrains text-mute">
							<span className="inline-flex items-center justify-center w-6 h-6 rounded-sm border border-hairline bg-paper shrink-0">
								<MapPin className="w-3.5 h-3.5 text-accent-blue" />
							</span>
							<span>Semarang, Jawa Tengah, Indonesia</span>
						</div>
					</div>

					{/* Navigation */}
					<div className="lg:col-span-2 space-y-3">
						<h3 className="font-jetbrains text-[11px] font-semibold uppercase tracking-[0.18em] text-ink">
							Navigasi{" "}
							<span lang="ja" className="text-hanko font-normal font-sans">
								/ 案内
							</span>
						</h3>
						<ul className="space-y-2 text-xs sm:text-sm">
							{NAV_LINKS.map((item) => (
								<li key={item.href}>
									<button
										type="button"
										onClick={() => handleNavClick(item.href)}
										className="text-mute hover:text-accent-blue transition-colors duration-150 inline-flex items-center gap-1.5 cursor-pointer bg-transparent border-0 p-0 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-blue"
									>
										<span>{item.label}</span>
										<span className="text-[10px] text-mute font-jetbrains">
											/ {item.index}
										</span>
									</button>
								</li>
							))}
						</ul>
					</div>

					{/* Connections */}
					<div className="lg:col-span-3 space-y-3">
						<h3 className="font-jetbrains text-[11px] font-semibold uppercase tracking-[0.18em] text-ink">
							Koneksi{" "}
							<span lang="ja" className="text-hanko font-normal font-sans">
								/ リンク
							</span>
						</h3>
						<ul className="space-y-2.5 text-xs sm:text-sm">
							<li>
								<a
									href="https://github.com/AndraZero121"
									target="_blank"
									rel="noopener noreferrer"
									className="group/link text-mute hover:text-accent-blue transition-colors duration-150 inline-flex items-center gap-2 no-underline whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-blue"
								>
									<GithubIcon className="w-3.5 h-3.5 shrink-0" />
									<span>GitHub (@AndraZero121)</span>
									<ExternalLink className="w-2.5 h-2.5 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
								</a>
							</li>
							<li>
								<a
									href="https://github.com/untrustnova"
									target="_blank"
									rel="noopener noreferrer"
									className="group/link text-mute hover:text-accent-blue transition-colors duration-150 inline-flex items-center gap-2 no-underline whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-blue"
								>
									<img
										src="https://avatars.githubusercontent.com/u/98293031?s=200&v=4"
										alt="Novarsity Digital Indonesia"
										width={14}
										height={14}
										loading="lazy"
										className="w-3.5 h-3.5 rounded-full object-cover shrink-0"
									/>
									<span>Novarsity Digital ID</span>
									<ExternalLink className="w-2.5 h-2.5 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
								</a>
							</li>
						</ul>
					</div>

					{/* Colophon */}
					<div className="lg:col-span-2 space-y-3">
						<h3 className="font-jetbrains text-[11px] font-semibold uppercase tracking-[0.18em] text-ink">
							Sistem{" "}
							<span lang="ja" className="text-hanko font-normal font-sans">
								/ 構成
							</span>
						</h3>
						<div className="flex flex-wrap gap-1.5">
							{TECH_STACK.map((tech) => (
								<span
									key={tech.name}
									className="inline-flex items-center gap-1.5 font-jetbrains text-[11px] font-medium px-2.5 py-1 rounded-sm bg-paper text-ink border border-hairline"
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

				{/* 2. Sub-Footer */}
				<div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-mute">
					<div className="flex items-center gap-2 text-center sm:text-left">
						<span>
							&copy; {new Date().getFullYear()}{" "}
							<strong className="font-medium text-ink">
								Diandra Anursa Syabandira
							</strong>
							. All rights reserved.
						</span>
					</div>

					<button
						type="button"
						onClick={handleScrollToTop}
						className="group inline-flex items-center gap-2 px-3.5 py-1.5 rounded-sm border border-hairline bg-paper hover:border-accent-blue text-mute hover:text-accent-blue transition-colors duration-200 cursor-pointer text-xs font-jetbrains whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-blue"
						title="Kembali ke bagian atas halaman"
					>
						<span>KEMBALI KE ATAS</span>
						<span lang="ja" className="text-[10px] text-hanko font-sans">
							/ 頂点
						</span>
						<ArrowUp className="w-3.5 h-3.5 transition-transform duration-200 group-hover:-translate-y-0.5" />
					</button>
				</div>
			</div>
		</footer>
	);
}
