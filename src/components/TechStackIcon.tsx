import type { CSSProperties } from "react";
import type { TechIcon } from "#/content/stack.ts";

/** Renders a bundled public SVG logo or a monochrome Simple Icons path. */
export default function TechStackIcon({ icon }: { icon: TechIcon }) {
	if (icon.src) {
		if (icon.monochrome) {
			const maskUrl = `url("${icon.src}")`;
			return (
				<span
					className="tech-mask-icon"
					aria-hidden="true"
					style={
						{
							maskImage: maskUrl,
							WebkitMaskImage: maskUrl,
						} as CSSProperties
					}
				/>
			);
		}

		return (
			<img
				src={icon.src}
				alt=""
				aria-hidden="true"
				className={icon.limeTint ? "is-lime-svg" : undefined}
				decoding="async"
			/>
		);
	}

	return (
		<svg viewBox="0 0 24 24" aria-hidden="true">
			<path d={icon.path} fill="currentColor" />
		</svg>
	);
}
