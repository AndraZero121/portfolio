"use client";
import { useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";

const DEFAULT_CHARS =
	"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";

const easeInOutCubic = (t: number) =>
	t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2;

export type TextScrambleProps = {
	phrases: readonly string[];
	intervalMs?: number;
	durationMs?: number;
	stepMs?: number;
	characterSet?: string;
	className?: string;
};

/** Alternates between phrases with a sweeping monospace scramble transition. */
export function TextScramble({
	phrases,
	intervalMs = 4500,
	durationMs = 1100,
	stepMs = 24,
	characterSet = DEFAULT_CHARS,
	className,
}: TextScrambleProps) {
	const shouldReduceMotion = useReducedMotion();
	const [activeIndex, setActiveIndex] = useState(0);
	const initialText = phrases[0] ?? "";
	const [displayText, setDisplayText] = useState(initialText);
	const displayRef = useRef(initialText);
	const hasMountedRef = useRef(false);

	useEffect(() => {
		if (phrases.length <= 1) return;

		const timer = window.setInterval(() => {
			if (document.hidden) return;
			setActiveIndex((prev) => (prev + 1) % phrases.length);
		}, intervalMs);

		return () => window.clearInterval(timer);
	}, [phrases.length, intervalMs]);

	useEffect(() => {
		const target = phrases[activeIndex] ?? phrases[0] ?? "";
		if (!hasMountedRef.current) {
			hasMountedRef.current = true;
			displayRef.current = target;
			setDisplayText(target);
			return;
		}
		if (shouldReduceMotion) {
			displayRef.current = target;
			setDisplayText(target);
			return;
		}

		const fromText = displayRef.current;
		const maxLen = Math.max(fromText.length, target.length);
		const band = 6;
		let frameId = 0;
		const start = performance.now();
		let lastStep = 0;

		const tick = (now: number) => {
			const elapsed = now - start;
			const rawProgress = Math.min(1, elapsed / durationMs);

			if (rawProgress >= 1) {
				displayRef.current = target;
				setDisplayText(target);
				return;
			}

			if (now - lastStep >= stepMs) {
				lastStep = now;
				const eased = easeInOutCubic(rawProgress);
				const waveHead = eased * (maxLen + band);
				const visibleLen = Math.round(
					fromText.length + (target.length - fromText.length) * eased,
				);

				let next = "";
				for (let i = 0; i < visibleLen; i++) {
					const toChar = target[i] ?? " ";
					const fromChar = fromText[i] ?? " ";

					if (i < waveHead - band) {
						next += toChar;
					} else if (i <= waveHead) {
						next +=
							toChar === " " || fromChar === " "
								? " "
								: characterSet[Math.floor(Math.random() * characterSet.length)];
					} else {
						next += fromChar;
					}
				}

				displayRef.current = next;
				setDisplayText(next);
			}

			frameId = window.requestAnimationFrame(tick);
		};

		frameId = window.requestAnimationFrame(tick);
		return () => window.cancelAnimationFrame(frameId);
	}, [
		activeIndex,
		phrases,
		durationMs,
		stepMs,
		characterSet,
		shouldReduceMotion,
	]);

	const currentTarget = phrases[activeIndex] ?? phrases[0] ?? "";

	return (
		<span className={className}>
			<span className="sr-only">{currentTarget}</span>
			<span aria-hidden="true">{displayText}</span>
		</span>
	);
}
