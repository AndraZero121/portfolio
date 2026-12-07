import { ArrowDown } from "lucide-react";
import Reveal from "#/components/motion/Reveal";
import RichText from "#/components/RichText";
import SectionHeader from "#/components/sections/SectionHeader";
import { copyFor, type Locale } from "#/content/copy.ts";
import { getLocale } from "#/paraglide/runtime";

export default function About() {
	const locale = getLocale() as Locale;
	const copy = copyFor(locale);

	const facts = [
		[copy.f1, "Diandra Anursa Syabandira"],
		[copy.f2, "AndraZero121"],
		[copy.f3, "Backend Developer · Infra & DevOps"],
		[copy.f4, "SMK Palapa Semarang, RPL (2024-2026)"],
		[copy.f5, "Novarsity Digital Indonesia"],
	];

	return (
		<section className="sec sec-ab" id="about">
			<div className="wrap">
				<SectionHeader index={copy.ab_ix} title={copy.ab_h} kanji="概要" />

				<div className="ab">
					<Reveal>
						<figure className="ph">
							<img
								src="/aznew.jpg"
								alt="Diandra Anursa Syabandira"
								width={330}
								height={412}
							/>
							<figcaption>
								<span>AndraZero121</span>
								<span lang="ja">裏方</span>
							</figcaption>
						</figure>
					</Reveal>

					<Reveal>
						<h3>
							<RichText html={copy.ab_h3} />
						</h3>
						<p>
							<RichText html={copy.ab_p1} />
						</p>
						<p>
							<RichText html={copy.ab_p2} />
						</p>
						<p>
							<RichText html={copy.ab_p3} />
						</p>
						<dl className="fx">
							{facts.map(([label, value]) => (
								<div key={label}>
									<dt>{label}</dt>
									<dd>{value}</dd>
								</div>
							))}
						</dl>
						<div className="cr">
							<a className="btn" href="#experience">
								<ArrowDown size={16} strokeWidth={2} aria-hidden="true" />
								<span>{copy.ab_btn}</span>
								<span className="jpl" lang="ja">
									{copy.ab_btnj}
								</span>
							</a>
						</div>
					</Reveal>
				</div>
			</div>
		</section>
	);
}
