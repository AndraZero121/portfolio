import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";
import type { Locale } from "#/content/copy.ts";
import { EASE } from "#/lib/motion";
import { getLocale } from "#/paraglide/runtime";

const LOADER_LABEL: Record<Locale, string> = {
	id: "MEMUAT HALAMAN",
	en: "LOADING",
	ja: "読み込み中",
};

export default function PageLoader() {
	const reduce = useReducedMotion();
	const [visible, setVisible] = useState(true);

	let locale: Locale = "en";
	try {
		const detected = getLocale() as Locale;
		if (detected in LOADER_LABEL) locale = detected;
	} catch {}
	const label = LOADER_LABEL[locale];

	useEffect(() => {
		let cancelled = false;
		const startedAt = performance.now();
		const minDuration = reduce ? 120 : 520;
		const maxWait = reduce ? 400 : 2200;

		const finish = () => {
			if (cancelled) return;
			const elapsed = performance.now() - startedAt;
			const remaining = Math.max(0, minDuration - elapsed);
			window.setTimeout(() => {
				if (!cancelled) setVisible(false);
			}, remaining);
		};

		const waitForLoad = new Promise<void>((resolve) => {
			if (document.readyState === "complete") {
				resolve();
				return;
			}
			const onLoad = () => {
				window.removeEventListener("load", onLoad);
				resolve();
			};
			window.addEventListener("load", onLoad, { once: true });
		});

		const waitForFonts =
			"fonts" in document && document.fonts?.ready
				? document.fonts.ready.then(() => undefined).catch(() => undefined)
				: Promise.resolve();

		const fallbackTimer = window.setTimeout(finish, maxWait);

		Promise.all([waitForLoad, waitForFonts]).then(() => {
			window.clearTimeout(fallbackTimer);
			finish();
		});

		return () => {
			cancelled = true;
			window.clearTimeout(fallbackTimer);
		};
	}, [reduce]);

	return (
		<AnimatePresence>
			{visible && (
				<motion.div
					id="urakata-loader"
					className="page-loader"
					role="status"
					aria-live="polite"
					aria-label={label}
					initial={{ opacity: 1 }}
					exit={{
						opacity: 0,
						transition: { duration: reduce ? 0.15 : 0.48, ease: EASE },
					}}
				>
					<div className="page-loader-inner">
						<div className="page-loader-emblem" aria-hidden="true">
							<svg
								viewBox="0 0 120 120"
								className="page-loader-enso"
								aria-hidden="true"
							>
								<circle cx="60" cy="60" r="50" className="page-loader-track" />
								<motion.path
									className="page-loader-stroke"
									pathLength="1"
									d="M24 31A48 48 0 1 1 13 54"
									initial={{ strokeDashoffset: reduce ? 0 : 1 }}
									animate={{ strokeDashoffset: 0 }}
									transition={{
										duration: reduce ? 0 : 0.85,
										ease: EASE,
									}}
								/>
							</svg>
							<motion.span
								className="page-loader-hanko"
								initial={
									reduce
										? { opacity: 1, scale: 1, rotate: -6 }
										: { opacity: 0, scale: 1.35, rotate: -14 }
								}
								animate={{ opacity: 1, scale: 1, rotate: -6 }}
								transition={{
									duration: reduce ? 0 : 0.38,
									delay: reduce ? 0 : 0.15,
									ease: EASE,
								}}
							>
								零
							</motion.span>
						</div>

						<div className="page-loader-brand">
							<span className="page-loader-name">ANDRA</span>
							<span lang="ja" className="page-loader-jp">
								/ アンドラ
							</span>
						</div>

						<div className="page-loader-bar" aria-hidden="true">
							<motion.span
								className="page-loader-bar-fill"
								initial={{ scaleX: reduce ? 1 : 0 }}
								animate={{ scaleX: 1 }}
								transition={{
									duration: reduce ? 0 : 0.65,
									ease: EASE,
								}}
							/>
						</div>

						<span
							lang={locale === "ja" ? "ja" : undefined}
							className="page-loader-status mono"
						>
							{label}
						</span>
					</div>
				</motion.div>
			)}
		</AnimatePresence>
	);
}
