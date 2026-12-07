import { motion, useReducedMotion } from "motion/react";

export default function Hanko({ className = "" }: { className?: string }) {
	const reduce = useReducedMotion();

	return (
		<motion.span
			className={`hanko ${className}`}
			aria-hidden="true"
			initial={
				reduce
					? { opacity: 1, scale: 1, rotate: -7 }
					: { opacity: 0, scale: 2, rotate: -24 }
			}
			animate={{ opacity: 1, scale: 1, rotate: -7 }}
			transition={{ duration: reduce ? 0 : 0.45, delay: reduce ? 0 : 1.65 }}
		>
			零
		</motion.span>
	);
}
