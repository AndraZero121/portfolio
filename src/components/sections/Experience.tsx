import { FileText } from "lucide-react";
import Reveal from "#/components/motion/Reveal";
import RichText from "#/components/RichText";
import SectionHeader from "#/components/sections/SectionHeader";
import { copyFor, type Locale } from "#/content/copy.ts";
import { EXPERIENCE } from "#/content/experience.ts";
import { getLocale } from "#/paraglide/runtime";

export default function Experience() {
	const locale = getLocale() as Locale;
	const copy = copyFor(locale);

	return (
		<section className="sec" id="experience">
			<div className="wrap">
				<SectionHeader index={copy.ex_ix} title={copy.ex_h} kanji="経歴" />
				<div className="ex">
					{EXPERIENCE.map((item) => (
						<Reveal
							className={`exr${item.current ? " now" : ""}`}
							key={`${item.year.id}-${item.title.id}`}
						>
							<div className="y">{item.year[locale]}</div>
							<div className="mk" aria-hidden="true">
								{item.marker}
							</div>
							<div>
								<p className="og">{item.org}</p>
								<h3>{item.title[locale]}</h3>
								<p>
									<RichText html={item.description[locale]} />
								</p>
							</div>
						</Reveal>
					))}
				</div>
				<div className="cr">
					<a
						className="btn"
						href="https://andrazero121.vercel.app/cv.pdf"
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
