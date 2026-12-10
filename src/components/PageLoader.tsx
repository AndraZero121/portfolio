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
		const minDuration = reduce ? 60 : 160;
		const maxWait = reduce ? 250 : 650;

		let hideTimer = 0;
		const finish = () => {
			if (cancelled) return;
			setVisible(false);
		};

		const rafId = window.requestAnimationFrame(() => {
			hideTimer = window.setTimeout(finish, minDuration);
		});
		const fallbackTimer = window.setTimeout(finish, maxWait);

		return () => {
			cancelled = true;
			window.cancelAnimationFrame(rafId);
			window.clearTimeout(hideTimer);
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
						transition: { duration: reduce ? 0.1 : 0.28, ease: EASE },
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
