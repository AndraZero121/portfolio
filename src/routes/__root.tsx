import { TanStackDevtools } from "@tanstack/react-devtools";
import { createRootRoute, HeadContent, Scripts } from "@tanstack/react-router";
import { TanStackRouterDevtoolsPanel } from "@tanstack/react-router-devtools";
import { ReactLenis } from "lenis/react";
import { MotionConfig } from "motion/react";
import { useEffect, useState } from "react";
import CustomScrollbar from "#/components/CustomScrollbar";
import Navbar from "#/components/Navbar";
import NotFoundPage from "#/components/NotFoundPage";
import PageLoader from "#/components/PageLoader";
import type { Locale } from "#/content/copy.ts";
import { getLocale } from "#/paraglide/runtime";

import appCss from "../styles.css?url";

const SITE_URL = "https://andrazero121.my.id";
const GOOGLE_FONTS_URL =
	"https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@500;800&family=Manrope:wght@400;500;700;800&family=Zen+Kaku+Gothic+New:wght@400;500;700;900&display=swap";

const SEO_META: Record<
	Locale,
	{
		title: string;
		description: string;
		ogLocale: string;
		path: string;
	}
> = {
	en: {
		title:
			"Diandra Anursa Syabandira (AndraZero121) | Backend Developer & DevOps",
		description:
			"Portfolio of Diandra Anursa Syabandira (AndraZero121), Backend Developer and DevOps Engineer at Novarsity Digital Indonesia. Building APIs, CLIs, and resilient systems with Go, TypeScript, Rust, and Laravel.",
		ogLocale: "en_US",
		path: "/",
	},
	id: {
		title:
			"Diandra Anursa Syabandira (AndraZero121) | Backend Developer & DevOps",
		description:
			"Portfolio Diandra Anursa Syabandira (AndraZero121), Backend Developer dan DevOps Engineer di Novarsity Digital Indonesia. Merancang API, CLI, dan infrastruktur web dengan Go, TypeScript, Rust, dan Laravel.",
		ogLocale: "id_ID",
		path: "/id",
	},
	ja: {
		title:
			"Diandra Anursa Syabandira (AndraZero121) | バックエンド開発・DevOps",
		description:
			"Novarsity Digital Indonesia所属のバックエンド開発者・DevOpsエンジニア、Diandra Anursa Syabandira (AndraZero121) のポートフォリオ。Go・TypeScript・Rust・Laravelによる制作実績を紹介。",
		ogLocale: "ja_JP",
		path: "/ja",
	},
};

const STRUCTURED_DATA = JSON.stringify({
	"@context": "https://schema.org",
	"@graph": [
		{
			"@type": "WebSite",
			"@id": `${SITE_URL}/#website`,
			url: SITE_URL,
			name: "AndraZero121 | Diandra Anursa Syabandira",
			inLanguage: ["en", "id", "ja"],
		},
		{
			"@type": "Person",
			"@id": `${SITE_URL}/#person`,
			name: "Diandra Anursa Syabandira",
			alternateName: ["Andra", "AndraZero121"],
			url: SITE_URL,
			image: `${SITE_URL}/aznew.jpg`,
			jobTitle: "Backend Developer & DevOps Engineer",
			worksFor: {
				"@type": "Organization",
				name: "Novarsity Digital Indonesia",
				url: "https://github.com/untrustnova",
			},
			alumniOf: {
				"@type": "EducationalOrganization",
				name: "SMK Palapa Semarang",
				url: "https://smkpalapasemarang.sch.id",
			},
			homeLocation: {
				"@type": "Place",
				name: "Semarang, Central Java, Indonesia",
			},
			sameAs: [
				"https://github.com/AndraZero121",
				"https://github.com/untrustnova",
				"https://instagram.com/andrazero121",
				"https://youtube.com/@AndraZero121",
				"https://steamcommunity.com/id/AndraZero121/",
			],
		},
	],
});

// Synchronizes .dark class before first paint to prevent theme flash.
const themeInitScript = `(function(){var s=null;try{s=localStorage.getItem('theme');}catch(e){}try{var d=s==='dark'||(!s&&window.matchMedia('(prefers-color-scheme: dark)').matches);document.documentElement.classList.toggle('dark',d);}catch(e){}})();`;
const fontsActivateScript = `(function(){var l=document.getElementById('urakata-fonts');if(l){if(l.sheet){l.media='all';}else{l.addEventListener('load',function(){l.media='all';},{once:true});}}})();`;

export const Route = createRootRoute({
	beforeLoad: async () => {
		if (typeof document !== "undefined") {
			document.documentElement.setAttribute("lang", getLocale());
		}
	},

	head: () => {
		let locale: Locale = "en";
		try {
			const detected = getLocale() as Locale;
			if (detected in SEO_META) locale = detected;
		} catch {}
		const seo = SEO_META[locale];
		const canonicalUrl = `${SITE_URL}${seo.path === "/" ? "" : seo.path}`;
		const ogImage = `${SITE_URL}/aznew.jpg`;

		return {
			meta: [
				{
					charSet: "utf-8",
				},
				{
					name: "viewport",
					content: "width=device-width, initial-scale=1",
				},
				{
					title: seo.title,
				},
				{
					name: "description",
					content: seo.description,
				},
				{
					name: "keywords",
					content:
						"Diandra Anursa Syabandira, AndraZero121, Novarsity Digital Indonesia, Backend Developer, DevOps Engineer, Go, TypeScript, Rust, Laravel, Semarang, Portfolio",
				},
				{
					name: "author",
					content: "Diandra Anursa Syabandira",
				},
				{
					name: "robots",
					content:
						"index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
				},
				{
					name: "theme-color",
					media: "(prefers-color-scheme: light)",
					content: "#f6f5f1",
				},
				{
					name: "theme-color",
					media: "(prefers-color-scheme: dark)",
					content: "#0a0a0b",
				},
				{
					property: "og:type",
					content: "website",
				},
				{
					property: "og:site_name",
					content: "AndraZero121",
				},
				{
					property: "og:title",
					content: seo.title,
				},
				{
					property: "og:description",
					content: seo.description,
				},
				{
					property: "og:url",
					content: canonicalUrl,
				},
				{
					property: "og:locale",
					content: seo.ogLocale,
				},
				{
					property: "og:image",
					content: ogImage,
				},
				{
					property: "og:image:alt",
					content: "Diandra Anursa Syabandira (AndraZero121)",
				},
				{
					name: "twitter:card",
					content: "summary_large_image",
				},
				{
					name: "twitter:site",
					content: "@novarsitydigiind",
				},
				{
					name: "twitter:creator",
					content: "@andrazero121",
				},
				{
					name: "twitter:title",
					content: seo.title,
				},
				{
					name: "twitter:description",
					content: seo.description,
				},
				{
					name: "twitter:image",
					content: ogImage,
				},
			],
			links: [
				{
					rel: "canonical",
					href: canonicalUrl,
				},
				{
					rel: "alternate",
					hrefLang: "en",
					href: `${SITE_URL}/`,
				},
				{
					rel: "alternate",
					hrefLang: "id",
					href: `${SITE_URL}/id`,
				},
				{
					rel: "alternate",
					hrefLang: "ja",
					href: `${SITE_URL}/ja`,
				},
				{
					rel: "alternate",
					hrefLang: "x-default",
					href: `${SITE_URL}/`,
				},
				{
					rel: "preconnect",
					href: "https://fonts.googleapis.com",
				},
				{
					rel: "preconnect",
					href: "https://fonts.gstatic.com",
					crossOrigin: "anonymous",
				},
				{
					rel: "preload",
					as: "style",
					href: GOOGLE_FONTS_URL,
				},
				{
					rel: "stylesheet",
					href: appCss,
				},
				{
					rel: "icon",
					type: "image/png",
					href: "/logoandranew.png",
				},
				{
					rel: "apple-touch-icon",
					href: "/logoandranew.png",
				},
			],
			scripts: [
				{
					children: themeInitScript,
				},
				{
					type: "application/ld+json",
					children: STRUCTURED_DATA,
				},
			],
		};
	},
	shellComponent: RootDocument,
	notFoundComponent: NotFoundPage,
});

function RootDocument({ children }: { children: React.ReactNode }) {
	const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

	useEffect(() => {
		const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
		setPrefersReducedMotion(mq.matches);
		const handleChange = (event: MediaQueryListEvent) => {
			setPrefersReducedMotion(event.matches);
		};
		mq.addEventListener("change", handleChange);
		return () => mq.removeEventListener("change", handleChange);
	}, []);

	return (
		<html lang={getLocale()} suppressHydrationWarning>
			<head>
				<HeadContent />
				<link
					id="urakata-fonts"
					rel="stylesheet"
					href={GOOGLE_FONTS_URL}
					media="print"
				/>
				<script
					// biome-ignore lint/security/noDangerouslySetInnerHtml: activates non-blocking Google Fonts stylesheet once loaded
					dangerouslySetInnerHTML={{ __html: fontsActivateScript }}
				/>
				<noscript>
					<link rel="stylesheet" href={GOOGLE_FONTS_URL} />
				</noscript>
			</head>
			<body className="min-h-screen flex flex-col bg-paper text-ink antialiased">
				<noscript>
					<style>{`#urakata-loader{display:none!important}`}</style>
				</noscript>
				<MotionConfig reducedMotion="user">
					<PageLoader />
					<ReactLenis
						root
						options={{
							autoRaf: !prefersReducedMotion,
							lerp: 0.1,
							smoothWheel: !prefersReducedMotion,
						}}
					>
						<Navbar />
						<CustomScrollbar />
						<main className="flex-1">{children}</main>
					</ReactLenis>
				</MotionConfig>
				{process.env.NODE_ENV === "development" && (
					<TanStackDevtools
						config={{
							position: "bottom-right",
						}}
						plugins={[
							{
								name: "Tanstack Router",
								render: <TanStackRouterDevtoolsPanel />,
							},
						]}
					/>
				)}
				<Scripts />
			</body>
		</html>
	);
}
