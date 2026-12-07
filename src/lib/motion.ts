import type { Variants } from "motion/react";

export const EASE = [0.22, 1, 0.36, 1] as const;

export const reveal: Variants = {
	hidden: { opacity: 0, y: 14 },
	show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: EASE } },
};

export function stagger(gap = 0.08, delay = 0): Variants {
	return {
		hidden: {},
		show: {
			transition:
				delay > 0
					? { staggerChildren: gap, delayChildren: delay }
					: { staggerChildren: gap },
		},
	};
}
