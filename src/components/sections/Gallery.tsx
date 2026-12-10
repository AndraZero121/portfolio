import {
	ArrowDownAZ,
	ArrowUpDown,
	ArrowUpRight,
	ArrowUpZA,
	BadgeCheck,
	Calendar,
	Check,
	ChevronDown,
	LayoutGrid,
	ListFilter,
	Maximize2,
	Trophy,
	X,
} from "lucide-react";
import { useReducedMotion } from "motion/react";
import {
	useCallback,
	useEffect,
	useId,
	useMemo,
	useRef,
	useState,
} from "react";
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
import useClickOutside from "#/hooks/useClickOutside";
import { EASE } from "#/lib/motion";
import { getLocale } from "#/paraglide/runtime";

type FilterBy = "all" | GalleryType;
type SortBy = "default" | "newest" | "title-asc" | "title-desc";

interface GalleryControlsCopy {
	filterLabel: string;
	sortLabel: string;
	filters: ReadonlyArray<{ key: FilterBy; label: string }>;
	sortOptions: ReadonlyArray<{ key: SortBy; label: string }>;
	typeLabels: Record<GalleryType, string>;
	countText: (shown: number, total: number) => string;
}

const GALLERY_META: Record<Locale, GalleryControlsCopy> = {
	id: {
		filterLabel: "Filter kategori sertifikat dan penghargaan",
		sortLabel: "Urutkan",
		filters: [
			{ key: "all", label: "Semua" },
			{ key: "award", label: "Piagam" },
			{ key: "cert", label: "Sertifikat" },
		],
		sortOptions: [
			{ key: "default", label: "Prioritas" },
			{ key: "newest", label: "Terbaru" },
			{ key: "title-asc", label: "Judul A-Z" },
			{ key: "title-desc", label: "Judul Z-A" },
		],
		typeLabels: {
			award: "Piagam",
			cert: "Sertifikat",
		},
		countText: (shown, total) => `${shown} dari ${total} item`,
	},
	en: {
		filterLabel: "Filter certificates and awards",
		sortLabel: "Sort",
		filters: [
			{ key: "all", label: "All" },
			{ key: "award", label: "Award" },
			{ key: "cert", label: "Certificate" },
		],
		sortOptions: [
			{ key: "default", label: "Featured" },
			{ key: "newest", label: "Newest" },
			{ key: "title-asc", label: "Title A-Z" },
			{ key: "title-desc", label: "Title Z-A" },
		],
		typeLabels: {
			award: "Award",
			cert: "Certificate",
		},
		countText: (shown, total) => `${shown} of ${total} items`,
	},
	ja: {
		filterLabel: "証明書と表彰の絞り込み",
		sortLabel: "並び替え",
		filters: [
			{ key: "all", label: "すべて" },
			{ key: "award", label: "表彰" },
			{ key: "cert", label: "証明書" },
		],
		sortOptions: [
			{ key: "default", label: "おすすめ" },
			{ key: "newest", label: "新しい順" },
			{ key: "title-asc", label: "タイトル A-Z" },
			{ key: "title-desc", label: "タイトル Z-A" },
		],
		typeLabels: {
			award: "表彰",
			cert: "証明書",
		},
		countText: (shown, total) => `${shown} / ${total} 件`,
	},
};

const pad = (value: number) => String(value).padStart(2, "0");

function FilterIcon({ kind }: { kind: FilterBy }) {
	switch (kind) {
		case "all":
			return <LayoutGrid size={14} aria-hidden="true" />;
		case "award":
			return <Trophy size={14} aria-hidden="true" />;
		case "cert":
			return <BadgeCheck size={14} aria-hidden="true" />;
	}
}

function SortIcon({ kind }: { kind: SortBy }) {
	switch (kind) {
		case "default":
			return <ListFilter size={13} aria-hidden="true" />;
		case "newest":
			return <Calendar size={13} aria-hidden="true" />;
		case "title-asc":
			return <ArrowDownAZ size={13} aria-hidden="true" />;
		case "title-desc":
			return <ArrowUpZA size={13} aria-hidden="true" />;
	}
}

export default function Gallery() {
	const locale = getLocale() as Locale;
	const copy = copyFor(locale);
	const meta = GALLERY_META[locale] ?? GALLERY_META.en;
	const [filterBy, setFilterBy] = useState<FilterBy>("all");
	const [sortBy, setSortBy] = useState<SortBy>("default");
	const [sortOpen, setSortOpen] = useState(false);
	const sortRef = useRef<HTMLDivElement>(null);
	const sortTriggerRef = useRef<HTMLButtonElement>(null);
	const sortOptionRefs = useRef<Array<HTMLButtonElement | null>>([]);
	const sortListboxId = useId();
	const reduce = useReducedMotion();

	const closeSort = useCallback(() => setSortOpen(false), []);
	useClickOutside(sortRef, closeSort);

	useEffect(() => {
		if (!sortOpen) return;
		const onKeyDown = (event: KeyboardEvent) => {
			if (event.key === "Escape") {
				event.preventDefault();
				setSortOpen(false);
				sortTriggerRef.current?.focus();
			}
		};
		window.addEventListener("keydown", onKeyDown);
		return () => window.removeEventListener("keydown", onKeyDown);
	}, [sortOpen]);

	const countForFilter = (kind: FilterBy) =>
		kind === "all"
			? GALLERY.length
			: GALLERY.filter((entry) => entry.type === kind).length;

	const sortedEntries = useMemo(() => {
		const indexed = GALLERY.map((item, originalIndex) => ({
			item,
			originalIndex,
		})).filter(({ item }) => filterBy === "all" || item.type === filterBy);

		if (sortBy === "default") return indexed;
		return [...indexed].sort((a, b) => {
			if (sortBy === "newest") {
				if (b.item.year !== a.item.year) return b.item.year - a.item.year;
				return a.originalIndex - b.originalIndex;
			}
			if (sortBy === "title-asc") {
				return a.item.title[locale].localeCompare(b.item.title[locale]);
			}
			return b.item.title[locale].localeCompare(a.item.title[locale]);
		});
	}, [filterBy, sortBy, locale]);

	const activeSortOption =
		meta.sortOptions.find((opt) => opt.key === sortBy) ?? meta.sortOptions[0];

	const handleSortOptionKeyDown = (
		event: React.KeyboardEvent<HTMLButtonElement>,
		idx: number,
	) => {
		const total = meta.sortOptions.length;
		if (event.key === "ArrowDown") {
			event.preventDefault();
			sortOptionRefs.current[(idx + 1) % total]?.focus();
		} else if (event.key === "ArrowUp") {
			event.preventDefault();
			sortOptionRefs.current[(idx - 1 + total) % total]?.focus();
		} else if (event.key === "Home") {
			event.preventDefault();
			sortOptionRefs.current[0]?.focus();
		} else if (event.key === "End") {
			event.preventDefault();
			sortOptionRefs.current[total - 1]?.focus();
		}
	};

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
					<fieldset className="flt gl-filter-group">
						<legend className="sr-only">{meta.filterLabel}</legend>
						{meta.filters.map((opt) => (
							<button
								key={opt.key}
								type="button"
								className="fb gl-filter-btn"
								aria-pressed={filterBy === opt.key}
								onClick={() => setFilterBy(opt.key)}
							>
								<FilterIcon kind={opt.key} />
								<span>{opt.label}</span>
								<span className="gl-filter-count">
									{countForFilter(opt.key)}
								</span>
							</button>
						))}
					</fieldset>

					<div className="gl-toolbar-right">
						<span className="gl-count mono">
							{meta.countText(sortedEntries.length, GALLERY.length)}
						</span>

						<div className="wk-dropdown" ref={sortRef} data-open={sortOpen}>
							<button
								ref={sortTriggerRef}
								type="button"
								className="wk-dropdown-trigger"
								aria-label={meta.sortLabel}
								aria-haspopup="listbox"
								aria-expanded={sortOpen}
								aria-controls={sortListboxId}
								onClick={() => setSortOpen((prev) => !prev)}
							>
								<span className="wk-dropdown-ico" aria-hidden="true">
									<ArrowUpDown size={14} />
								</span>
								<span className="wk-dropdown-text">
									{meta.sortLabel}: {activeSortOption.label}
								</span>
								<ChevronDown
									size={14}
									className="wk-dropdown-chev"
									aria-hidden="true"
								/>
							</button>

							{sortOpen && (
								<div
									id={sortListboxId}
									role="listbox"
									aria-label={meta.sortLabel}
									className="wk-dropdown-menu"
								>
									{meta.sortOptions.map((opt, idx) => {
										const selected = opt.key === sortBy;
										return (
											<button
												key={opt.key}
												ref={(el) => {
													sortOptionRefs.current[idx] = el;
												}}
												type="button"
												role="option"
												aria-selected={selected}
												className="wk-dropdown-option"
												onKeyDown={(event) =>
													handleSortOptionKeyDown(event, idx)
												}
												onClick={() => {
													setSortBy(opt.key);
													setSortOpen(false);
													sortTriggerRef.current?.focus();
												}}
											>
												<span className="gl-sort-opt-label">
													<SortIcon kind={opt.key} />
													<span>{opt.label}</span>
												</span>
												<span className="wk-dropdown-opt-meta">
													{selected && <Check size={13} aria-hidden="true" />}
												</span>
											</button>
										);
									})}
								</div>
							)}
						</div>
					</div>
				</div>

				<div className="bento" data-count={sortedEntries.length}>
					{sortedEntries.map(({ item: entry, originalIndex }, index) => {
						const typeLabel = meta.typeLabels[entry.type];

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
											<img
												src={entry.image.src}
												alt={entry.title[locale]}
												width={entry.image.width}
												height={entry.image.height}
												loading="lazy"
											/>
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
												<img
													src={entry.image.src}
													alt={entry.title[locale]}
													width={entry.image.width}
													height={entry.image.height}
													loading="lazy"
												/>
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
