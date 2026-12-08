import { ArrowUpDown, ArrowUpRight, Maximize2, X } from "lucide-react";
import { useReducedMotion } from "motion/react";
import { useMemo, useState } from "react";
import SectionHeader from "#/components/sections/SectionHeader";
import {
	MorphingDialog,
	MorphingDialogClose,
	MorphingDialogContainer,
	MorphingDialogContent,
	MorphingDialogDescription,
	MorphingDialogSubtitle,
	MorphingDialogTitle,
	MorphingDialogTrigger,
} from "#/components/ui/morphing-dialog";
import { copyFor, type Locale } from "#/content/copy.ts";
import { GALLERY, type GalleryType } from "#/content/gallery.ts";
import { EASE } from "#/lib/motion";
import { getLocale } from "#/paraglide/runtime";

type SortBy = "default" | "newest" | "title-asc" | "title-desc" | "type";

const SORT_META: Record<
	Locale,
	{
		label: string;
		options: ReadonlyArray<{ key: SortBy; label: string }>;
	}
> = {
	id: {
		label: "Urutkan",
		options: [
			{ key: "default", label: "Default" },
			{ key: "newest", label: "Terbaru" },
			{ key: "title-asc", label: "Judul A-Z" },
			{ key: "title-desc", label: "Judul Z-A" },
			{ key: "type", label: "Kategori" },
		],
	},
	en: {
		label: "Sorted by",
		options: [
			{ key: "default", label: "Default" },
			{ key: "newest", label: "Newest" },
			{ key: "title-asc", label: "Title A-Z" },
			{ key: "title-desc", label: "Title Z-A" },
			{ key: "type", label: "Category" },
		],
	},
	ja: {
		label: "並び替え",
		options: [
			{ key: "default", label: "標準" },
			{ key: "newest", label: "新しい順" },
			{ key: "title-asc", label: "タイトル A-Z" },
			{ key: "title-desc", label: "タイトル Z-A" },
			{ key: "type", label: "種別" },
		],
	},
};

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
					fill="var(--paper)"
					fillOpacity="0.65"
					stroke="currentColor"
					strokeOpacity="0.32"
				/>
				<path
					d="M24 24l352 252M376 24L24 276"
					fill="none"
					stroke="currentColor"
					strokeOpacity="0.12"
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
	const sortMeta = SORT_META[locale] ?? SORT_META.en;
	const [sortBy, setSortBy] = useState<SortBy>("default");
	const reduce = useReducedMotion();

	const sortedEntries = useMemo(() => {
		const indexed = GALLERY.map((item, originalIndex) => ({
			item,
			originalIndex,
		}));
		if (sortBy === "default") return indexed;
		return [...indexed].sort((a, b) => {
			if (sortBy === "newest") {
				if (b.item.year !== a.item.year) return b.item.year - a.item.year;
				return a.originalIndex - b.originalIndex;
			}
			if (sortBy === "title-asc") {
				return a.item.title[locale].localeCompare(b.item.title[locale]);
			}
			if (sortBy === "title-desc") {
				return b.item.title[locale].localeCompare(a.item.title[locale]);
			}
			const order: Record<GalleryType, number> = {
				doc: 0,
				cert: 1,
				proj: 2,
			};
			if (order[a.item.type] !== order[b.item.type]) {
				return order[a.item.type] - order[b.item.type];
			}
			return a.originalIndex - b.originalIndex;
		});
	}, [sortBy, locale]);

	const dialogTransition = reduce
		? { duration: 0 }
		: ({
				type: "spring",
				bounce: 0.08,
				duration: 0.42,
			} as const);

	return (
		<section className="sec" id="gallery">
			<div className="wrap">
				<SectionHeader index={copy.gl_ix} title={copy.gl_h} kanji="記録" />
				<p className="mock">{copy.gl_note}</p>

				<div className="gl-toolbar">
					<span className="gl-sort-label">
						<ArrowUpDown size={13} aria-hidden="true" />
						<span>{sortMeta.label}:</span>
					</span>
					<fieldset className="flt gl-sort-group">
						<legend className="sr-only">{sortMeta.label}</legend>
						{sortMeta.options.map((opt) => (
							<button
								key={opt.key}
								type="button"
								className="fb"
								aria-pressed={sortBy === opt.key}
								onClick={() => setSortBy(opt.key)}
							>
								{opt.label}
							</button>
						))}
					</fieldset>
				</div>

				<div className="bento">
					{sortedEntries.map(({ item: entry, originalIndex }, index) => {
						const typeLabel =
							entry.type === "doc"
								? copy.ty_doc
								: entry.type === "cert"
									? copy.ty_cert
									: copy.ty_proj;

						return (
							<div
								className={`tile t${index + 1}`}
								key={`${entry.type}-${entry.title.en}`}
							>
								<MorphingDialog transition={dialogTransition}>
									<MorphingDialogTrigger
										className="tile-button group"
										ariaLabel={`${entry.title[locale]} (${typeLabel})`}
									>
										<div className="art">
											{entry.image ? (
												<img
													src={entry.image.src}
													alt={entry.title[locale]}
													width={entry.image.width}
													height={entry.image.height}
													loading="lazy"
												/>
											) : (
												<PlaceholderArt type={entry.type} />
											)}
										</div>

										<div className="tile-hover-overlay">
											<div className="tile-hover-meta">
												<span className="tile-hover-kicker">
													{typeLabel} · {entry.year} · {pad(originalIndex + 1)}
												</span>
												<MorphingDialogTitle className="tile-hover-title">
													{entry.title[locale]}
												</MorphingDialogTitle>
											</div>
											<span className="tile-expand-ico" aria-hidden="true">
												<Maximize2 size={14} />
											</span>
										</div>
									</MorphingDialogTrigger>

									<MorphingDialogContainer>
										<MorphingDialogContent className="mcard">
											<MorphingDialogClose ariaLabel={copy.cl} className="mx">
												<X size={16} aria-hidden="true" />
											</MorphingDialogClose>

											<div className="mimg">
												{entry.image ? (
													<img
														src={entry.image.src}
														alt={entry.title[locale]}
														width={entry.image.width}
														height={entry.image.height}
														loading="lazy"
													/>
												) : (
													<PlaceholderArt type={entry.type} />
												)}
											</div>

											<div className="mbody">
												<MorphingDialogSubtitle className="mtag">
													<span>{typeLabel}</span>
													<span>{entry.year}</span>
													<span>
														{pad(originalIndex + 1)} / {pad(GALLERY.length)}
													</span>
												</MorphingDialogSubtitle>

												<MorphingDialogTitle className="mcard-title-wrap">
													<h3>{entry.title[locale]}</h3>
												</MorphingDialogTitle>

												<MorphingDialogDescription
													disableLayoutAnimation
													variants={{
														initial: reduce
															? { opacity: 1, y: 0 }
															: { opacity: 0, y: 10 },
														animate: {
															opacity: 1,
															y: 0,
															transition: {
																duration: reduce ? 0 : 0.28,
																ease: EASE,
															},
														},
														exit: reduce
															? { opacity: 1, y: 0 }
															: {
																	opacity: 0,
																	y: 6,
																	transition: { duration: 0.18 },
																},
													}}
												>
													<p className="md">{entry.description[locale]}</p>
													<p className="mmk">{copy.gl_note}</p>

													{entry.link && (
														<div className="mact">
															<a
																className="btn p"
																href={entry.link}
																target="_blank"
																rel="noopener noreferrer"
															>
																<span>{copy.mo}</span>
																<ArrowUpRight size={14} aria-hidden="true" />
															</a>
														</div>
													)}
												</MorphingDialogDescription>
											</div>
										</MorphingDialogContent>
									</MorphingDialogContainer>
								</MorphingDialog>
							</div>
						);
					})}
				</div>
			</div>
		</section>
	);
}
