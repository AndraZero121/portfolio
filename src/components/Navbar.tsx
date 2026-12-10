import { useLenis } from "lenis/react";
import { ArrowUpRight, Moon, Sun } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { TextShimmer } from "#/components/ui/text-shimmer";
import type { Locale } from "#/content/copy.ts";
import { switchAppLocale } from "#/lib/locale";
import { getLocale } from "#/paraglide/runtime";

interface NavCopy {
	brandHome: string;
	openNav: string;
	closeNav: string;
	menuDialog: string;
	toLight: string;
	toDark: string;
	lightTitle: string;
	darkTitle: string;
	switchLang: (name: string) => string;
	items: ReadonlyArray<{
		number: string;
		label: string;
		jp: string;
		watermark: string;
		href: string;
	}>;
}

const NAV_COPY: Record<Locale, NavCopy> = {
	id: {
		brandHome: "ANDRA - Kembali ke beranda",
		openNav: "Buka navigasi",
		closeNav: "Tutup navigasi",
		menuDialog: "Navigasi Menu",
		toLight: "Ganti ke mode terang",
		toDark: "Ganti ke mode gelap",
		lightTitle: "Mode Terang",
		darkTitle: "Mode Gelap",
		switchLang: (name) => `Ganti bahasa ke ${name}`,
		items: [
			{
				number: "一",
				label: "BERANDA",
				jp: "ホーム",
				watermark: "始",
				href: "#home",
			},
			{
				number: "二",
				label: "TENTANG",
				jp: "概要",
				watermark: "意",
				href: "#about",
			},
			{
				number: "三",
				label: "PERJALANAN",
				jp: "経歴",
				watermark: "歴",
				href: "#experience",
			},
			{
				number: "四",
				label: "KARYA",
				jp: "実績",
				watermark: "作",
				href: "#works",
			},
			{
				number: "五",
				label: "TECH STACK",
				jp: "技術",
				watermark: "技",
				href: "#stack",
			},
			{
				number: "六",
				label: "SERTIFIKAT",
				jp: "証明書・表彰",
				watermark: "記",
				href: "#gallery",
			},
			{
				number: "七",
				label: "KONTAK",
				jp: "連絡",
				watermark: "通",
				href: "#contact",
			},
		],
	},
	en: {
		brandHome: "ANDRA - Back to home",
		openNav: "Open navigation",
		closeNav: "Close navigation",
		menuDialog: "Navigation Menu",
		toLight: "Switch to light mode",
		toDark: "Switch to dark mode",
		lightTitle: "Light Mode",
		darkTitle: "Dark Mode",
		switchLang: (name) => `Switch language to ${name}`,
		items: [
			{
				number: "一",
				label: "HOME",
				jp: "ホーム",
				watermark: "始",
				href: "#home",
			},
			{
				number: "二",
				label: "ABOUT",
				jp: "概要",
				watermark: "意",
				href: "#about",
			},
			{
				number: "三",
				label: "JOURNEY",
				jp: "経歴",
				watermark: "歴",
				href: "#experience",
			},
			{
				number: "四",
				label: "WORKS",
				jp: "実績",
				watermark: "作",
				href: "#works",
			},
			{
				number: "五",
				label: "TECH STACK",
				jp: "技術",
				watermark: "技",
				href: "#stack",
			},
			{
				number: "六",
				label: "AWARDS",
				jp: "証明書・表彰",
				watermark: "記",
				href: "#gallery",
			},
			{
				number: "七",
				label: "CONTACT",
				jp: "連絡",
				watermark: "通",
				href: "#contact",
			},
		],
	},
	ja: {
		brandHome: "ANDRA - ホームへ戻る",
		openNav: "ナビゲーションを開く",
		closeNav: "ナビゲーションを閉じる",
		menuDialog: "ナビゲーションメニュー",
		toLight: "ライトモードに切り替え",
		toDark: "ダークモードに切り替え",
		lightTitle: "ライトモード",
		darkTitle: "ダークモード",
		switchLang: (name) => `言語を${name}に切り替え`,
		items: [
			{
				number: "一",
				label: "HOME",
				jp: "ホーム",
				watermark: "始",
				href: "#home",
			},
			{
				number: "二",
				label: "ABOUT",
				jp: "概要",
				watermark: "意",
				href: "#about",
			},
			{
				number: "三",
				label: "JOURNEY",
				jp: "経歴",
				watermark: "歴",
				href: "#experience",
			},
			{
				number: "四",
				label: "WORKS",
				jp: "実績",
				watermark: "作",
				href: "#works",
			},
			{
				number: "五",
				label: "TECH STACK",
				jp: "技術",
				watermark: "技",
				href: "#stack",
			},
			{
				number: "六",
				label: "AWARDS",
				jp: "証明書・表彰",
				watermark: "記",
				href: "#gallery",
			},
			{
				number: "七",
				label: "CONTACT",
				jp: "連絡",
				watermark: "通",
				href: "#contact",
			},
		],
	},
};

// Flag SVGs
const FlagUK = ({ className }: { className?: string }) => (
	<svg
		aria-hidden="true"
		className={className || "w-5 h-3.5"}
		viewBox="0 0 60 30"
	>
		<clipPath id="flag-uk-clip">
			<path d="M0,0 v30 h60 v-30 z" />
		</clipPath>
		<clipPath id="flag-uk-subclip">
			<path d="M30,15 h30 v15 z v15 h-30 z h-30 v-15 z v-15 h30 z" />
		</clipPath>
		<g clipPath="url(#flag-uk-clip)">
			<path d="M0,0 v30 h60 v-30 z" fill="#012169" />
			<path d="M0,0 L60,30 M60,0 L0,30" stroke="#fff" strokeWidth="6" />
			<path
				d="M0,0 L60,30 M60,0 L0,30"
				clipPath="url(#flag-uk-subclip)"
				stroke="#C8102E"
				strokeWidth="4"
			/>
			<path d="M30,0 v30 M0,15 h60" stroke="#fff" strokeWidth="10" />
			<path d="M30,0 v30 M0,15 h60" stroke="#C8102E" strokeWidth="6" />
		</g>
	</svg>
);

const FlagID = ({ className }: { className?: string }) => (
	<svg
		aria-hidden="true"
		className={className || "w-5 h-3.5"}
		viewBox="0 0 3 2"
	>
		<rect width="3" height="1" y="0" fill="#E70011" />
		<rect width="3" height="1" y="1" fill="#FFFFFF" />
	</svg>
);

const FlagJP = ({ className }: { className?: string }) => (
	<svg
		aria-hidden="true"
		className={className || "w-5 h-3.5"}
		viewBox="0 0 3 2"
	>
		<rect width="3" height="2" fill="#FFFFFF" />
		<circle cx="1.5" cy="1" r="0.6" fill="#BC002D" />
	</svg>
);

const availableLanguages = [
	{ code: "en", name: "English", flag: FlagUK },
	{ code: "id", name: "Bahasa Indonesia", flag: FlagID },
	{ code: "ja", name: "日本語", flag: FlagJP },
] as const;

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

const InstagramIcon = ({ className }: { className?: string }) => (
	<svg
		aria-hidden="true"
		className={className || "w-4 h-4 fill-current"}
		viewBox="0 0 24 24"
	>
		<path
			fill="currentColor"
			d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"
		/>
	</svg>
);

const FacebookIcon = ({ className }: { className?: string }) => (
	<svg
		aria-hidden="true"
		className={className || "w-4 h-4 fill-current"}
		viewBox="0 0 24 24"
	>
		<path
			fill="currentColor"
			d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"
		/>
	</svg>
);

const XIcon = ({ className }: { className?: string }) => (
	<svg
		aria-hidden="true"
		className={className || "w-4 h-4 fill-current"}
		viewBox="0 0 24 24"
	>
		<path
			fill="currentColor"
			d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"
		/>
	</svg>
);

const YoutubeIcon = ({ className }: { className?: string }) => (
	<svg
		aria-hidden="true"
		className={className || "w-4 h-4 fill-current"}
		viewBox="0 0 24 24"
	>
		<path
			fill="currentColor"
			d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"
		/>
	</svg>
);

export default function Navbar() {
	const [isOpen, setIsOpen] = useState(false);
	const [isBrandHovered, setIsBrandHovered] = useState(false);
	const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
	const [isDark, setIsDark] = useState(false);
	const [selectedLocale, setSelectedLocale] = useState<Locale>(() => {
		try {
			const loc = getLocale() as Locale;
			return loc in NAV_COPY ? loc : "en";
		} catch {
			return "en";
		}
	});
	const navCopy = NAV_COPY[selectedLocale] ?? NAV_COPY.en;
	const menuButtonRef = useRef<HTMLButtonElement>(null);
	const lenis = useLenis();

	useEffect(() => {
		let savedTheme: string | null = null;
		try {
			savedTheme = localStorage.getItem("theme");
		} catch {}
		const prefersDark = window.matchMedia(
			"(prefers-color-scheme: dark)",
		).matches;
		const initialDark = savedTheme === "dark" || (!savedTheme && prefersDark);
		setIsDark(initialDark);
		if (initialDark) {
			document.documentElement.classList.add("dark");
		} else {
			document.documentElement.classList.remove("dark");
		}
	}, []);

	const setAppTheme = (dark: boolean) => {
		setIsDark(dark);
		if (dark) {
			document.documentElement.classList.add("dark");
			try {
				localStorage.setItem("theme", "dark");
			} catch {}
		} else {
			document.documentElement.classList.remove("dark");
			try {
				localStorage.setItem("theme", "light");
			} catch {}
		}
	};

	useEffect(() => {
		const handleKeyDown = (e: KeyboardEvent) => {
			if (e.key === "Escape" && isOpen) {
				setIsOpen(false);
				menuButtonRef.current?.focus();
			}
		};
		window.addEventListener("keydown", handleKeyDown);
		return () => window.removeEventListener("keydown", handleKeyDown);
	}, [isOpen]);

	useEffect(() => {
		if (isOpen) {
			lenis?.stop();
			const originalOverflow = document.body.style.overflow;
			document.body.style.overflow = "hidden";
			return () => {
				document.body.style.overflow = originalOverflow;
				lenis?.start();
			};
		}
	}, [isOpen, lenis]);

	const menuItems = navCopy.items;

	const socialLinks = [
		{
			label: "GitHub",
			href: "https://github.com/AndraZero121",
			icon: GithubIcon,
		},
		{
			label: "Instagram",
			href: "https://instagram.com/andrazero121",
			icon: InstagramIcon,
		},
		{
			label: "Facebook",
			href: "https://facebook.com/profile.php?id=61596337176226",
			icon: FacebookIcon,
		},
		{ label: "X", href: "https://x.com/novarsitydigiind", icon: XIcon },
		{
			label: "YouTube",
			href: "https://youtube.com/@AndraZero121",
			icon: YoutubeIcon,
		},
	];

	const handleLinkClick = (href: string) => {
		setIsOpen(false);
		if (href.startsWith("#")) {
			if (lenis) {
				lenis.scrollTo(href, {
					duration: 1.3,
					easing: (t) => Math.min(1, 1.001 - 2 ** (-10 * t)),
				});
			} else {
				const element = document.querySelector(href);
				if (element) {
					element.scrollIntoView({ behavior: "smooth" });
				}
			}
		}
	};

	const activeWatermark =
		hoveredIndex !== null ? menuItems[hoveredIndex].watermark : "案";

	return (
		<>
			{!isOpen && (
				<>
					<div aria-hidden="true" className="nav-backdrop-blur" />
					<div aria-hidden="true" className="nav-backdrop-grad" />
				</>
			)}

			{/* Brand Header */}
			<header
				className={`fixed ${
					isOpen ? "z-50" : "z-40"
				} top-0 left-0 right-0 pointer-events-none transition-colors duration-300`}
			>
				<div className="max-w-7xl mx-auto px-6 sm:px-10 py-5 sm:py-6 flex items-center justify-between">
					<button
						type="button"
						onClick={() => handleLinkClick("#home")}
						onMouseEnter={() => setIsBrandHovered(true)}
						onMouseLeave={() => setIsBrandHovered(false)}
						onFocus={() => setIsBrandHovered(true)}
						onBlur={() => setIsBrandHovered(false)}
						aria-label={navCopy.brandHome}
						className="group/brand pointer-events-auto flex items-center gap-3 select-none cursor-pointer bg-transparent border-0 p-0 min-h-[44px] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-hanko"
					>
						<img
							src="/logoandranew.png"
							alt="Logo Andra"
							width={36}
							height={36}
							className="w-8 h-8 sm:w-9 sm:h-9 object-contain transition-all duration-300 group-hover/brand:scale-105 group-hover/brand:brightness-115"
						/>

						<TextShimmer
							as="span"
							active={isBrandHovered}
							duration={1.05}
							spread={1.25}
							textLength={14}
							className={`py-0.5 px-1 flex items-baseline select-none ${
								isOpen
									? "[--rest-color:#ffffff] [--base-color:#a1a1aa] [--base-gradient-color:#ffffff]"
									: "[--rest-color:#0c0c0c] dark:[--rest-color:#ffffff] [--base-color:#0c0c0c] dark:[--base-color:#a1a1aa] [--base-gradient-color:#ffffff]"
							}`}
						>
							<span className="font-bold tracking-tight text-base sm:text-lg">
								ANDRA
							</span>
							<span
								lang="ja"
								className="ml-2 text-xs sm:text-sm font-normal font-sans tracking-wide"
							>
								/ アンドラ
							</span>
						</TextShimmer>
					</button>
				</div>
			</header>

			{/* Floating Sidebar Menu Button */}
			<div className="fixed top-0 left-0 right-0 z-50 pointer-events-none transition-colors duration-300">
				<div className="max-w-7xl mx-auto px-6 sm:px-10 py-5 sm:py-6 flex items-center justify-end">
					<motion.button
						ref={menuButtonRef}
						data-nav-toggle="true"
						type="button"
						onClick={() => setIsOpen(!isOpen)}
						aria-label={isOpen ? navCopy.closeNav : navCopy.openNav}
						aria-expanded={isOpen}
						whileHover={{ scale: 1.05 }}
						whileTap={{ scale: 0.92 }}
						className={`pointer-events-auto group relative p-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-blue border-0 cursor-pointer transition-colors duration-300 select-none ${
							isOpen
								? "text-white hover:text-red-400"
								: "text-ink hover:text-hanko"
						}`}
					>
						<div
							style={{
								transitionTimingFunction: "cubic-bezier(0.16, 1, 0.3, 1)",
							}}
							className={`w-10 sm:w-11 h-6 flex flex-col justify-between items-center relative transition-transform duration-500 ${
								isOpen ? "group-hover:rotate-90 group-hover:scale-110" : ""
							}`}
						>
							<span
								style={{
									transitionTimingFunction: "cubic-bezier(0.16, 1, 0.3, 1)",
								}}
								className={`block h-[2px] w-full bg-current rounded-full transition-all duration-400 ${
									isOpen
										? "rotate-45 translate-y-[11px] group-hover:drop-shadow-[0_0_8px_rgba(248,113,113,0.7)]"
										: "group-hover:translate-x-1.5"
								}`}
							/>
							<span
								className={`block h-[2px] w-full bg-current rounded-full transition-all duration-300 ease-in-out ${
									isOpen
										? "opacity-0 scale-x-0"
										: "group-hover:-translate-x-1.5"
								}`}
							/>
							<span
								style={{
									transitionTimingFunction: "cubic-bezier(0.16, 1, 0.3, 1)",
								}}
								className={`block h-[2px] w-full bg-current rounded-full transition-all duration-400 ${
									isOpen
										? "-rotate-45 -translate-y-[11px] group-hover:drop-shadow-[0_0_8px_rgba(248,113,113,0.7)]"
										: "group-hover:translate-x-1.5"
								}`}
							/>
						</div>
					</motion.button>
				</div>
			</div>

			{/* Fullscreen Menu Overlay */}
			<AnimatePresence>
				{isOpen && (
					<motion.div
						data-lenis-prevent
						role="dialog"
						aria-modal="true"
						aria-label={navCopy.menuDialog}
						initial={{ opacity: 0, y: -16 }}
						animate={{ opacity: 1, y: 0 }}
						exit={{ opacity: 0, y: -16 }}
						transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
						className="fixed inset-0 z-40 bg-[#08080a]/98 text-white overflow-y-auto overscroll-contain selection:bg-red-500 selection:text-white"
						style={{ overscrollBehavior: "contain" }}
					>
						<div className="fixed right-0 top-0 bottom-0 w-full md:w-3/5 pointer-events-none select-none overflow-hidden z-0">
							<div className="absolute right-8 sm:right-20 top-1/2 -translate-y-1/2 pointer-events-none select-none z-0">
								<AnimatePresence mode="wait">
									<motion.span
										key={activeWatermark}
										initial={{ opacity: 0, scale: 0.85, y: 15 }}
										animate={{ opacity: 0.045, scale: 1, y: 0 }}
										exit={{ opacity: 0, scale: 1.1, y: -15 }}
										transition={{ duration: 0.35, ease: "easeOut" }}
										aria-hidden="true"
										className="font-serif font-black text-[28vw] sm:text-[22vw] leading-none text-white block select-none"
									>
										{activeWatermark}
									</motion.span>
								</AnimatePresence>
							</div>
						</div>

						<div className="min-h-full w-full flex flex-col justify-between px-6 sm:px-12 md:px-20 pt-24 sm:pt-28 pb-8 relative z-10">
							<div className="max-w-5xl w-full mx-auto my-auto py-6 sm:py-10">
								<motion.ul
									initial="hidden"
									animate="visible"
									exit="exit"
									variants={{
										hidden: { opacity: 0 },
										visible: {
											opacity: 1,
											transition: {
												staggerChildren: 0.05,
												delayChildren: 0.08,
											},
										},
										exit: {
											opacity: 0,
											transition: {
												staggerChildren: 0.03,
												staggerDirection: -1,
											},
										},
									}}
									className="flex flex-col space-y-1.5 sm:space-y-2"
								>
									{menuItems.map((item, index) => {
										const isHovered = hoveredIndex === index;
										const isOtherHovered = hoveredIndex !== null && !isHovered;

										return (
											<motion.li
												key={item.href}
												variants={{
													hidden: { opacity: 0, y: 22 },
													visible: {
														opacity: 1,
														y: 0,
														transition: {
															duration: 0.4,
															ease: [0.16, 1, 0.3, 1],
														},
													},
													exit: {
														opacity: 0,
														y: 12,
														transition: { duration: 0.2 },
													},
												}}
												onMouseEnter={() => setHoveredIndex(index)}
												onMouseLeave={() => setHoveredIndex(null)}
												className="relative"
											>
												<a
													href={item.href}
													onClick={(e) => {
														e.preventDefault();
														handleLinkClick(item.href);
													}}
													className={`group relative flex items-center justify-between py-1.5 sm:py-2.5 transition-opacity duration-300 no-underline ${
														isOtherHovered ? "opacity-25" : "opacity-100"
													}`}
												>
													<div className="flex items-baseline gap-4 sm:gap-8">
														<span
															lang="ja"
															className={`font-sans font-medium tracking-wider text-xs sm:text-sm transition-colors duration-200 select-none ${
																isHovered
																	? "text-white font-bold"
																	: "text-zinc-400"
															}`}
														>
															{item.number}
														</span>

														<motion.div
															animate={{ x: isHovered ? 14 : 0 }}
															transition={{
																type: "spring",
																stiffness: 420,
																damping: 26,
															}}
															className="flex items-baseline gap-4 sm:gap-6"
														>
															<span
																className={`text-2xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white transition-all duration-200 ${
																	isHovered
																		? "opacity-100 drop-shadow-[0_0_24px_rgba(255,255,255,0.3)]"
																		: "opacity-85"
																}`}
															>
																{item.label}
															</span>

															<span
																lang="ja"
																className={`text-xs sm:text-base font-normal tracking-wider transition-colors duration-200 ${
																	isHovered ? "text-zinc-200" : "text-zinc-400"
																}`}
															>
																{item.jp}
															</span>
														</motion.div>
													</div>

													<motion.div
														animate={{
															opacity: isHovered ? 1 : 0,
															x: isHovered ? [-10, 2, 0] : -10,
															y: isHovered ? [10, -2, 0] : 10,
															scale: isHovered ? 1.05 : 0.6,
														}}
														transition={{
															duration: 0.28,
															ease: [0.16, 1, 0.3, 1],
														}}
														className="text-white flex items-center justify-center"
													>
														<ArrowUpRight className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
													</motion.div>
												</a>

												<div className="h-[1px] w-full bg-white/[0.06] relative overflow-hidden">
													<div
														className={`absolute inset-0 bg-gradient-to-r from-white via-white/50 to-transparent transition-transform duration-300 origin-left ${
															isHovered ? "scale-x-100" : "scale-x-0"
														}`}
													/>
												</div>
											</motion.li>
										);
									})}
								</motion.ul>
							</div>

							<motion.div
								initial={{ opacity: 0, y: 12 }}
								animate={{ opacity: 1, y: 0 }}
								transition={{ delay: 0.2, duration: 0.35 }}
								className="max-w-5xl w-full mx-auto pt-6 border-t border-white/[0.08] flex flex-col sm:flex-row items-center justify-between gap-5 text-xs font-mono relative z-10"
							>
								<div className="flex flex-wrap items-center justify-center sm:justify-start gap-4">
									<div className="flex items-center gap-2.5">
										{availableLanguages.map((lang) => {
											const isActive = lang.code === selectedLocale;
											const FlagComponent = lang.flag;

											return (
												<button
													key={lang.code}
													type="button"
													onClick={() => {
														setSelectedLocale(lang.code);
														void switchAppLocale(lang.code);
													}}
													aria-label={navCopy.switchLang(lang.name)}
													title={lang.name}
													className={`transition-all duration-200 cursor-pointer min-w-[44px] min-h-[44px] flex items-center justify-center rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
														isActive
															? "scale-110 opacity-100 ring-1 ring-white/60 shadow-xs"
															: "opacity-55 hover:opacity-95 hover:scale-105"
													}`}
												>
													<FlagComponent className="w-5 h-3.5 rounded-[2px] block shadow-xs" />
												</button>
											);
										})}
									</div>

									<span className="text-zinc-800">•</span>

									<button
										type="button"
										onClick={() => setAppTheme(!isDark)}
										aria-label={isDark ? navCopy.toLight : navCopy.toDark}
										className="min-w-[44px] min-h-[44px] p-2 text-zinc-400 hover:text-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white flex items-center justify-center"
										title={isDark ? navCopy.lightTitle : navCopy.darkTitle}
									>
										<motion.div
											key={isDark ? "dark" : "light"}
											initial={{ opacity: 0, rotate: -45, scale: 0.8 }}
											animate={{ opacity: 1, rotate: 0, scale: 1 }}
											exit={{ opacity: 0, rotate: 45, scale: 0.8 }}
											transition={{ duration: 0.25, ease: "easeOut" }}
										>
											{isDark ? (
												<Sun className="w-4 h-4 text-white hover:text-zinc-300 transition-colors" />
											) : (
												<Moon className="w-4 h-4 text-white hover:text-zinc-300 transition-colors" />
											)}
										</motion.div>
									</button>
								</div>

								<div className="flex flex-wrap items-center justify-center sm:justify-end gap-4 sm:gap-5 text-white">
									<a
										href="mailto:diandraanursasyabandira@proton.me"
										className="!text-white hover:!opacity-80 transition-opacity no-underline font-mono text-xs select-all min-h-[44px] inline-flex items-center"
										style={{ color: "#ffffff" }}
									>
										diandraanursasyabandira@proton.me
									</a>

									<span className="text-zinc-700 hidden sm:inline-block">
										•
									</span>

									<div className="flex items-center gap-3.5">
										{socialLinks.map((social) => {
											const Icon = social.icon;
											return (
												<a
													key={social.label}
													href={social.href}
													target="_blank"
													rel="noreferrer"
													title={social.label}
													aria-label={social.label}
													className="!text-white hover:!opacity-75 transition-all hover:scale-110 min-w-[44px] min-h-[44px] flex items-center justify-center"
													style={{ color: "#ffffff" }}
												>
													<Icon className="w-4 h-4 !text-white" />
												</a>
											);
										})}
									</div>
								</div>
							</motion.div>
						</div>
					</motion.div>
				)}
			</AnimatePresence>
		</>
	);
}
