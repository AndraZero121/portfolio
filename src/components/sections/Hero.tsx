import { motion, useReducedMotion } from "motion/react";
import { type CSSProperties, useEffect, useMemo, useRef } from "react";
import DynamicIslandPlayer from "#/components/DynamicIslandPlayer";
import Enso from "#/components/motion/Enso";
import Hanko from "#/components/motion/Hanko";
import RichText from "#/components/RichText";
import { TextScramble } from "#/components/ui/text-scramble";
import { copyFor, type Locale } from "#/content/copy.ts";
import { EASE } from "#/lib/motion";
import { getLocale } from "#/paraglide/runtime";

const ROLE_ALT_PHRASE =
	"Just enjoy your passion, and be happy with what you have right now.";

const TILE_CENTERS = [
	[40, -20],
	[0, 0],
	[80, 0],
	[40, 20],
	[0, 40],
	[80, 40],
	[40, 60],
] as const;
const TILE_RADII = [40, 31, 22, 13] as const;

const MARQUEE = [
	["Backend", false],
	["バックエンド", true],
	["APIs", false],
	["API設計", true],
	["Databases", false],
	["データベース", true],
	["Systems", false],
	["システム設計", true],
	["Reliability", false],
	["信頼性", true],
] as const;

const LETTERS = ["A", "n", "d", "r", "a"] as const;

export default function Hero() {
	const locale = getLocale() as Locale;
	const copy = copyFor(locale);
	const reduce = useReducedMotion();
	const progressRef = useRef<HTMLDivElement>(null);
	const rolePhrases = useMemo(
		() => [copy.role, ROLE_ALT_PHRASE] as const,
		[copy.role],
	);

	useEffect(() => {
		const update = () => {
			const el = progressRef.current;
			if (!el) return;
			const max = document.documentElement.scrollHeight - window.innerHeight;
			el.style.transform = `scaleX(${max > 0 ? Math.min(1, window.scrollY / max) : 0})`;
		};
		update();
		window.addEventListener("scroll", update, { passive: true });
		return () => window.removeEventListener("scroll", update);
	}, []);

	return (
		<section className="hero" id="home">
			<div className="pg" ref={progressRef} aria-hidden="true" />

			<svg className="sei" aria-hidden="true">
				<defs>
					<pattern id="sp" width="80" height="40" patternUnits="userSpaceOnUse">
						<g>
							{TILE_CENTERS.flatMap(([cx, cy]) =>
								TILE_RADII.map((r) => (
									<circle key={`${cx}-${cy}-${r}`} cx={cx} cy={cy} r={r} />
								)),
							)}
						</g>
					</pattern>
				</defs>
				<rect width="100%" height="100%" fill="url(#sp)" />
			</svg>

			<Enso />

			<div className="vside" aria-hidden="true">
				<div className="v">
					<span className="big">裏方</span>
					<span className="ln" />
					<span className="sm">ウラカタ / behind the scenes</span>
				</div>
			</div>

			<div className="content">
				<motion.p
					className="hello"
					initial={reduce ? false : { opacity: 0, y: 10 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.8, delay: 0.35, ease: EASE }}
				>
					<b lang="ja">はじめまして</b>
					<span>{copy.hello}</span>
				</motion.p>

				<div className="namewrap">
					<h1 className="name" aria-label="Andra">
						{LETTERS.map((char, index) => (
							<span className="cw" key={char}>
								<motion.span
									className="ch"
									initial={reduce ? false : { y: "108%" }}
									animate={{ y: "0%" }}
									transition={{
										duration: reduce ? 0 : 1.15,
										delay: reduce ? 0 : 0.6 + index * 0.1,
										ease: EASE,
									}}
								>
									<span
										className="ch-glyph"
										data-char={char}
										style={{ "--gi": index } as CSSProperties}
									>
										{char}
									</span>
								</motion.span>
							</span>
						))}
					</h1>
					<Hanko />
				</div>

				<motion.div
					className="sub"
					initial={reduce ? false : { opacity: 0, y: 12 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.9, delay: 1.4, ease: EASE }}
				>
					<span className="k" lang="ja">
						アンドラ
					</span>
					<TextScramble className="r" phrases={rolePhrases} />
				</motion.div>

				<div className="foot">
					<div className="fl">
						<motion.p
							className="lead"
							initial={reduce ? false : { opacity: 0, y: 14 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ duration: 0.9, delay: 1.6, ease: EASE }}
						>
							<RichText html={copy.lead} />
						</motion.p>
						<motion.div
							className="cta"
							initial={reduce ? false : { opacity: 0, y: 14 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ duration: 0.9, delay: 1.75, ease: EASE }}
						>
							<a
								className="btn p"
								href="https://andrazero121.vercel.app/cv.pdf"
								target="_blank"
								rel="noopener noreferrer"
							>
								<svg
									viewBox="0 0 24 24"
									fill="none"
									stroke="currentColor"
									strokeWidth="2"
									strokeLinecap="round"
									aria-hidden="true"
								>
									<path d="M12 15V3M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5" />
								</svg>
								<span>{copy.dl}</span>
								<span className="jpl" lang="ja">
									{copy.dlj}
								</span>
							</a>
							<a className="btn" href="#contact">
								<span>{copy.hub}</span>
								<span className="jpl" lang="ja">
									{copy.hubj}
								</span>
							</a>
						</motion.div>
					</div>

					<motion.div
						className="mw"
						id="mw"
						initial={reduce ? false : { opacity: 0, y: 40 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 1.1, delay: 1.9, ease: EASE }}
					>
						<div className="meishi">
							<div className="card">
								<div className="row">
									<div>
										<div className="n">Andra</div>
										<div className="nk" lang="ja">
											アンドラ
										</div>
									</div>
									<div className="av">
										<img
											src="/logoandranew.png"
											alt=""
											width={38}
											height={38}
										/>
									</div>
								</div>
								<div className="row" style={{ alignItems: "flex-end" }}>
									<div>
										<div className="role">
											Web Developer (Backend)
											<i lang="ja">ウェブ開発者（バックエンド）</i>
										</div>
										<div className="url">andrazero121.my.id</div>
									</div>
									<div className="hk2" aria-hidden="true">
										零
									</div>
								</div>
							</div>
						</div>
					</motion.div>
				</div>
			</div>

			<div className="mq" aria-hidden="true">
				<div className="tr">
					{[0, 1, 2, 3].flatMap((pass) =>
						MARQUEE.map(([word, jp]) => (
							<span
								key={`${pass}-${word}`}
								className={jp ? "j" : undefined}
								lang={jp ? "ja" : undefined}
							>
								{word}
							</span>
						)),
					)}
				</div>
			</div>

			<DynamicIslandPlayer />
		</section>
	);
}
