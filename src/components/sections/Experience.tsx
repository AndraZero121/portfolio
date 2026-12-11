import { FileText } from "lucide-react";
import Reveal from "#/components/motion/Reveal";
import RichText from "#/components/RichText";
import SectionHeader from "#/components/sections/SectionHeader";
import { copyFor, type Locale } from "#/content/copy.ts";
import { EXPERIENCE } from "#/content/experience.ts";
import { getLocale } from "#/paraglide/runtime";

interface RoadmapCopy {
	stage: (num: string) => string;
	currentBadge: string;
}

const ROADMAP_COPY: Record<Locale, RoadmapCopy> = {
	id: {
		stage: (num) => `TAHAP ${num}`,
		currentBadge: "SAAT INI",
	},
	en: {
		stage: (num) => `STAGE ${num}`,
		currentBadge: "CURRENT",
	},
	ja: {
		stage: (num) => `段階 ${num}`,
		currentBadge: "現在",
	},
};

const pad = (value: number) => String(value).padStart(2, "0");

interface RoadmapItemProps {
	stageLabel: string;
	yearLabel: string;
	current?: boolean;
	currentBadge: string;
	org: string;
	title: string;
	descriptionHtml: string;
}

function RoadmapCard({
	stageLabel,
	yearLabel,
	current,
	currentBadge,
	org,
	title,
	descriptionHtml,
}: RoadmapItemProps) {
	return (
		<Reveal className="rm-card">
			<div className="rm-card-meta mono">
				<span className="rm-card-step">{stageLabel}</span>
				<span className="rm-card-year">{yearLabel}</span>
				{current && <span className="rm-now-badge">{currentBadge}</span>}
			</div>
			<p className="rm-org mono">{org}</p>
			<h3>{title}</h3>
			<p className="rm-desc">
				<RichText html={descriptionHtml} />
			</p>
		</Reveal>
	);
}

function RoadmapTime({
	align,
	stageLabel,
	yearLabel,
}: {
	align: "left" | "right";
	stageLabel: string;
	yearLabel: string;
}) {
	return (
		<Reveal className={`rm-time rm-time-${align}`}>
			<span className="rm-time-stage mono">{stageLabel}</span>
			<span className="rm-time-year">{yearLabel}</span>
		</Reveal>
	);
}

export default function Experience() {
	const locale = getLocale() as Locale;
	const copy = copyFor(locale);
	const rmCopy = ROADMAP_COPY[locale] ?? ROADMAP_COPY.en;

	return (
		<section className="sec" id="experience">
			<div className="wrap">
				<SectionHeader index={copy.ex_ix} title={copy.ex_h} kanji="経歴" />

				<div className="rm">
					<div className="rm-spine" aria-hidden="true" />
					<ol className="rm-list">
						{EXPERIENCE.map((item, index) => {
							const isLeft = index % 2 === 0;
							const stageLabel = rmCopy.stage(pad(index + 1));
							const yearLabel = item.year[locale];
							const cardProps: RoadmapItemProps = {
								stageLabel,
								yearLabel,
								current: item.current,
								currentBadge: rmCopy.currentBadge,
								org: item.org,
								title: item.title[locale],
								descriptionHtml: item.description[locale],
							};

							return (
								<li
									key={`${item.year.id}-${item.title.id}`}
									className={`rm-item ${isLeft ? "is-left" : "is-right"}${
										item.current ? " is-now" : ""
									}`}
								>
									<div className="rm-side rm-side-a">
										{isLeft ? (
											<RoadmapCard {...cardProps} />
										) : (
											<RoadmapTime
												align="left"
												stageLabel={stageLabel}
												yearLabel={yearLabel}
											/>
										)}
									</div>

									<div className="rm-node-col" aria-hidden="true">
										<span className="rm-connector" />
										<div className="rm-node mono">{item.marker}</div>
									</div>

									<div className="rm-side rm-side-b">
										{!isLeft ? (
											<RoadmapCard {...cardProps} />
										) : (
											<RoadmapTime
												align="right"
												stageLabel={stageLabel}
												yearLabel={yearLabel}
											/>
										)}
									</div>
								</li>
							);
						})}
					</ol>
				</div>

				<div className="cr rm-cta">
					<a
						className="btn"
						href="/Resume-Diandra-Anursa-Syabandira.pdf"
						target="_blank"
						rel="noopener noreferrer"
					>
						<FileText size={16} strokeWidth={2} aria-hidden="true" />
						<span>{copy.ex_btn}</span>
						<span className="jpl" lang="ja">
							{copy.ex_btnj}
						</span>
					</a>
				</div>
			</div>
		</section>
	);
}
