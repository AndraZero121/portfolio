import Reveal from "#/components/motion/Reveal";

interface SectionHeaderProps {
	index: string;
	title: string;
	kanji: string;
}

export default function SectionHeader({
	index,
	title,
	kanji,
}: SectionHeaderProps) {
	return (
		<Reveal className="sh">
			<div>
				<p className="ix">
					<i aria-hidden="true" />
					<span>{index}</span>
				</p>
				<h2>{title}</h2>
			</div>
			<span className="gk" lang="ja" aria-hidden="true">
				{kanji}
			</span>
		</Reveal>
	);
}
