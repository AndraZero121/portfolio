"use client";
import { motion, useReducedMotion } from "motion/react";
import React, { type JSX, useMemo } from "react";
import { cn } from "#/lib/utils.ts";

export type TextShimmerProps = {
	children: React.ReactNode;
	as?: React.ElementType;
	className?: string;
	duration?: number;
	spread?: number;
	textLength?: number;
	active?: boolean;
};

function TextShimmerComponent({
	children,
	as: Component = "p",
	className,
	duration = 2,
	spread = 2,
	textLength,
	active = true,
}: TextShimmerProps) {
	const shouldReduceMotion = useReducedMotion();
	const isAnimating = active && !shouldReduceMotion;

	const MotionComponent = useMemo(
		() => motion.create(Component as keyof JSX.IntrinsicElements),
		[Component],
	);

	const dynamicSpread = useMemo(() => {
		const len =
			typeof children === "string" ? children.length : (textLength ?? 14);
		return len * spread;
	}, [children, spread, textLength]);

	return (
		<MotionComponent
			className={cn(
				"relative inline-block [--rest-color:#0c0c0c] dark:[--rest-color:#ffffff] [--base-color:#0c0c0c] [--base-gradient-color:#ffffff] dark:[--base-color:#d4d4d8] dark:[--base-gradient-color:#ffffff]",
				isAnimating
					? [
							"bg-[length:250%_100%,auto] bg-clip-text text-transparent",
							"[background-repeat:no-repeat,padding-box] [--bg:linear-gradient(105deg,#0000_calc(50%-var(--spread)),rgba(255,255,255,0.65)_calc(50%-var(--spread)*0.45),var(--base-gradient-color)_50%,rgba(255,255,255,0.65)_calc(50%+var(--spread)*0.45),#0000_calc(50%+var(--spread)))]",
							"dark:drop-shadow-[0_0_10px_rgba(255,255,255,0.75)]",
						]
					: "text-[var(--rest-color)]",
				className,
			)}
			initial={isAnimating ? { backgroundPosition: "120% center" } : false}
			animate={isAnimating ? { backgroundPosition: "-20% center" } : undefined}
			transition={
				isAnimating
					? {
							repeat: Infinity,
							duration,
							ease: "linear",
						}
					: undefined
			}
			style={
				isAnimating
					? ({
							"--spread": `${dynamicSpread}px`,
							backgroundImage:
								"var(--bg), linear-gradient(var(--base-color), var(--base-color))",
						} as React.CSSProperties)
					: undefined
			}
		>
			{children}
		</MotionComponent>
	);
}

export const TextShimmer = React.memo(TextShimmerComponent);
