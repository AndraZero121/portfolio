import type { CSSProperties } from "react";
import Reveal from "#/components/motion/Reveal";
import SectionHeader from "#/components/sections/SectionHeader";
import { copyFor, type Locale } from "#/content/copy.ts";
import { iconFor, STACK } from "#/content/stack.ts";
import { getLocale } from "#/paraglide/runtime";

function Chip({ name, primary }: { name: string; primary: boolean }) {
	const icon = iconFor(name);
	const chipStyle = icon
		? ({
				"--brand-on-dark": icon.onDark,
				"--brand-on-light": icon.onLight,
			} as CSSProperties)
		: undefined;

	return (
		<span className={`chip${primary ? "" : " m2"}`} style={chipStyle}>
			{icon && (
				<svg viewBox="0 0 24 24" aria-hidden="true">
					<path d={icon.path} fill="currentColor" />
				</svg>
			)}
			<span>{name}</span>
		</span>
	);
}

export default function TechStackSection() {
	const locale = getLocale() as Locale;
	const copy = copyFor(locale);

	return (
		<section className="sec" id="stack">
			<div className="wrap">
				<SectionHeader index={copy.sk_ix} title={copy.sk_h} kanji="技術" />

				{STACK.map((category) => (
					<Reveal className="sk" key={category.name.en}>
						<div>
							<h3>{category.name[locale]}</h3>
							<p className="j2" lang="ja">
								{locale === "ja" ? category.name.en : category.secondary}
							</p>
							<p className="ct">
								{category.primary.length + category.other.length} {copy.tools}
							</p>
						</div>
						<div className="chips">
							{category.primary.map((name) => (
								<Chip name={name} primary key={name} />
							))}
							{category.other.map((name) => (
								<Chip name={name} primary={false} key={name} />
							))}
						</div>
					</Reveal>
				))}
			</div>
		</section>
	);
}
