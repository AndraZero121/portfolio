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
	duration = 1.2,
	spread = 1.3,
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
				"relative inline-block [--rest-color:#0c0c0c] dark:[--rest-color:#ffffff] [--base-color:#0c0c0c] [--base-gradient-color:#ffffff] dark:[--base-color:#9f9fa9] dark:[--base-gradient-color:#ffffff]",
				isAnimating
					? [
							"bg-[length:250%_100%,auto] bg-clip-text text-transparent",
							"[background-repeat:no-repeat,padding-box] [--bg:linear-gradient(100deg,#0000_calc(50%-var(--spread)),var(--base-gradient-color)_50%,#0000_calc(50%+var(--spread)))]",
						]
					: "text-[var(--rest-color)]",
				className,
			)}
			initial={isAnimating ? { backgroundPosition: "100% center" } : false}
			animate={isAnimating ? { backgroundPosition: "0% center" } : undefined}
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
