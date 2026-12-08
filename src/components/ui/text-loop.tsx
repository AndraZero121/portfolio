"use client";
import {
	AnimatePresence,
	type AnimatePresenceProps,
	motion,
	type Transition,
	useReducedMotion,
	type Variants,
} from "motion/react";
import { Children, useEffect, useState } from "react";
import { cn } from "#/lib/utils.ts";

export type TextLoopProps = {
	children: React.ReactNode[];
	className?: string;
	interval?: number;
	transition?: Transition;
	variants?: Variants;
	onIndexChange?: (index: number) => void;
	trigger?: boolean;
	mode?: AnimatePresenceProps["mode"];
	activeIndex?: number;
};

export function TextLoop({
	children,
	className,
	interval = 2,
	transition = { duration: 0.3 },
	variants,
	onIndexChange,
	trigger = true,
	mode = "popLayout",
	activeIndex,
}: TextLoopProps) {
	const [internalIndex, setInternalIndex] = useState(0);
	const shouldReduceMotion = useReducedMotion();
	const items = Children.toArray(children);
	const isControlled = activeIndex !== undefined;
	const currentIndex = isControlled
		? Math.min(Math.max(0, activeIndex), Math.max(0, items.length - 1))
		: internalIndex;

	useEffect(() => {
		if (!trigger || isControlled || items.length <= 1) return;

		const intervalMs = interval * 1000;
		const timer = setInterval(() => {
			setInternalIndex((current) => {
				const next = (current + 1) % items.length;
				onIndexChange?.(next);
				return next;
			});
		}, intervalMs);
		return () => clearInterval(timer);
	}, [items.length, interval, onIndexChange, trigger, isControlled]);

	const motionVariants: Variants = shouldReduceMotion
		? {
				initial: { opacity: 1, x: 0, y: 0 },
				animate: { opacity: 1, x: 0, y: 0 },
				exit: { opacity: 1, x: 0, y: 0 },
			}
		: {
				initial: { y: 20, opacity: 0 },
				animate: { y: 0, opacity: 1 },
				exit: { y: -20, opacity: 0 },
			};

	return (
		<div
			className={cn(
				"relative inline-block overflow-hidden whitespace-nowrap",
				className,
			)}
		>
			<AnimatePresence mode={mode} initial={false}>
				<motion.div
					key={currentIndex}
					initial="initial"
					animate="animate"
					exit="exit"
					transition={shouldReduceMotion ? { duration: 0 } : transition}
					variants={
						shouldReduceMotion ? motionVariants : variants || motionVariants
					}
				>
					{items[currentIndex]}
				</motion.div>
			</AnimatePresence>
		</div>
	);
}
