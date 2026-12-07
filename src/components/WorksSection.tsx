import { useEffect, useMemo, useState } from "react";
import Reveal from "#/components/motion/Reveal";
import SectionHeader from "#/components/sections/SectionHeader";
import { copyFor, type Locale } from "#/content/copy.ts";
import { getLocale } from "#/paraglide/runtime";
import { DEFAULT_WORKS, getWorksFn, type WorkRepo } from "#/server/works";

type Filter = "all" | "AndraZero121" | "untrustnova";
type Status = "loading" | "ready" | "error";

const pad = (value: number) => String(value).padStart(2, "0");

export default function WorksSection() {
	const locale = getLocale() as Locale;
	const copy = copyFor(locale);
	const [works, setWorks] = useState<WorkRepo[]>(DEFAULT_WORKS);
	const [filter, setFilter] = useState<Filter>("all");
	const [status, setStatus] = useState<Status>("loading");
	const [attempt, setAttempt] = useState(0);

	useEffect(() => {
		void attempt;
		let active = true;
		setStatus("loading");
		getWorksFn()
			.then((data) => {
				if (!active) return;
				setWorks(data);
				setStatus("ready");
			})
			.catch(() => {
				if (active) setStatus("error");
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

				{status === "loading" && (
					<p className="mono text-sm text-mute py-8">Memuat karya...</p>
				)}

				{status === "error" && (
					<div className="mono text-sm text-mute py-8 flex flex-wrap gap-4 items-center">
						<span>
							Karya tidak dapat dimuat. Periksa koneksi, lalu coba lagi.
						</span>
						<button
							className="btn"
							type="button"
							onClick={() => setAttempt((n) => n + 1)}
						>
							Coba lagi
						</button>
					</div>
				)}

				{status === "ready" && visible.length === 0 && (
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
				)}

				{status === "ready" && visible.length > 0 && (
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
												GitHub ↗
											</a>
											{work.liveUrl && (
												<a
													href={work.liveUrl}
													target="_blank"
													rel="noopener noreferrer"
												>
													Live ↗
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
