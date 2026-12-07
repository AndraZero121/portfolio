import { motion, useReducedMotion } from "motion/react";

export default function Enso() {
	const reduce = useReducedMotion();

	return (
		<div className="enso" aria-hidden="true">
			<motion.svg viewBox="0 0 600 600" initial={false}>
				<motion.path
					className="a"
					pathLength="1"
					d="M108 139A250 250 0 1 1 54 257"
					initial={{ strokeDashoffset: reduce ? 0 : 1 }}
					animate={{ strokeDashoffset: 0 }}
					transition={{ duration: reduce ? 0 : 2.4, ease: [0.65, 0, 0.35, 1] }}
				/>
				<motion.path
					className="b"
					pathLength="1"
					d="M122 124A262 262 0 1 1 50 272"
					initial={{ strokeDashoffset: reduce ? 0 : 1 }}
					animate={{ strokeDashoffset: 0 }}
					transition={{
						duration: reduce ? 0 : 2.8,
						delay: reduce ? 0 : 0.25,
						ease: [0.65, 0, 0.35, 1],
					}}
				/>
			</motion.svg>
		</div>
	);
}
