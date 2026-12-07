import { motion, type Transition, type Variants } from "motion/react";
import type { ReactNode } from "react";
import { reveal } from "#/lib/motion";

interface RevealProps {
	children: ReactNode;
	className?: string;
	delay?: number;
}

export default function Reveal({
	children,
	className,
	delay = 0,
}: RevealProps) {
	const base = reveal.show as {
		opacity: number;
		y: number;
		transition: Transition;
	};
	const variants: Variants = {
		hidden: reveal.hidden,
		show: {
			...base,
			transition: delay ? { ...base.transition, delay } : base.transition,
		},
	};

	return (
		<motion.div
			className={className}
			variants={variants}
			initial="hidden"
			whileInView="show"
			viewport={{ once: true, margin: "-10%" }}
		>
			{children}
		</motion.div>
	);
}
