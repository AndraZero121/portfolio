import { useEffect, useRef, useState } from "react";
import Reveal from "#/components/motion/Reveal";
import SectionHeader from "#/components/sections/SectionHeader";
import { copyFor, type Locale } from "#/content/copy.ts";
import { getLocale } from "#/paraglide/runtime";
import Footer from "../Footer"

const EMAIL = "diandraanursasyabandira@proton.me";

const SOCIALS = [
	["GitHub", "github.com/AndraZero121", "https://github.com/AndraZero121"],
	["Instagram", "@notonlyandra", "https://instagram.com/notonlyandra"],
	["Facebook", "Shiroyasha Kuroko", "https://facebook.com/profile.php?id=61596337176226"],
	["X", "Nova Hoshizora", "https://x.com/novarsitydigiind"],
	["YouTube", "@AndraZero121", "https://youtube.com/@AndraZero121"],
] as const;

export default function Contact() {
	const locale = getLocale() as Locale;
	const copy = copyFor(locale);
	const [copied, setCopied] = useState(false);
	const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

	useEffect(
		() => () => {
			if (timerRef.current) clearTimeout(timerRef.current);
		},
		[],
	);

	const copyEmail = async () => {
		try {
			await navigator.clipboard.writeText(EMAIL);
			setCopied(true);
		} catch {
			setCopied(false);
		}
		if (timerRef.current) clearTimeout(timerRef.current);
		timerRef.current = setTimeout(() => setCopied(false), 1800);
	};

	return (
		<section className="sec" id="contact">
			<div className="wrap">
				<SectionHeader index={copy.ct_ix} title={copy.ct_h} kanji="連絡" />

				<Reveal>
					<a className="ct-big" href={`mailto:${EMAIL}`}>
						{EMAIL}
					</a>
					<div className="cr">
						<button className="btn p" type="button" onClick={copyEmail}>
							{copied ? copy.cp_ok : copy.cp}
							<span className="jpl" lang="ja">
								{copy.cpj}
							</span>
						</button>
						<a
							className="btn"
							href="https://andrazero121.my.id/cv.pdf"
							target="_blank"
							rel="noopener noreferrer"
						>
							<span>{copy.dl}</span>
							<span className="jpl" lang="ja">
								{copy.dlj}
							</span>
						</a>
					</div>
				</Reveal>

				<Reveal className="so">
					{SOCIALS.map(([name, handle, url]) => (
						<a href={url} target="_blank" rel="noopener noreferrer" key={name}>
							<b>{name}</b>
							<span>{handle}</span>
							<i aria-hidden="true">↗</i>
						</a>
					))}
				</Reveal>
				<Footer />
			</div>
		</section>
	);
}
