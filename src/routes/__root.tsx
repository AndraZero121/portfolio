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
import { getLocale } from "#/paraglide/runtime";

import appCss from "../styles.css?url";

// Synchronizes .dark class before first paint to prevent theme flash.
const themeInitScript = `(function(){var s=null;try{s=localStorage.getItem('theme');}catch(e){}try{var d=s==='dark'||(!s&&window.matchMedia('(prefers-color-scheme: dark)').matches);document.documentElement.classList.toggle('dark',d);}catch(e){}})();`;

export const Route = createRootRoute({
	beforeLoad: async () => {
		if (typeof document !== "undefined") {
			document.documentElement.setAttribute("lang", getLocale());
		}
	},

	head: () => ({
		meta: [
			{
				charSet: "utf-8",
			},
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1",
			},
			{
				title: "Diandra Anursa Syabandira | AndraZero121",
			},
		],
		links: [
			{
				rel: "stylesheet",
				href: appCss,
			},
			{
				rel: "icon",
				href: "/logoandranew.png",
			},
		],
		scripts: [
			{
				children: themeInitScript,
			},
		],
	}),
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
