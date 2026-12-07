import { motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import Reveal from "#/components/motion/Reveal";
import SectionHeader from "#/components/sections/SectionHeader";
import { copyFor, type Locale } from "#/content/copy.ts";
import { GALLERY, type GalleryType } from "#/content/gallery.ts";
import { EASE } from "#/lib/motion";
import { getLocale } from "#/paraglide/runtime";

const pad = (value: number) => String(value).padStart(2, "0");

function PlaceholderArt({ type }: { type: GalleryType }) {
	if (type === "doc") {
		return (
			<svg
				viewBox="0 0 400 300"
				preserveAspectRatio="xMidYMid meet"
				aria-hidden="true"
			>
				<rect
					x="24"
					y="24"
					width="352"
					height="252"
					fill="none"
					stroke="currentColor"
					strokeOpacity="0.3"
				/>
				<path
					d="M24 24l352 252M376 24L24 276"
					fill="none"
					stroke="currentColor"
					strokeOpacity="0.1"
				/>
				<g
					transform="translate(168 112)"
					fill="none"
					stroke="currentColor"
					strokeWidth="2"
				>
					<rect y="12" width="64" height="46" rx="4" fill="var(--paper)" />
					<circle cx="32" cy="35" r="12" />
					<path d="M20 12l4-9h16l4 9" />
				</g>
			</svg>
		);
	}
	if (type === "cert") {
		return (
			<svg
				viewBox="0 0 400 300"
				preserveAspectRatio="xMidYMid meet"
				aria-hidden="true"
			>
				<rect
					x="36"
					y="28"
					width="328"
					height="244"
					fill="var(--paper)"
					stroke="currentColor"
					strokeOpacity="0.5"
				/>
				<rect
					x="46"
					y="38"
					width="308"
					height="224"
					fill="none"
					stroke="currentColor"
					strokeOpacity="0.25"
				/>
				<path
					d="M130 92h140M110 122h180M150 148h100M110 176h180M110 198h130"
					fill="none"
					stroke="currentColor"
					strokeOpacity="0.35"
					strokeWidth="3"
				/>
				<circle cx="314" cy="222" r="24" fill="var(--hanko)" />
				<text
					x="314"
					y="231"
					textAnchor="middle"
					fontSize="26"
					fontWeight="900"
					fill="var(--hanko-fg)"
					fontFamily="Zen Kaku Gothic New, sans-serif"
				>
					零
				</text>
			</svg>
		);
	}
	return (
		<svg
			viewBox="0 0 400 300"
			preserveAspectRatio="xMidYMid meet"
			aria-hidden="true"
		>
			<rect
				x="28"
				y="30"
				width="344"
				height="240"
				fill="var(--paper)"
				stroke="currentColor"
				strokeOpacity="0.5"
			/>
			<path
				d="M28 62h344"
				fill="none"
				stroke="currentColor"
				strokeOpacity="0.3"
			/>
			<circle cx="46" cy="46" r="4" fill="currentColor" fillOpacity="0.4" />
			<circle cx="62" cy="46" r="4" fill="currentColor" fillOpacity="0.25" />
			<circle cx="78" cy="46" r="4" fill="currentColor" fillOpacity="0.15" />
			<rect
				x="48"
				y="86"
				width="150"
				height="14"
				fill="currentColor"
				fillOpacity="0.75"
			/>
			<rect
				x="48"
				y="112"
				width="220"
				height="8"
				fill="currentColor"
				fillOpacity="0.18"
			/>
			<rect
				x="48"
				y="130"
				width="180"
				height="8"
				fill="currentColor"
				fillOpacity="0.18"
			/>
			<rect
				x="48"
				y="170"
				width="96"
				height="76"
				fill="none"
				stroke="currentColor"
				strokeOpacity="0.35"
			/>
			<rect
				x="156"
				y="170"
				width="96"
				height="76"
				fill="none"
				stroke="currentColor"
				strokeOpacity="0.35"
			/>
			<rect
				x="264"
				y="170"
				width="84"
				height="76"
				fill="none"
				stroke="currentColor"
				strokeOpacity="0.35"
			/>
		</svg>
	);
}

export default function Gallery() {
	const locale = getLocale() as Locale;
	const copy = copyFor(locale);
	const [openIndex, setOpenIndex] = useState<number | null>(null);
	const cardRef = useRef<HTMLDivElement>(null);
	const closeRef = useRef<HTMLButtonElement>(null);
	const lastFocusRef = useRef<HTMLElement | null>(null);
	const reduce = useReducedMotion();

	const close = () => setOpenIndex(null);
	const go = (direction: number) =>
		setOpenIndex((current) =>
			current === null
				? null
				: (current + direction + GALLERY.length) % GALLERY.length,
		);

	useEffect(() => {
		if (openIndex === null) return;
		const previous = document.activeElement as HTMLElement | null;
		lastFocusRef.current = previous;
		document.documentElement.style.overflow = "hidden";
		closeRef.current?.focus();

		const onKeyDown = (event: KeyboardEvent) => {
			if (event.key === "Escape") {
				event.preventDefault();
				setOpenIndex(null);
				return;
			}
			if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
				const step = event.key === "ArrowLeft" ? -1 : 1;
				setOpenIndex((current) =>
					current === null
						? null
						: (current + step + GALLERY.length) % GALLERY.length,
				);
				return;
			}
			if (event.key !== "Tab" || !cardRef.current) return;
			const controls = Array.from(
				cardRef.current.querySelectorAll<HTMLElement>("button, a[href]"),
			).filter((el) => !el.hasAttribute("hidden") && el.offsetParent !== null);
			if (!controls.length) return;
			const first = controls[0];
			const last = controls[controls.length - 1];
			if (event.shiftKey && document.activeElement === first) {
				event.preventDefault();
				last.focus();
			} else if (!event.shiftKey && document.activeElement === last) {
				event.preventDefault();
				first.focus();
			}
		};

		window.addEventListener("keydown", onKeyDown);
		return () => {
			window.removeEventListener("keydown", onKeyDown);
			document.documentElement.style.overflow = "";
			lastFocusRef.current?.focus();
		};
	}, [openIndex]);

	const item = openIndex === null ? null : GALLERY[openIndex];

	return (
		<section className="sec" id="gallery">
			<div className="wrap">
				<SectionHeader index={copy.gl_ix} title={copy.gl_h} kanji="記録" />
				<p className="mock">{copy.gl_note}</p>

				<div className="bento">
					{GALLERY.map((entry, index) => {
						const typeLabel =
							entry.type === "doc"
								? copy.ty_doc
								: entry.type === "cert"
									? copy.ty_cert
									: copy.ty_proj;
						return (
							<Reveal
								className={`tile t${index + 1}`}
								key={`${entry.type}-${entry.title.en}`}
							>
								<button
									type="button"
									className="tile-button"
									aria-haspopup="dialog"
									onClick={() => setOpenIndex(index)}
								>
									<div className="art">
										<PlaceholderArt type={entry.type} />
									</div>
									<div className="cap">
										<span>
											{typeLabel} · {pad(index + 1)}
										</span>
										<i aria-hidden="true">↗</i>
									</div>
								</button>
							</Reveal>
						);
					})}
				</div>
			</div>

			{item && (
				<motion.div
					className="mdl"
					role="dialog"
					aria-modal="true"
					aria-labelledby="gallery-title"
					data-lenis-prevent
					initial={reduce ? false : { opacity: 0 }}
					animate={{ opacity: 1 }}
					transition={{ duration: 0.35, ease: EASE }}
				>
					<button
						className="mbk"
						type="button"
						aria-label={copy.cl}
						onClick={close}
					/>
					<div className="mcard" ref={cardRef}>
						<button
							className="mx"
							type="button"
							aria-label={copy.cl}
							onClick={close}
							ref={closeRef}
						>
							✕
						</button>
						<div className="mimg">
							<PlaceholderArt type={item.type} />
						</div>
						<div className="mbody">
							<p className="mtag">
								<span>
									{item.type === "doc"
										? copy.ty_doc
										: item.type === "cert"
											? copy.ty_cert
											: copy.ty_proj}
								</span>
								<span>
									{pad((openIndex ?? 0) + 1)} / {pad(GALLERY.length)}
								</span>
							</p>
							<h3 id="gallery-title">{item.title[locale]}</h3>
							<p className="md">{item.description[locale]}</p>
							<p className="mmk">{copy.gl_note}</p>
							<div className="mact">
								{item.link && (
									<a
										className="btn p"
										href={item.link}
										target="_blank"
										rel="noopener noreferrer"
									>
										{copy.mo} ↗
									</a>
								)}
								<div className="mnav">
									<button
										type="button"
										aria-label={copy.pv}
										onClick={() => go(-1)}
									>
										←
									</button>
									<span>
										{pad((openIndex ?? 0) + 1)} / {pad(GALLERY.length)}
									</span>
									<button
										type="button"
										aria-label={copy.nx}
										onClick={() => go(1)}
									>
										→
									</button>
								</div>
							</div>
						</div>
					</div>
				</motion.div>
			)}
		</section>
	);
}
