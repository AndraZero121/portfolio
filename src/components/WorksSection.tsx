import { Code2, ExternalLink } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { siGithub } from "simple-icons";
import Reveal from "#/components/motion/Reveal";
import SectionHeader from "#/components/sections/SectionHeader";
import { copyFor, type Locale } from "#/content/copy.ts";
import { iconFor } from "#/content/stack.ts";
import { getLocale } from "#/paraglide/runtime";
import { DEFAULT_WORKS, getWorksFn, type WorkRepo } from "#/server/works";

type Filter = "all" | "AndraZero121" | "untrustnova";

const pad = (value: number) => String(value).padStart(2, "0");

function GithubBadgeIcon() {
	return (
		<svg viewBox="0 0 24 24" className="wk-link-ico" aria-hidden="true">
			<path d={siGithub.path} fill="currentColor" />
		</svg>
	);
}

function TechStackPill({ name }: { name: string }) {
	const icon = iconFor(name);
	return (
		<span className="wk-stack-pill">
			{icon ? (
				<svg viewBox="0 0 24 24" aria-hidden="true">
					<path d={icon.path} fill="currentColor" />
				</svg>
			) : (
				<Code2 size={12} aria-hidden="true" />
			)}
			<span>{name}</span>
		</span>
	);
}

export default function WorksSection() {
	const locale = getLocale() as Locale;
	const copy = copyFor(locale);
	const [works, setWorks] = useState<WorkRepo[]>(DEFAULT_WORKS);
	const [filter, setFilter] = useState<Filter>("all");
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

	const visible = useMemo(
		() => works.filter((work) => filter === "all" || work.owner === filter),
		[works, filter],
	);

	const count = (value: Filter) =>
		value === "all"
			? works.length
			: works.filter((work) => work.owner === value).length;

	const filters: Array<[Filter, string]> = [
		["all", copy.all],
		["AndraZero121", copy.byAndra],
		["untrustnova", copy.byNova],
	];

	return (
		<section className="sec" id="works">
			<div className="wrap">
				<SectionHeader index={copy.wk_ix} title={copy.wk_h} kanji="実績" />

				<div className="wk-toolbar">
					<fieldset className="flt">
						<legend className="sr-only">{copy.wk_h}</legend>
						{filters.map(([value, label]) => (
							<button
								className="fb"
								key={value}
								type="button"
								aria-pressed={filter === value}
								onClick={() => setFilter(value)}
							>
								{label} · {count(value)}
							</button>
						))}
					</fieldset>

					{fetchError && (
						<button
							className="btn wk-retry-btn"
							type="button"
							onClick={() => setAttempt((n) => n + 1)}
						>
							Muat ulang GitHub
						</button>
					)}
				</div>

				{visible.length === 0 ? (
					<div className="mono text-sm text-mute py-8 flex flex-wrap gap-4 items-center">
						<span>Belum ada karya untuk filter ini.</span>
						<button
							className="btn"
							type="button"
							onClick={() => setFilter("all")}
						>
							{copy.all}
						</button>
					</div>
				) : (
					<div className="wl">
						{visible.map((work, index) => {
							const year = Number.parseInt(work.updatedAt.slice(0, 4), 10);
							return (
								<Reveal className="wk" key={work.id}>
									<div className="n">{pad(index + 1)}</div>
									<div className="wk-head">
										<h3>{work.title}</h3>
										<p className="jt" lang="ja">
											{work.jpTitle}
										</p>
									</div>
									<div className="wk-body">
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
									</div>
									<div className="mt">
										<div className="wk-meta">
											<span>
												{work.language}
												{Number.isNaN(year) ? "" : ` · ${year}`}
											</span>
											<span>@{work.owner}</span>
										</div>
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
				)}
			</div>
		</section>
	);
}
