import { useLenis } from "lenis/react";
import {
	ArrowUp,
	ArrowUpRight,
	Building2,
	Check,
	Clock,
	Code2,
	Copy,
	FileText,
	GitBranch,
	Mail,
	MapPin,
	ShieldCheck,
	X,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import {
	siBun,
	siDiscord,
	siGithub,
	siReact,
	siTailwindcss,
	siTanstack,
	siTypescript,
	siVite,
} from "simple-icons";
import type { Locale } from "#/content/copy.ts";
import useClickOutside from "#/hooks/useClickOutside.tsx";
import { getLocale } from "#/paraglide/runtime";

type LegalDoc = "privacy" | "terms";

const EMAIL_LOCAL = "diandraanursasyabandira";
const EMAIL_DOMAIN = "@proton.me";
const EMAIL = `${EMAIL_LOCAL}${EMAIL_DOMAIN}`;

const BrandVector = ({
	path,
	className,
}: {
	path: string;
	className?: string;
}) => (
	<svg
		aria-hidden="true"
		className={className || "w-3.5 h-3.5 fill-current"}
		viewBox="0 0 24 24"
	>
		<path fill="currentColor" d={path} />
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
		baseLabel: string;
		timeLabel: string;
		coreLabel: string;
		licenseLabel: string;
		directTitle: string;
		copyEmail: string;
		copiedEmail: string;
		sourceRepoLabel: string;
		navTitle: string;
		connTitle: string;
		sysTitle: string;
		legalTitle: string;
		colophon: string;
		backTop: string;
		backTopTitle: string;
		rights: string;
		privacyLabel: string;
		termsLabel: string;
		cvLabel: string;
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
> = {
	id: {
		role: "(AndraZero121), Backend Developer dan DevOps Engineer di Novarsity Digital Indonesia. Merancang API, CLI, dan layanan web dari Semarang.",
		baseLabel: "Basis",
		timeLabel: "Zona Waktu",
		coreLabel: "Fokus Utama",
		licenseLabel: "Lisensi",
		directTitle: "Kontak Langsung",
		copyEmail: "Salin email",
		copiedEmail: "Tersalin",
		sourceRepoLabel: "Lihat source di GitHub",
		navTitle: "Navigasi",
		connTitle: "Koneksi & Dokumen",
		sysTitle: "Sistem",
		legalTitle: "Legal",
		colophon:
			"Dibangun dengan desain editorial Urakata dan dirilis terbuka di bawah lisensi MIT.",
		backTop: "KEMBALI KE ATAS",
		backTopTitle: "Kembali ke bagian atas halaman",
		rights: "All rights reserved.",
		privacyLabel: "Privacy Policy",
		termsLabel: "Terms & License",
		cvLabel: "Curriculum Vitae (PDF)",
		closeLabel: "Tutup dokumen",
		nav: [
			{ label: "Home", href: "#home", index: "01" },
			{ label: "About Me", href: "#about", index: "02" },
			{ label: "Journey", href: "#experience", index: "03" },
			{ label: "Featured Works", href: "#works", index: "04" },
			{ label: "Tech Stack", href: "#stack", index: "05" },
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
						body: "Daftar karya mengambil metadata repositori publik dari GitHub API, dan pemutar musik memuat streaming resmi melalui YouTube IFrame Player API hanya saat interaksi browser aktif. Tautan eksternal tunduk pada kebijakan privasi masing-masing layanan.",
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
		role: "(AndraZero121), Backend Developer and DevOps Engineer at Novarsity Digital Indonesia. Crafting APIs, CLIs, and resilient web services from Semarang.",
		baseLabel: "Base",
		timeLabel: "Timezone",
		coreLabel: "Core Stack",
		licenseLabel: "License",
		directTitle: "Direct Contact",
		copyEmail: "Copy email",
		copiedEmail: "Copied",
		sourceRepoLabel: "View source on GitHub",
		navTitle: "Navigation",
		connTitle: "Connections & Docs",
		sysTitle: "System Stack",
		legalTitle: "Legal",
		colophon:
			"Built with the Urakata editorial aesthetic and open-sourced under the MIT License.",
		backTop: "BACK TO TOP",
		backTopTitle: "Scroll back to top of page",
		rights: "All rights reserved.",
		privacyLabel: "Privacy Policy",
		termsLabel: "Terms & License",
		cvLabel: "Curriculum Vitae (PDF)",
		closeLabel: "Close document",
		nav: [
			{ label: "Home", href: "#home", index: "01" },
			{ label: "About Me", href: "#about", index: "02" },
			{ label: "Journey", href: "#experience", index: "03" },
			{ label: "Featured Works", href: "#works", index: "04" },
			{ label: "Tech Stack", href: "#stack", index: "05" },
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
						body: "Featured Works reads public repository metadata via the GitHub API, and the music player connects to the official YouTube IFrame API when loaded in browser. External links are governed by their respective platform privacy policies.",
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
		role: "(AndraZero121)、Novarsity Digital Indonesiaのバックエンド開発者・DevOpsエンジニア。スマランを拠点にAPI、CLI、堅牢なWeb基盤を開発しています。",
		baseLabel: "拠点",
		timeLabel: "タイムゾーン",
		coreLabel: "主な技術",
		licenseLabel: "ライセンス",
		directTitle: "直接連絡",
		copyEmail: "メールをコピー",
		copiedEmail: "コピー完了",
		sourceRepoLabel: "GitHubでソースを見る",
		navTitle: "ナビゲーション",
		connTitle: "リンク・資料",
		sysTitle: "システム構成",
		legalTitle: "規約",
		colophon:
			"Urakataエディトリアルデザインで構築され、MITライセンスの下で公開されています。",
		backTop: "トップへ戻る",
		backTopTitle: "ページの先頭へ戻る",
		rights: "All rights reserved.",
		privacyLabel: "プライバシーポリシー",
		termsLabel: "利用規約・ライセンス",
		cvLabel: "履歴書 / CV (PDF)",
		closeLabel: "閉じる",
		nav: [
			{ label: "ホーム", href: "#home", index: "01" },
			{ label: "概要", href: "#about", index: "02" },
			{ label: "経歴", href: "#experience", index: "03" },
			{ label: "実績", href: "#works", index: "04" },
			{ label: "技術スタック", href: "#stack", index: "05" },
			{ label: "ギャラリー", href: "#gallery", index: "06" },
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
						body: "実績セクションではGitHub APIから公開リポジトリ情報を取得し、音楽プレイヤーではYouTube IFrame APIを利用しています。",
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

function formatWibClock() {
	return new Intl.DateTimeFormat("en-GB", {
		timeZone: "Asia/Jakarta",
		hour: "2-digit",
		minute: "2-digit",
		hour12: false,
	}).format(new Date());
}

export default function Footer() {
	const lenis = useLenis();
	const locale = getLocale() as Locale;
	const copy = FOOTER_COPY[locale] ?? FOOTER_COPY.en;
	const [activeLegal, setActiveLegal] = useState<LegalDoc | null>(null);
	const [copied, setCopied] = useState(false);
	const [wibClock, setWibClock] = useState<string | null>(null);
	const modalCardRef = useRef<HTMLDivElement>(null);
	const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

	useClickOutside(modalCardRef, () => {
		if (activeLegal) setActiveLegal(null);
	});

	useEffect(() => {
		setWibClock(formatWibClock());
		const ticker = setInterval(() => {
			setWibClock(formatWibClock());
		}, 30_000);
		return () => {
			clearInterval(ticker);
			if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
		};
	}, []);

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

	const handleCopyEmail = async () => {
		try {
			await navigator.clipboard.writeText(EMAIL);
			setCopied(true);
		} catch {
			setCopied(false);
		}
		if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
		copyTimerRef.current = setTimeout(() => setCopied(false), 1800);
	};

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
				className="relative w-full border-t border-line bg-paper text-ink transition-colors duration-500"
			>
				<div className="wrap pt-14 sm:pt-16 pb-24 md:pb-14">
					{/* Top Architectural Strip */}
					<div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-8 border-b border-line">
						<div className="flex items-center gap-3.5">
							<img
								src="/logoandranew.png"
								alt="Logo Andra"
								width={40}
								height={40}
								className="w-9 h-9 sm:w-10 sm:h-10 object-contain shrink-0"
							/>
							<div>
								<div className="flex items-baseline gap-2.5">
									<span className="font-sans font-extrabold tracking-tight text-xl sm:text-2xl text-ink">
										ANDRA
									</span>
									<span
										lang="ja"
										className="text-xs sm:text-sm font-normal font-jp tracking-wide text-ink/70"
									>
										/ アンドラ
									</span>
								</div>
								<p className="mt-1 text-xs font-mono tracking-[0.06em] text-mute">
									AndraZero121 · Novarsity Digital Indonesia
								</p>
							</div>
						</div>

						<div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-2.5">
							<div className="border border-line bg-ghost px-3 py-2">
								<div className="font-mono text-[10px] uppercase tracking-[0.14em] text-mute flex items-center gap-1.5">
									<MapPin
										size={11}
										className="text-ink/70"
										aria-hidden="true"
									/>
									<span>{copy.baseLabel}</span>
								</div>
								<div className="mt-1 font-mono text-xs font-semibold text-ink/90">
									Semarang, ID
								</div>
							</div>

							<div className="border border-line bg-ghost px-3 py-2">
								<div className="font-mono text-[10px] uppercase tracking-[0.14em] text-mute flex items-center gap-1.5">
									<Clock size={11} className="text-ink/70" aria-hidden="true" />
									<span>{copy.timeLabel}</span>
								</div>
								<div className="mt-1 font-mono text-xs font-semibold text-ink/90">
									{wibClock ? `${wibClock} WIB` : "UTC+7 (WIB)"}
								</div>
							</div>

							<div className="border border-line bg-ghost px-3 py-2">
								<div className="font-mono text-[10px] uppercase tracking-[0.14em] text-mute flex items-center gap-1.5">
									<Code2 size={11} className="text-ink/70" aria-hidden="true" />
									<span>{copy.coreLabel}</span>
								</div>
								<div className="mt-1 font-mono text-xs font-semibold text-ink/90">
									Go · TS · Rust · Laravel
								</div>
							</div>

							<div className="border border-line bg-ghost px-3 py-2">
								<div className="font-mono text-[10px] uppercase tracking-[0.14em] text-mute flex items-center gap-1.5">
									<GitBranch
										size={11}
										className="text-ink/70"
										aria-hidden="true"
									/>
									<span>{copy.licenseLabel}</span>
								</div>
								<div className="mt-1 font-mono text-xs font-semibold text-ink/90">
									MIT Open Source
								</div>
							</div>
						</div>
					</div>

					{/* Main 4-Column Editorial Grid */}
					<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-8 py-10 border-b border-line">
						{/* Column 1: Identity & Direct Info */}
						<div className="lg:col-span-4 flex flex-col justify-between gap-6">
							<p className="text-xs sm:text-sm text-mute leading-[1.8] max-w-sm">
								<strong className="font-semibold text-ink">
									Diandra Anursa Syabandira
								</strong>{" "}
								{copy.role}
							</p>

							<div className="space-y-2">
								<span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-mute">
									{copy.directTitle}
								</span>
								<div className="flex flex-col sm:flex-row items-stretch border border-line bg-ghost">
									<a
										href={`mailto:${EMAIL}`}
										className="flex-1 min-w-0 flex items-center gap-2.5 px-3.5 py-2.5 text-xs font-mono text-ink/85 hover:text-ink transition-colors duration-150 no-underline min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink"
									>
										<Mail
											size={14}
											className="text-ink/70 shrink-0"
											aria-hidden="true"
										/>
										<span className="leading-snug">
											{EMAIL_LOCAL}
											<wbr />
											{EMAIL_DOMAIN}
										</span>
									</a>
									<button
										type="button"
										onClick={handleCopyEmail}
										aria-label={copied ? copy.copiedEmail : copy.copyEmail}
										className={`shrink-0 inline-flex items-center justify-center gap-1.5 px-3.5 min-h-[44px] border-t sm:border-t-0 sm:border-l border-line text-[11px] font-mono uppercase tracking-[0.08em] cursor-pointer transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink ${
											copied
												? "bg-ink text-paper"
												: "bg-paper text-ink/85 hover:bg-ink hover:text-paper"
										}`}
									>
										{copied ? (
											<Check size={13} aria-hidden="true" />
										) : (
											<Copy size={13} aria-hidden="true" />
										)}
										<span>{copied ? copy.copiedEmail : copy.copyEmail}</span>
									</button>
								</div>
							</div>
						</div>

						{/* Column 2: Navigation */}
						<div className="lg:col-span-2 space-y-3">
							<h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-ink">
								{copy.navTitle}{" "}
								<span lang="ja" className="text-ink/65 font-normal font-jp">
									/ 案内
								</span>
							</h3>
							<ul className="space-y-0.5 text-xs sm:text-sm">
								{copy.nav.map((item) => (
									<li key={item.href}>
										<button
											type="button"
											onClick={() => handleNavClick(item.href)}
											className="group/nav text-mute hover:text-ink transition-colors duration-150 inline-flex items-center gap-2 cursor-pointer bg-transparent border-0 p-0 min-h-[44px] sm:min-h-[28px] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink"
										>
											<span className="text-[10px] text-ink/60 group-hover/nav:text-ink font-mono transition-colors">
												{item.index}
											</span>
											<span>{item.label}</span>
										</button>
									</li>
								))}
							</ul>
						</div>

						{/* Column 3: Connections & Legal */}
						<div className="lg:col-span-3 space-y-6">
							<div className="space-y-3">
								<h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-ink">
									{copy.connTitle}{" "}
									<span lang="ja" className="text-ink/65 font-normal font-jp">
										/ リンク
									</span>
								</h3>
								<ul className="space-y-0.5 text-xs sm:text-sm">
									<li>
										<a
											href="https://github.com/AndraZero121"
											target="_blank"
											rel="noopener noreferrer"
											className="group/link text-mute hover:text-ink transition-colors duration-150 inline-flex items-center gap-2 no-underline min-h-[44px] sm:min-h-[30px] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink"
										>
											<BrandVector
												path={siGithub.path}
												className="w-3.5 h-3.5 shrink-0 text-ink/75"
											/>
											<span>GitHub (@AndraZero121)</span>
											<ArrowUpRight
												className="w-3 h-3 text-ink/60 group-hover/link:text-ink group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-all"
												aria-hidden="true"
											/>
										</a>
									</li>
									<li>
										<a
											href="https://github.com/untrustnova"
											target="_blank"
											rel="noopener noreferrer"
											className="group/link text-mute hover:text-ink transition-colors duration-150 inline-flex items-center gap-2 no-underline min-h-[44px] sm:min-h-[30px] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink"
										>
											<Building2
												className="w-3.5 h-3.5 shrink-0 text-ink/75"
												aria-hidden="true"
											/>
											<span>Novarsity Digital ID</span>
											<ArrowUpRight
												className="w-3 h-3 text-ink/60 group-hover/link:text-ink group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-all"
												aria-hidden="true"
											/>
										</a>
									</li>
									<li>
										<a
											href="https://discord.gg/4JXkh8uJJD"
											target="_blank"
											rel="noopener noreferrer"
											className="group/link text-mute hover:text-ink transition-colors duration-150 inline-flex items-center gap-2 no-underline min-h-[44px] sm:min-h-[30px] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink"
										>
											<BrandVector
												path={siDiscord.path}
												className="w-3.5 h-3.5 shrink-0 text-ink/75"
											/>
											<span>Discord (@andrazero121)</span>
											<ArrowUpRight
												className="w-3 h-3 text-ink/60 group-hover/link:text-ink group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-all"
												aria-hidden="true"
											/>
										</a>
									</li>
									<li>
										<a
											href="https://andrazero121.my.id/cv.pdf"
											target="_blank"
											rel="noopener noreferrer"
											className="group/link text-mute hover:text-ink transition-colors duration-150 inline-flex items-center gap-2 no-underline min-h-[44px] sm:min-h-[30px] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink"
										>
											<FileText
												className="w-3.5 h-3.5 shrink-0 text-ink/75"
												aria-hidden="true"
											/>
											<span>{copy.cvLabel}</span>
											<ArrowUpRight
												className="w-3 h-3 text-ink/60 group-hover/link:text-ink group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-all"
												aria-hidden="true"
											/>
										</a>
									</li>
								</ul>
							</div>

							<div className="space-y-2.5">
								<h4 className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-mute">
									{copy.legalTitle}
								</h4>
								<div className="flex flex-wrap gap-x-4 gap-y-1 text-xs">
									<button
										type="button"
										onClick={() => setActiveLegal("privacy")}
										className="text-mute hover:text-ink transition-colors duration-150 inline-flex items-center gap-1.5 cursor-pointer bg-transparent border-0 p-0 min-h-[44px] sm:min-h-[28px] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink"
									>
										<ShieldCheck
											className="w-3.5 h-3.5 text-ink/70"
											aria-hidden="true"
										/>
										<span>{copy.privacyLabel}</span>
									</button>
									<button
										type="button"
										onClick={() => setActiveLegal("terms")}
										className="text-mute hover:text-ink transition-colors duration-150 inline-flex items-center gap-1.5 cursor-pointer bg-transparent border-0 p-0 min-h-[44px] sm:min-h-[28px] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink"
									>
										<FileText
											className="w-3.5 h-3.5 text-ink/70"
											aria-hidden="true"
										/>
										<span>{copy.termsLabel}</span>
									</button>
								</div>
							</div>
						</div>

						{/* Column 4: System / Colophon */}
						<div className="lg:col-span-3 space-y-3">
							<h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-ink">
								{copy.sysTitle}{" "}
								<span lang="ja" className="text-ink/65 font-normal font-jp">
									/ 構成
								</span>
							</h3>
							<div className="flex flex-wrap gap-1.5">
								{TECH_STACK.map((tech) => (
									<span
										key={tech.name}
										className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium px-2.5 py-1 rounded-none bg-ghost text-ink/85 border border-line"
									>
										<svg
											aria-hidden="true"
											viewBox="0 0 24 24"
											className="w-3 h-3 fill-current shrink-0 text-ink/70"
										>
											<path d={tech.icon.path} />
										</svg>
										<span>{tech.name}</span>
									</span>
								))}
							</div>
							<p className="pt-1 text-xs text-mute leading-[1.7]">
								{copy.colophon}
							</p>
							<a
								href="https://github.com/AndraZero121/portfolio"
								target="_blank"
								rel="noopener noreferrer"
								className="group/repo inline-flex items-center gap-2 font-mono text-[11px] text-ink/80 hover:text-ink border border-line hover:border-ink bg-ghost px-3 py-2 transition-colors no-underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink"
							>
								<BrandVector path={siGithub.path} className="w-3.5 h-3.5" />
								<span>{copy.sourceRepoLabel}</span>
								<ArrowUpRight
									size={12}
									className="text-ink/60 group-hover/repo:text-ink transition-colors"
									aria-hidden="true"
								/>
							</a>
						</div>
					</div>

					{/* Sub-Footer */}
					<div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-mute">
						<div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-4 gap-y-2 text-center sm:text-left">
							<p className="m-0">
								&copy; {new Date().getFullYear()}{" "}
								<strong className="font-semibold text-ink/90">
									Diandra Anursa Syabandira
								</strong>
								. {copy.rights}
							</p>
							<div className="flex items-center gap-3 font-mono text-[11px]">
								<button
									type="button"
									onClick={() => setActiveLegal("privacy")}
									className="text-mute hover:text-ink underline underline-offset-4 cursor-pointer bg-transparent border-0 p-0 min-h-[44px] sm:min-h-[24px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink"
								>
									{copy.privacyLabel}
								</button>
								<span aria-hidden="true">·</span>
								<button
									type="button"
									onClick={() => setActiveLegal("terms")}
									className="text-mute hover:text-ink underline underline-offset-4 cursor-pointer bg-transparent border-0 p-0 min-h-[44px] sm:min-h-[24px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink"
								>
									{copy.termsLabel}
								</button>
							</div>
						</div>

						<button
							type="button"
							onClick={handleScrollToTop}
							className="group inline-flex items-center justify-center gap-2 min-h-[44px] sm:min-h-[38px] px-4 py-2 rounded-none border border-line2 bg-paper hover:bg-ink hover:text-paper hover:border-ink text-ink transition-colors duration-200 cursor-pointer text-[11px] font-mono tracking-[0.12em] uppercase whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink"
							title={copy.backTopTitle}
						>
							<span>{copy.backTop}</span>
							<span
								lang="ja"
								className="text-[10px] text-ink/65 group-hover:text-paper font-jp transition-colors duration-200"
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

			{legalContent && (
				<div
					className="fixed inset-0 z-[90] flex items-center justify-center p-4 sm:p-6 bg-black/55 backdrop-blur-xs"
					data-lenis-prevent
				>
					<div
						ref={modalCardRef}
						role="dialog"
						aria-modal="true"
						aria-labelledby="footer-legal-title"
						className="relative w-full max-w-lg max-h-[85vh] overflow-y-auto border border-line2 bg-paper text-ink p-6 sm:p-8"
					>
						<button
							type="button"
							aria-label={copy.closeLabel}
							onClick={() => setActiveLegal(null)}
							className="absolute top-4 right-4 inline-flex items-center justify-center w-10 h-10 border border-line bg-paper text-ink hover:border-ink hover:bg-ink hover:text-paper transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink"
						>
							<X size={16} aria-hidden="true" />
						</button>

						<div className="pr-10 pb-4 border-b border-line">
							<p className="font-mono text-[10px] uppercase tracking-[0.18em] text-mute mb-1">
								{legalContent.kanji} · {legalContent.updated}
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
					</div>
				</div>
			)}
		</>
	);
}
