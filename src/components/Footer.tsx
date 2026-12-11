import { useLenis } from "lenis/react";
import { ArrowUp, ArrowUpRight, FileText, ShieldCheck, X } from "lucide-react";
import { AnimatePresence, motion, useScroll, useSpring } from "motion/react";
import { useEffect, useRef, useState } from "react";
import TechStackIcon from "#/components/TechStackIcon";
import type { Locale } from "#/content/copy.ts";
import { iconCssVars, iconFor } from "#/content/stack.ts";
import useClickOutside from "#/hooks/useClickOutside.tsx";
import { EASE, reveal, stagger } from "#/lib/motion";
import { getLocale } from "#/paraglide/runtime";

type LegalDoc = "privacy" | "terms";

const EMAIL = "diandraanursasyabandira@proton.me";

const SITE_STACK = [
	"React",
	"TypeScript",
	"TanStack",
	"Tailwind CSS",
	"Motion",
	"Lenis",
	"Bun",
	"Vite",
	"Drizzle",
] as const;

interface FooterCopy {
	tagline: string;
	colophon: string;
	archNote: string;
	navTitle: string;
	stackTitle: string;
	backTop: string;
	backTopTitle: string;
	rights: string;
	privacyLabel: string;
	termsLabel: string;
	cvLabel: string;
	resumeLabel: string;
	sourceLabel: string;
	closeLabel: string;
	nav: readonly { label: string; href: string; index: string }[];
	legalDocs: Record<
		LegalDoc,
		{
			title: string;
			kanji: string;
			updated: string;
			sections: readonly { heading: string; body: string }[];
		}
	>;
}

const FOOTER_COPY: Record<Locale, FooterCopy> = {
	id: {
		tagline: "Backend & DevOps · Novarsity Digital Indonesia · Semarang",
		colophon:
			"Dirancang dalam sistem editorial Urakata dengan tipografi bersih, batas hairline, dan konten terbuka di bawah lisensi MIT.",
		archNote: "TanStack Start · Vite 8 · Drizzle · Zero ad trackers",
		navTitle: "Indeks",
		stackTitle: "Dibangun Dengan",
		backTop: "KE ATAS",
		backTopTitle: "Kembali ke bagian atas halaman",
		rights: "All rights reserved.",
		privacyLabel: "Privacy Policy",
		termsLabel: "Terms & License",
		cvLabel: "CV (PDF)",
		resumeLabel: "Resume (PDF)",
		sourceLabel: "Source",
		closeLabel: "Tutup dokumen",
		nav: [
			{ label: "Home", href: "#home", index: "01" },
			{ label: "About Me", href: "#about", index: "02" },
			{ label: "Journey", href: "#experience", index: "03" },
			{ label: "Works", href: "#works", index: "04" },
			{ label: "Stack", href: "#stack", index: "05" },
			{ label: "Gallery", href: "#gallery", index: "06" },
			{ label: "Contact", href: "#contact", index: "07" },
		],
		legalDocs: {
			privacy: {
				title: "Privacy Policy",
				kanji: "プライバシー",
				updated: "Pembaruan terakhir: 2026",
				sections: [
					{
						heading: "1. Data yang Tidak Dikumpulkan",
						body: "Situs portfolio ini tidak memasang pelacak analitik pihak ketiga, piksel iklan, maupun cookie pelacakan perilaku pengguna.",
					},
					{
						heading: "2. Penyimpanan Lokal (LocalStorage)",
						body: "Preferensi tampilan terang/gelap (theme) dan pengaturan bahasa hanya disimpan secara lokal di browser Anda dan tidak dikirim ke server pelacakan mana pun.",
					},
					{
						heading: "3. Layanan Pihak Ketiga",
						body: "Daftar karya mengambil metadata repositori publik dari GitHub API, profil Steam diambil melalui server function, dan pemutar musik memuat streaming resmi melalui YouTube IFrame Player API hanya saat interaksi browser aktif.",
					},
					{
						heading: "4. Kontak Email",
						body: `Korespondensi melalui ${EMAIL} hanya digunakan untuk membalas pertanyaan kerja sama, proyek, atau rekrutmen secara langsung.`,
					},
				],
			},
			terms: {
				title: "Terms & Open Source License",
				kanji: "利用規約",
				updated: "Pembaruan terakhir: 2026",
				sections: [
					{
						heading: "1. Lisensi Kode Sumber",
						body: "Kode sumber situs portfolio ini tersedia secara publik di GitHub (AndraZero121/portfolio) di bawah lisensi MIT untuk dipelajari atau dijadikan referensi dengan atribusi yang sesuai.",
					},
					{
						heading: "2. Aset & Merek Pribadi",
						body: "Identitas visual ANDRA / アンドラ, konten biografi, dokumentasi proyek, serta materi CV tetap menjadi hak milik Diandra Anursa Syabandira dan tidak boleh disalahgunakan untuk peniruan identitas.",
					},
					{
						heading: "3. Ketersediaan Tautan Eksternal",
						body: "Demo langsung dan repositori eksternal disediakan apa adanya untuk keperluan demonstrasi teknis.",
					},
				],
			},
		},
	},
	en: {
		tagline: "Backend & DevOps · Novarsity Digital Indonesia · Semarang",
		colophon:
			"Set in the Urakata editorial system with hairline structure, quiet contrast, and open source under the MIT License.",
		archNote: "TanStack Start · Vite 8 · Drizzle · Zero ad trackers",
		navTitle: "Index",
		stackTitle: "Built With",
		backTop: "TOP",
		backTopTitle: "Scroll back to top of page",
		rights: "All rights reserved.",
		privacyLabel: "Privacy Policy",
		termsLabel: "Terms & License",
		cvLabel: "CV (PDF)",
		resumeLabel: "Resume (PDF)",
		sourceLabel: "Source",
		closeLabel: "Close document",
		nav: [
			{ label: "Home", href: "#home", index: "01" },
			{ label: "About Me", href: "#about", index: "02" },
			{ label: "Journey", href: "#experience", index: "03" },
			{ label: "Works", href: "#works", index: "04" },
			{ label: "Stack", href: "#stack", index: "05" },
			{ label: "Gallery", href: "#gallery", index: "06" },
			{ label: "Contact", href: "#contact", index: "07" },
		],
		legalDocs: {
			privacy: {
				title: "Privacy Policy",
				kanji: "プライバシー",
				updated: "Last updated: 2026",
				sections: [
					{
						heading: "1. Zero Tracking Policy",
						body: "This portfolio runs without third-party analytics trackers, advertising pixels, or behavioral profiling cookies.",
					},
					{
						heading: "2. Local Browser Storage",
						body: "Your light/dark theme choice and active locale preference stay strictly in local browser storage and are never transmitted to any telemetry backend.",
					},
					{
						heading: "3. External Embeds & APIs",
						body: "Featured Works reads public repository metadata via the GitHub API, Steam profile data is fetched server-side, and the music player connects to the official YouTube IFrame API when loaded in browser.",
					},
					{
						heading: "4. Direct Correspondence",
						body: `Messages sent to ${EMAIL} are used solely to reply to engineering inquiries, collaboration proposals, or recruitment discussions.`,
					},
				],
			},
			terms: {
				title: "Terms & Open Source License",
				kanji: "利用規約",
				updated: "Last updated: 2026",
				sections: [
					{
						heading: "1. Source Code License",
						body: "The source code for this portfolio is publicly hosted on GitHub (AndraZero121/portfolio) under the MIT License for learning and reference with proper attribution.",
					},
					{
						heading: "2. Personal Brand & Media",
						body: "The ANDRA / アンドラ mark, personal biography, documentation items, and CV remain the property of Diandra Anursa Syabandira and may not be used for impersonation.",
					},
					{
						heading: "3. External Demos",
						body: "Linked live deployments and external repositories are provided as-is for technical showcase purposes.",
					},
				],
			},
		},
	},
	ja: {
		tagline: "Backend & DevOps · Novarsity Digital Indonesia · スマラン",
		colophon:
			"Urakataエディトリアル体系に基づき設計され、MITライセンスの下でソースコードを公開しています。",
		archNote: "TanStack Start · Vite 8 · Drizzle · 広告トラッカーなし",
		navTitle: "索引",
		stackTitle: "技術構成",
		backTop: "TOP",
		backTopTitle: "ページの先頭へ戻る",
		rights: "All rights reserved.",
		privacyLabel: "プライバシーポリシー",
		termsLabel: "利用規約・ライセンス",
		cvLabel: "履歴書 (PDF)",
		resumeLabel: "職務経歴書 (PDF)",
		sourceLabel: "Source",
		closeLabel: "閉じる",
		nav: [
			{ label: "ホーム", href: "#home", index: "01" },
			{ label: "概要", href: "#about", index: "02" },
			{ label: "経歴", href: "#experience", index: "03" },
			{ label: "実績", href: "#works", index: "04" },
			{ label: "技術", href: "#stack", index: "05" },
			{ label: "資料", href: "#gallery", index: "06" },
			{ label: "連絡", href: "#contact", index: "07" },
		],
		legalDocs: {
			privacy: {
				title: "プライバシーポリシー",
				kanji: "プライバシー",
				updated: "最終更新: 2026年",
				sections: [
					{
						heading: "1. トラッキングを行わない方針",
						body: "本ポートフォリオでは、サードパーティ製のアクセス解析トラッカーや広告Cookieを使用していません。",
					},
					{
						heading: "2. ローカルストレージ",
						body: "テーマ設定(ライト/ダーク)や言語設定はお使いのブラウザ内にのみ保存され、外部サーバーへ送信されることはありません。",
					},
					{
						heading: "3. 外部API・埋め込みサービス",
						body: "実績セクションではGitHub APIから公開リポジトリ情報を取得し、Steamプロフィールはサーバー経由で取得、音楽プレイヤーではYouTube IFrame APIを利用しています。",
					},
					{
						heading: "4. 直接のご連絡",
						body: `${EMAIL}宛にお送りいただいた内容は、お仕事や採用に関する返信のみに使用します。`,
					},
				],
			},
			terms: {
				title: "利用規約・ライセンス",
				kanji: "利用規約",
				updated: "最終更新: 2026年",
				sections: [
					{
						heading: "1. ソースコードライセンス",
						body: "本サイトのソースコードはGitHub (AndraZero121/portfolio)にてMITライセンスのもと公開されています。",
					},
					{
						heading: "2. ブランド・記載情報",
						body: "ANDRA / アンドラの表記、経歴情報、ギャラリー資料および履歴書の権利はDiandra Anursa Syabandiraに帰属します。",
					},
					{
						heading: "3. 外部リンクについて",
						body: "各デモサイトおよび外部リポジトリは技術紹介のために現状有姿でリンクされています。",
					},
				],
			},
		},
	},
};

const QUICK_LINKS = [
	{ label: "GitHub", href: "https://github.com/AndraZero121" },
	{ label: "Novarsity", href: "https://github.com/untrustnova" },
	{ label: "Discord", href: "https://discord.gg/4JXkh8uJJD" },
	{ label: "Steam", href: "https://steamcommunity.com/id/AndraZero121/" },
] as const;

const VIEWPORT_FOOTER = { once: true, amount: 0.08 } as const;

export default function Footer() {
	const lenis = useLenis();
	const locale = getLocale() as Locale;
	const copy = FOOTER_COPY[locale] ?? FOOTER_COPY.en;
	const [activeLegal, setActiveLegal] = useState<LegalDoc | null>(null);
	const modalCardRef = useRef<HTMLDivElement>(null);

	const { scrollYProgress } = useScroll();
	const smoothProgress = useSpring(scrollYProgress, {
		stiffness: 220,
		damping: 36,
		mass: 0.4,
	});

	useClickOutside(modalCardRef, () => {
		if (activeLegal) setActiveLegal(null);
	});

	useEffect(() => {
		if (!activeLegal) return;
		const previous = document.activeElement as HTMLElement | null;
		document.body.classList.add("overflow-hidden");
		const onKeyDown = (event: KeyboardEvent) => {
			if (event.key === "Escape") {
				event.preventDefault();
				setActiveLegal(null);
			}
		};
		window.addEventListener("keydown", onKeyDown);
		return () => {
			window.removeEventListener("keydown", onKeyDown);
			document.body.classList.remove("overflow-hidden");
			previous?.focus();
		};
	}, [activeLegal]);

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

	const legalContent = activeLegal ? copy.legalDocs[activeLegal] : null;

	return (
		<>
			<footer
				id="footer"
				className="ft-root relative w-full border-t border-line bg-paper text-ink transition-colors duration-500"
			>
				<motion.div
					className="ft-progress-line"
					style={{ scaleX: smoothProgress }}
					aria-hidden="true"
				/>

				<div className="wrap pt-12 sm:pt-14 pb-24 md:pb-12">
					{/* Sleek Editorial Masthead + Inline Section Index */}
					<motion.div
						className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-8 border-b border-line"
						variants={reveal}
						initial="hidden"
						whileInView="show"
						viewport={VIEWPORT_FOOTER}
					>
						<div className="flex items-center gap-3.5">
							<img
								src="/logoandranew.png"
								alt="Logo Andra"
								width={38}
								height={38}
								className="w-9 h-9 object-contain shrink-0"
							/>
							<div className="min-w-0">
								<div className="flex items-center gap-2.5">
									<span className="font-sans font-extrabold tracking-tight text-lg sm:text-xl text-ink">
										ANDRA
									</span>
									<span
										lang="ja"
										className="text-xs font-normal font-jp tracking-[0.14em] text-mute"
									>
										/ アンドラ
									</span>
									<motion.span
										className="ft-hanko-badge"
										aria-hidden="true"
										whileHover={{ rotate: 0, scale: 1.05 }}
										transition={{ duration: 0.28, ease: EASE }}
									>
										零
									</motion.span>
								</div>
								<p className="mt-1 text-[11px] font-mono tracking-[0.04em] text-mute">
									{copy.tagline}
								</p>
							</div>
						</div>

						<nav aria-label={copy.navTitle} className="ft-nav-strip">
							{copy.nav.map((item) => (
								<motion.button
									key={item.href}
									type="button"
									onClick={() => handleNavClick(item.href)}
									whileHover={{ y: -1 }}
									transition={{ duration: 0.2, ease: EASE }}
									className="ft-nav-link group"
								>
									<span className="ft-nav-idx">{item.index}</span>
									<span>{item.label}</span>
								</motion.button>
							))}
						</nav>
					</motion.div>

					{/* Clean 3-Zone Architectural Colophon */}
					<motion.div
						className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 py-9 border-b border-line items-start"
						variants={stagger(0.07)}
						initial="hidden"
						whileInView="show"
						viewport={VIEWPORT_FOOTER}
					>
						{/* Colophon & Inline Channels */}
						<motion.div className="lg:col-span-5 space-y-4" variants={reveal}>
							<p className="text-xs sm:text-sm text-mute leading-[1.85] max-w-md">
								{copy.colophon}
							</p>
							<div className="flex flex-wrap items-center gap-x-5 gap-y-2">
								{QUICK_LINKS.map((link) => (
									<motion.a
										key={link.label}
										href={link.href}
										target="_blank"
										rel="noopener noreferrer"
										whileHover={{ y: -1 }}
										transition={{ duration: 0.2, ease: EASE }}
										className="ft-inline-link group"
									>
										<span>{link.label}</span>
										<ArrowUpRight
											size={12}
											className="text-mute group-hover:text-hanko group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
											aria-hidden="true"
										/>
									</motion.a>
								))}
							</div>
						</motion.div>

						{/* Built With Stack */}
						<motion.div className="lg:col-span-5 space-y-3" variants={reveal}>
							<div className="flex flex-wrap items-baseline justify-between gap-2">
								<h3 className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-mute">
									{copy.stackTitle}{" "}
									<span lang="ja" className="text-ink/55 font-normal font-jp">
										/ 構成
									</span>
								</h3>
								<span className="font-mono text-[10px] text-mute">
									{copy.archNote}
								</span>
							</div>
							<div className="flex flex-wrap gap-1.5">
								{SITE_STACK.map((name) => {
									const icon = iconFor(name);
									return (
										<motion.span
											key={name}
											style={iconCssVars(icon)}
											whileHover={{ y: -2 }}
											transition={{ duration: 0.2, ease: EASE }}
											className="ft-stack-chip"
										>
											{icon && <TechStackIcon icon={icon} />}
											<span>{name}</span>
										</motion.span>
									);
								})}
							</div>
						</motion.div>

						{/* Return To Top */}
						<motion.div
							className="lg:col-span-2 flex lg:justify-end"
							variants={reveal}
						>
							<motion.button
								type="button"
								onClick={handleScrollToTop}
								whileHover={{ y: -2 }}
								whileTap={{ scale: 0.97 }}
								transition={{ duration: 0.22, ease: EASE }}
								className="group inline-flex items-center justify-center gap-2 min-h-[42px] px-4 py-2 rounded-none border border-line2 bg-paper hover:bg-hanko hover:text-hanko-fg hover:border-hanko text-ink transition-colors duration-200 cursor-pointer text-[11px] font-mono tracking-[0.14em] uppercase whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-hanko"
								title={copy.backTopTitle}
							>
								<span>{copy.backTop}</span>
								<span
									lang="ja"
									className="text-[10px] text-mute group-hover:text-hanko-fg font-jp transition-colors duration-200"
								>
									/ 頂点
								</span>
								<ArrowUp
									className="w-3.5 h-3.5 transition-transform duration-200 group-hover:-translate-y-0.5"
									aria-hidden="true"
								/>
							</motion.button>
						</motion.div>
					</motion.div>

					{/* Minimal Hairline Baseline */}
					<motion.div
						className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-mute"
						variants={reveal}
						initial="hidden"
						whileInView="show"
						viewport={VIEWPORT_FOOTER}
					>
						<p className="m-0 text-center sm:text-left">
							&copy; {new Date().getFullYear()}{" "}
							<strong className="font-semibold text-ink/90">
								Diandra Anursa Syabandira
							</strong>{" "}
							<span className="font-mono text-[11px] text-mute">
								(AndraZero121)
							</span>
							. {copy.rights}
						</p>

						<div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 font-mono text-[11px]">
							<a
								href="https://github.com/AndraZero121/portfolio"
								target="_blank"
								rel="noopener noreferrer"
								className="inline-flex items-center gap-1 text-mute hover:text-hanko no-underline border-b border-transparent hover:border-hanko transition-colors min-h-[44px] sm:min-h-[24px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-hanko"
							>
								<span>{copy.sourceLabel}</span>
								<ArrowUpRight size={11} aria-hidden="true" />
							</a>
							<span aria-hidden="true">·</span>
							<a
								href="/CV-Diandra-Anursa-Syabandira.pdf"
								target="_blank"
								rel="noopener noreferrer"
								className="inline-flex items-center gap-1 text-mute hover:text-hanko no-underline border-b border-transparent hover:border-hanko transition-colors min-h-[44px] sm:min-h-[24px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-hanko"
							>
								<span>{copy.cvLabel}</span>
								<ArrowUpRight size={11} aria-hidden="true" />
							</a>
							<span aria-hidden="true">·</span>
							<a
								href="/Resume-Diandra-Anursa-Syabandira.pdf"
								target="_blank"
								rel="noopener noreferrer"
								className="inline-flex items-center gap-1 text-mute hover:text-hanko no-underline border-b border-transparent hover:border-hanko transition-colors min-h-[44px] sm:min-h-[24px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-hanko"
							>
								<span>{copy.resumeLabel}</span>
								<ArrowUpRight size={11} aria-hidden="true" />
							</a>
							<span aria-hidden="true">·</span>
							<button
								type="button"
								onClick={() => setActiveLegal("privacy")}
								className="inline-flex items-center gap-1 text-mute hover:text-hanko border-b border-transparent hover:border-hanko cursor-pointer bg-transparent border-x-0 border-t-0 p-0 min-h-[44px] sm:min-h-[24px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-hanko"
							>
								<ShieldCheck size={12} aria-hidden="true" />
								<span>{copy.privacyLabel}</span>
							</button>
							<span aria-hidden="true">·</span>
							<button
								type="button"
								onClick={() => setActiveLegal("terms")}
								className="inline-flex items-center gap-1 text-mute hover:text-hanko border-b border-transparent hover:border-hanko cursor-pointer bg-transparent border-x-0 border-t-0 p-0 min-h-[44px] sm:min-h-[24px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-hanko"
							>
								<FileText size={12} aria-hidden="true" />
								<span>{copy.termsLabel}</span>
							</button>
						</div>
					</motion.div>
				</div>
			</footer>

			<AnimatePresence>
				{legalContent && (
					<motion.div
						key="footer-legal-overlay"
						initial={{ opacity: 0 }}
						animate={{ opacity: 1 }}
						exit={{ opacity: 0 }}
						transition={{ duration: 0.22, ease: EASE }}
						className="fixed inset-0 z-[90] flex items-center justify-center p-4 sm:p-6 bg-black/55 backdrop-blur-xs"
						data-lenis-prevent
					>
						<motion.div
							ref={modalCardRef}
							role="dialog"
							aria-modal="true"
							aria-labelledby="footer-legal-title"
							initial={{ opacity: 0, y: 14, scale: 0.985 }}
							animate={{ opacity: 1, y: 0, scale: 1 }}
							exit={{ opacity: 0, y: 10, scale: 0.985 }}
							transition={{ duration: 0.3, ease: EASE }}
							className="relative w-full max-w-lg max-h-[85vh] overflow-y-auto border border-line2 bg-paper text-ink p-6 sm:p-8"
						>
							<button
								type="button"
								aria-label={copy.closeLabel}
								onClick={() => setActiveLegal(null)}
								className="absolute top-4 right-4 inline-flex items-center justify-center w-10 h-10 border border-line bg-paper text-ink hover:border-hanko hover:bg-hanko hover:text-hanko-fg transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-hanko"
							>
								<X size={16} aria-hidden="true" />
							</button>

							<div className="pr-10 pb-4 border-b border-line">
								<p className="font-mono text-[10px] uppercase tracking-[0.18em] text-mute mb-1">
									<span lang="ja">{legalContent.kanji}</span> ·{" "}
									{legalContent.updated}
								</p>
								<h3
									id="footer-legal-title"
									className="font-sans font-bold text-xl tracking-tight text-ink"
								>
									{legalContent.title}
								</h3>
							</div>

							<div className="mt-5 space-y-4">
								{legalContent.sections.map((section) => (
									<div key={section.heading} className="space-y-1">
										<h4 className="font-mono text-xs font-semibold uppercase tracking-[0.08em] text-ink">
											{section.heading}
										</h4>
										<p className="text-xs sm:text-sm text-mute leading-[1.7]">
											{section.body}
										</p>
									</div>
								))}
							</div>
						</motion.div>
					</motion.div>
				)}
			</AnimatePresence>
		</>
	);
}
