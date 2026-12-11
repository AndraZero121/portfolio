import {
	ArrowUpRight,
	Check,
	ChevronDown,
	ChevronUp,
	Code2,
	ExternalLink,
	Search,
	X,
} from "lucide-react";
import {
	useCallback,
	useEffect,
	useId,
	useMemo,
	useRef,
	useState,
} from "react";
import { siGithub } from "simple-icons";
import Reveal from "#/components/motion/Reveal";
import SectionHeader from "#/components/sections/SectionHeader";
import TechStackIcon from "#/components/TechStackIcon";
import { copyFor, type Locale } from "#/content/copy.ts";
import { iconCssVars, iconFor } from "#/content/stack.ts";
import useClickOutside from "#/hooks/useClickOutside";
import { getLocale } from "#/paraglide/runtime";
import { DEFAULT_WORKS, getWorksFn, type WorkRepo } from "#/server/works";

type OwnerFilter = "all" | "AndraZero121" | "untrustnova";

interface WorksCopy {
	ownerFilterLabel: string;
	languageFilterLabel: string;
	allOwners: string;
	allLanguages: string;
	searchLabel: string;
	searchPlaceholder: string;
	clearSearch: string;
	retryGithub: string;
	emptyMessage: string;
	resetFilters: string;
	imagePlaceholder: string;
	resultsCount: (shown: number, total: number) => string;
	seeMoreProjects: (remaining: number) => string;
	showLessProjects: string;
	repoPrompt: string;
}

const WORKS_COPY: Record<Locale, WorksCopy> = {
	id: {
		ownerFilterLabel: "Filter akun GitHub",
		languageFilterLabel: "Filter bahasa pemrograman",
		allOwners: "Semua Akun",
		allLanguages: "Semua Bahasa",
		searchLabel: "Cari proyek berdasarkan judul atau deskripsi",
		searchPlaceholder: "Cari judul atau deskripsi proyek...",
		clearSearch: "Hapus pencarian",
		retryGithub: "Muat ulang GitHub",
		emptyMessage:
			"Tidak ada proyek yang cocok dengan filter atau pencarian ini.",
		resetFilters: "Reset filter",
		imagePlaceholder: "PLACEHOLDER GAMBAR",
		resultsCount: (shown, total) => `${shown} dari ${total} proyek`,
		seeMoreProjects: (remaining) => `See More Project (${remaining})`,
		showLessProjects: "Tampilkan Lebih Sedikit",
		repoPrompt: "Ingin melihat lebih banyak proyek? Kunjungi repositori kami.",
	},
	en: {
		ownerFilterLabel: "Filter by GitHub account",
		languageFilterLabel: "Filter by programming language",
		allOwners: "All Accounts",
		allLanguages: "All Languages",
		searchLabel: "Search projects by title or description",
		searchPlaceholder: "Search project title or description...",
		clearSearch: "Clear search",
		retryGithub: "Reload GitHub",
		emptyMessage: "No projects match the active filter or search.",
		resetFilters: "Reset filters",
		imagePlaceholder: "IMAGE PLACEHOLDER",
		resultsCount: (shown, total) => `${shown} of ${total} projects`,
		seeMoreProjects: (remaining) => `See More Project (${remaining})`,
		showLessProjects: "Show Less",
		repoPrompt: "Want to see more projects? Take a look at our repository.",
	},
	ja: {
		ownerFilterLabel: "GitHubアカウントで絞り込み",
		languageFilterLabel: "プログラミング言語で絞り込み",
		allOwners: "すべて",
		allLanguages: "すべての言語",
		searchLabel: "タイトルや説明でプロジェクトを検索",
		searchPlaceholder: "タイトル・説明で検索...",
		clearSearch: "検索をクリア",
		retryGithub: "GitHubを再読み込み",
		emptyMessage: "条件に一致するプロジェクトが見つかりませんでした。",
		resetFilters: "フィルタをリセット",
		imagePlaceholder: "画像プレースホルダー",
		resultsCount: (shown, total) => `${shown} / ${total} 件`,
		seeMoreProjects: (remaining) => `他のプロジェクトを見る (${remaining})`,
		showLessProjects: "折りたたむ",
		repoPrompt: "さらにプロジェクトを見たい場合は、リポジトリをご覧ください。",
	},
};

const pad = (value: number) => String(value).padStart(2, "0");

function GithubBadgeIcon({ className }: { className?: string }) {
	return (
		<svg
			viewBox="0 0 24 24"
			className={className ?? "wk-link-ico"}
			aria-hidden="true"
		>
			<path d={siGithub.path} fill="currentColor" />
		</svg>
	);
}

function TechStackPill({ name }: { name: string }) {
	const icon = iconFor(name);
	return (
		<span className="wk-stack-pill" style={iconCssVars(icon)}>
			{icon ? (
				<TechStackIcon icon={icon} />
			) : (
				<Code2 size={12} aria-hidden="true" />
			)}
			<span>{name}</span>
		</span>
	);
}

function ProjectImagePlaceholder({
	index,
	label,
}: {
	index: number;
	label: string;
}) {
	return (
		<div className="wk-placeholder">
			<svg
				viewBox="0 0 400 250"
				preserveAspectRatio="xMidYMid slice"
				aria-hidden="true"
			>
				<rect
					x="20"
					y="20"
					width="360"
					height="210"
					fill="var(--paper)"
					fillOpacity="0.82"
					stroke="currentColor"
					strokeOpacity="0.34"
				/>
				<path
					d="M20 50h360"
					fill="none"
					stroke="currentColor"
					strokeOpacity="0.22"
				/>
				<circle cx="38" cy="35" r="3.5" fill="currentColor" fillOpacity="0.4" />
				<circle
					cx="52"
					cy="35"
					r="3.5"
					fill="currentColor"
					fillOpacity="0.25"
				/>
				<circle
					cx="66"
					cy="35"
					r="3.5"
					fill="currentColor"
					fillOpacity="0.16"
				/>
				<path
					d="M20 50l360 180M380 50L20 230"
					fill="none"
					stroke="currentColor"
					strokeOpacity="0.09"
				/>
				<rect
					x="42"
					y="74"
					width="148"
					height="12"
					fill="currentColor"
					fillOpacity="0.65"
				/>
				<rect
					x="42"
					y="98"
					width="218"
					height="7"
					fill="currentColor"
					fillOpacity="0.18"
				/>
				<rect
					x="42"
					y="114"
					width="176"
					height="7"
					fill="currentColor"
					fillOpacity="0.18"
				/>
				<rect
					x="42"
					y="146"
					width="96"
					height="62"
					fill="none"
					stroke="currentColor"
					strokeOpacity="0.28"
				/>
				<rect
					x="152"
					y="146"
					width="96"
					height="62"
					fill="none"
					stroke="currentColor"
					strokeOpacity="0.28"
				/>
				<rect
					x="262"
					y="146"
					width="96"
					height="62"
					fill="none"
					stroke="currentColor"
					strokeOpacity="0.28"
				/>
			</svg>
			<div className="wk-placeholder-tag">
				<span className="wk-placeholder-idx">{pad(index + 1)}</span>
				<span>{label}</span>
			</div>
		</div>
	);
}

interface DropdownOption<T extends string> {
	value: T;
	label: string;
	count: number;
}

interface WorksDropdownProps<T extends string> {
	icon: React.ReactNode;
	ariaLabel: string;
	options: ReadonlyArray<DropdownOption<T>>;
	value: T;
	onChange: (value: T) => void;
}

function WorksDropdown<T extends string>({
	icon,
	ariaLabel,
	options,
	value,
	onChange,
}: WorksDropdownProps<T>) {
	const [open, setOpen] = useState(false);
	const containerRef = useRef<HTMLDivElement>(null);
	const triggerRef = useRef<HTMLButtonElement>(null);
	const optionRefs = useRef<Array<HTMLButtonElement | null>>([]);
	const listboxId = useId();

	const close = useCallback(() => setOpen(false), []);
	useClickOutside(containerRef, close);

	useEffect(() => {
		if (!open) return;
		const onKeyDown = (event: KeyboardEvent) => {
			if (event.key === "Escape") {
				event.preventDefault();
				setOpen(false);
				triggerRef.current?.focus();
			}
		};
		window.addEventListener("keydown", onKeyDown);
		return () => window.removeEventListener("keydown", onKeyDown);
	}, [open]);

	const activeOption = options.find((opt) => opt.value === value) ?? options[0];

	const handleOptionKeyDown = (
		event: React.KeyboardEvent<HTMLButtonElement>,
		idx: number,
	) => {
		if (event.key === "ArrowDown") {
			event.preventDefault();
			optionRefs.current[(idx + 1) % options.length]?.focus();
		} else if (event.key === "ArrowUp") {
			event.preventDefault();
			optionRefs.current[(idx - 1 + options.length) % options.length]?.focus();
		} else if (event.key === "Home") {
			event.preventDefault();
			optionRefs.current[0]?.focus();
		} else if (event.key === "End") {
			event.preventDefault();
			optionRefs.current[options.length - 1]?.focus();
		}
	};

	const handleTriggerKeyDown = (
		event: React.KeyboardEvent<HTMLButtonElement>,
	) => {
		if (event.key === "ArrowDown" || event.key === "ArrowUp") {
			event.preventDefault();
			setOpen(true);
			requestAnimationFrame(() => {
				const selectedIdx = Math.max(
					0,
					options.findIndex((opt) => opt.value === value),
				);
				optionRefs.current[selectedIdx]?.focus();
			});
		}
	};

	return (
		<div className="wk-dropdown" ref={containerRef} data-open={open}>
			<button
				ref={triggerRef}
				type="button"
				className="wk-dropdown-trigger"
				aria-label={ariaLabel}
				aria-haspopup="listbox"
				aria-expanded={open}
				aria-controls={listboxId}
				onClick={() => setOpen((prev) => !prev)}
				onKeyDown={handleTriggerKeyDown}
			>
				<span className="wk-dropdown-ico" aria-hidden="true">
					{icon}
				</span>
				<span className="wk-dropdown-text">
					{activeOption ? `${activeOption.label} · ${activeOption.count}` : ""}
				</span>
				<ChevronDown
					size={14}
					className="wk-dropdown-chev"
					aria-hidden="true"
				/>
			</button>

			{open && (
				<div
					id={listboxId}
					role="listbox"
					aria-label={ariaLabel}
					className="wk-dropdown-menu"
				>
					{options.map((opt, idx) => {
						const selected = opt.value === value;
						return (
							<button
								key={opt.value}
								ref={(el) => {
									optionRefs.current[idx] = el;
								}}
								type="button"
								role="option"
								aria-selected={selected}
								className="wk-dropdown-option"
								onKeyDown={(event) => handleOptionKeyDown(event, idx)}
								onClick={() => {
									onChange(opt.value);
									setOpen(false);
									triggerRef.current?.focus();
								}}
							>
								<span className="wk-dropdown-opt-label">{opt.label}</span>
								<span className="wk-dropdown-opt-meta">
									<span>{opt.count}</span>
									{selected && <Check size={13} aria-hidden="true" />}
								</span>
							</button>
						);
					})}
				</div>
			)}
		</div>
	);
}

export default function WorksSection() {
	const locale = getLocale() as Locale;
	const copy = copyFor(locale);
	const wCopy = WORKS_COPY[locale] ?? WORKS_COPY.en;
	const searchId = useId();
	const [works, setWorks] = useState<WorkRepo[]>(DEFAULT_WORKS);
	const [ownerFilter, setOwnerFilter] = useState<OwnerFilter>("all");
	const [languageFilter, setLanguageFilter] = useState<string>("all");
	const [searchQuery, setSearchQuery] = useState("");
	const [showAllProjects, setShowAllProjects] = useState(false);
	const [attempt, setAttempt] = useState(0);
	const [fetchError, setFetchError] = useState(false);

	useEffect(() => {
		void attempt;
		let active = true;
		setFetchError(false);
		getWorksFn()
			.then((data) => {
				if (!active || !Array.isArray(data) || data.length === 0) return;
				setWorks(data);
			})
			.catch(() => {
				if (active) setFetchError(true);
			});
		return () => {
			active = false;
		};
	}, [attempt]);

	const ownerOptions = useMemo<DropdownOption<OwnerFilter>[]>(() => {
		const countOwner = (owner: OwnerFilter) =>
			owner === "all"
				? works.length
				: works.filter((work) => work.owner === owner).length;
		return [
			{ value: "all", label: wCopy.allOwners, count: countOwner("all") },
			{
				value: "AndraZero121",
				label: copy.byAndra,
				count: countOwner("AndraZero121"),
			},
			{
				value: "untrustnova",
				label: copy.byNova,
				count: countOwner("untrustnova"),
			},
		];
	}, [works, wCopy.allOwners, copy.byAndra, copy.byNova]);

	const languageOptions = useMemo<DropdownOption<string>[]>(() => {
		const counts = new Map<string, number>();
		for (const work of works) {
			if (!work.language) continue;
			counts.set(work.language, (counts.get(work.language) ?? 0) + 1);
		}
		const langs = Array.from(counts.entries())
			.sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
			.map(([lang, count]) => ({
				value: lang,
				label: lang,
				count,
			}));
		return [
			{ value: "all", label: wCopy.allLanguages, count: works.length },
			...langs,
		];
	}, [works, wCopy.allLanguages]);

	const visible = useMemo(() => {
		const query = searchQuery.trim().toLowerCase();
		return works.filter((work) => {
			if (ownerFilter !== "all" && work.owner !== ownerFilter) return false;
			if (languageFilter !== "all" && work.language !== languageFilter)
				return false;
			if (query) {
				const inTitle = work.title.toLowerCase().includes(query);
				const inJp = work.jpTitle.toLowerCase().includes(query);
				const inDesc = work.description.toLowerCase().includes(query);
				if (!inTitle && !inJp && !inDesc) return false;
			}
			return true;
		});
	}, [works, ownerFilter, languageFilter, searchQuery]);

	const hasActiveFilters =
		ownerFilter !== "all" ||
		languageFilter !== "all" ||
		searchQuery.trim().length > 0;

	const canExpandMore = visible.length > 3;
	const displayedWorks =
		showAllProjects || !canExpandMore ? visible : visible.slice(0, 3);
	const remainingCount = Math.max(0, visible.length - displayedWorks.length);

	const resetFilters = () => {
		setOwnerFilter("all");
		setLanguageFilter("all");
		setSearchQuery("");
	};

	const handleSearchKeyDown = (
		event: React.KeyboardEvent<HTMLInputElement>,
	) => {
		if (event.nativeEvent.isComposing || event.keyCode === 229) return;
		if (event.key === "Escape" && searchQuery.length > 0) {
			event.preventDefault();
			setSearchQuery("");
		} else if (event.key === "Enter") {
			event.preventDefault();
		}
	};

	return (
		<section className="sec" id="works">
			<div className="wrap">
				<SectionHeader index={copy.wk_ix} title={copy.wk_h} kanji="実績" />

				<div className="wk-toolbar">
					<div className="wk-search-wrap">
						<label htmlFor={searchId} className="sr-only">
							{wCopy.searchLabel}
						</label>
						<Search size={15} className="wk-search-ico" aria-hidden="true" />
						<input
							id={searchId}
							type="text"
							value={searchQuery}
							onChange={(event) => setSearchQuery(event.target.value)}
							onKeyDown={handleSearchKeyDown}
							placeholder={wCopy.searchPlaceholder}
							className="wk-search-input"
							autoComplete="off"
							spellCheck={false}
						/>
						{searchQuery.length > 0 && (
							<button
								type="button"
								className="wk-search-clear"
								aria-label={wCopy.clearSearch}
								onClick={() => setSearchQuery("")}
							>
								<X size={14} aria-hidden="true" />
							</button>
						)}
					</div>

					<div className="wk-filters">
						<WorksDropdown
							icon={<GithubBadgeIcon className="wk-dropdown-svg" />}
							ariaLabel={wCopy.ownerFilterLabel}
							options={ownerOptions}
							value={ownerFilter}
							onChange={setOwnerFilter}
						/>

						<WorksDropdown
							icon={<Code2 size={14} />}
							ariaLabel={wCopy.languageFilterLabel}
							options={languageOptions}
							value={languageFilter}
							onChange={setLanguageFilter}
						/>

						{fetchError && (
							<button
								className="btn wk-retry-btn"
								type="button"
								onClick={() => setAttempt((n) => n + 1)}
							>
								{wCopy.retryGithub}
							</button>
						)}
					</div>
				</div>

				<div className="wk-status mono">
					<span>
						{wCopy.resultsCount(displayedWorks.length, visible.length)}
					</span>
					{hasActiveFilters && (
						<button
							type="button"
							className="wk-reset-link"
							onClick={resetFilters}
						>
							{wCopy.resetFilters}
						</button>
					)}
				</div>

				{visible.length === 0 ? (
					<div className="wk-empty">
						<p className="mono text-sm text-mute">{wCopy.emptyMessage}</p>
						<button className="btn" type="button" onClick={resetFilters}>
							{wCopy.resetFilters}
						</button>
					</div>
				) : (
					<>
						<div className="wk-grid">
							{displayedWorks.map((work, index) => {
								const year = Number.parseInt(work.updatedAt.slice(0, 4), 10);
								return (
									<Reveal className="wk-card" key={work.id}>
										<div className="wk-media">
											{work.image ? (
												<img
													src={work.image}
													alt={work.title}
													width={640}
													height={400}
													loading="lazy"
													decoding="async"
												/>
											) : (
												<ProjectImagePlaceholder
													index={index}
													label={wCopy.imagePlaceholder}
												/>
											)}
										</div>

										<div className="wk-card-content">
											<div className="wk-card-meta mono">
												<span>@{work.owner}</span>
												<span>
													{work.language}
													{Number.isNaN(year) ? "" : ` · ${year}`}
												</span>
											</div>

											<div className="wk-head">
												<h3>{work.title}</h3>
												<p className="jt" lang="ja">
													{work.jpTitle}
												</p>
											</div>

											<p className="ds">{work.description}</p>

											{work.techStack.length > 0 && (
												<div className="wk-stacks">
													{work.techStack.map((tech) => (
														<TechStackPill key={tech} name={tech} />
													))}
												</div>
											)}

											{work.topics.length > 0 && (
												<div className="tp">
													{work.topics.map((topic) => (
														<span key={topic}>#{topic}</span>
													))}
												</div>
											)}

											<div className="wk-links">
												<a
													href={work.githubUrl}
													target="_blank"
													rel="noopener noreferrer"
												>
													<GithubBadgeIcon />
													<span>GitHub</span>
													<span aria-hidden="true">↗</span>
												</a>
												{work.liveUrl && (
													<a
														href={work.liveUrl}
														target="_blank"
														rel="noopener noreferrer"
													>
														<ExternalLink
															size={13}
															className="wk-link-ico"
															aria-hidden="true"
														/>
														<span>Live</span>
														<span aria-hidden="true">↗</span>
													</a>
												)}
											</div>
										</div>
									</Reveal>
								);
							})}
						</div>

						{canExpandMore && (
							<div className="wk-more-wrap">
								<button
									type="button"
									className="btn wk-more-btn"
									aria-expanded={showAllProjects}
									onClick={() => setShowAllProjects((prev) => !prev)}
								>
									<span>
										{showAllProjects
											? wCopy.showLessProjects
											: wCopy.seeMoreProjects(remainingCount)}
									</span>
									{showAllProjects ? (
										<ChevronUp size={16} aria-hidden="true" />
									) : (
										<ChevronDown size={16} aria-hidden="true" />
									)}
								</button>
							</div>
						)}
					</>
				)}

				<div className="wk-repo-cta">
					<p className="wk-repo-copy">{wCopy.repoPrompt}</p>
					<div className="wk-repo-actions">
						<a
							className="btn wk-repo-btn"
							href="https://github.com/AndraZero121"
							target="_blank"
							rel="noopener noreferrer"
						>
							<GithubBadgeIcon className="wk-repo-ico" />
							<span>AndraZero121</span>
							<ArrowUpRight size={15} aria-hidden="true" />
						</a>
						<a
							className="btn wk-repo-btn"
							href="https://github.com/untrustnova"
							target="_blank"
							rel="noopener noreferrer"
						>
							<GithubBadgeIcon className="wk-repo-ico" />
							<span>Novarsity</span>
							<ArrowUpRight size={15} aria-hidden="true" />
						</a>
					</div>
				</div>
			</div>
		</section>
	);
}
