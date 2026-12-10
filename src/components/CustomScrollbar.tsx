import { useCallback, useEffect, useRef } from "react";

export default function CustomScrollbar() {
	const railRef = useRef<HTMLDivElement>(null);
	const thumbRef = useRef<HTMLDivElement>(null);
	const lastThumbHeightRef = useRef(-1);
	const lastVisibleRef = useRef<"true" | "false" | null>(null);

	const syncScrollbar = useCallback(() => {
		const rail = railRef.current;
		const thumb = thumbRef.current;
		if (!rail || !thumb) return;

		const doc = document.documentElement;
		const viewportHeight = window.innerHeight;
		const scrollHeight = doc.scrollHeight;
		const maxScroll = scrollHeight - viewportHeight;
		const scrollY = window.scrollY;

		if (maxScroll <= 2) {
			if (lastVisibleRef.current !== "false") {
				lastVisibleRef.current = "false";
				rail.dataset.visible = "false";
			}
			return;
		}

		const railHeight = rail.clientHeight;
		const thumbHeight = Math.max(
			32,
			Math.round((viewportHeight / scrollHeight) * railHeight),
		);
		const progress = Math.min(1, Math.max(0, scrollY / maxScroll));
		const thumbTop = progress * Math.max(0, railHeight - thumbHeight);

		if (lastVisibleRef.current !== "true") {
			lastVisibleRef.current = "true";
			rail.dataset.visible = "true";
		}
		if (lastThumbHeightRef.current !== thumbHeight) {
			lastThumbHeightRef.current = thumbHeight;
			thumb.style.height = `${thumbHeight}px`;
		}
		thumb.style.transform = `translate3d(0, ${thumbTop}px, 0)`;
	}, []);

	useEffect(() => {
		let rafId = 0;
		const scheduleSync = () => {
			if (rafId) return;
			rafId = window.requestAnimationFrame(() => {
				rafId = 0;
				syncScrollbar();
			});
		};

		scheduleSync();
		window.addEventListener("scroll", scheduleSync, { passive: true });
		window.addEventListener("resize", scheduleSync, { passive: true });

		const resizeObserver =
			typeof ResizeObserver !== "undefined"
				? new ResizeObserver(scheduleSync)
				: null;
		resizeObserver?.observe(document.documentElement);
		resizeObserver?.observe(document.body);

		return () => {
			if (rafId) window.cancelAnimationFrame(rafId);
			window.removeEventListener("scroll", scheduleSync);
			window.removeEventListener("resize", scheduleSync);
			resizeObserver?.disconnect();
		};
	}, [syncScrollbar]);

	const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
		const rail = railRef.current;
		const thumb = thumbRef.current;
		if (!rail || !thumb) return;
		event.preventDefault();

		rail.dataset.dragging = "true";
		const doc = document.documentElement;
		const maxScroll = Math.max(0, doc.scrollHeight - window.innerHeight);

		const scrollFromPointer = (clientY: number) => {
			const rect = rail.getBoundingClientRect();
			const thumbHeight = thumb.offsetHeight;
			const travel = Math.max(1, rect.height - thumbHeight);
			const offset = Math.min(
				travel,
				Math.max(0, clientY - rect.top - thumbHeight / 2),
			);
			const ratio = offset / travel;
			window.scrollTo({ top: ratio * maxScroll, behavior: "instant" });
		};

		scrollFromPointer(event.clientY);

		const onMove = (moveEvent: PointerEvent) => {
			scrollFromPointer(moveEvent.clientY);
		};
		const onUp = () => {
			delete rail.dataset.dragging;
			window.removeEventListener("pointermove", onMove);
			window.removeEventListener("pointerup", onUp);
			window.removeEventListener("pointercancel", onUp);
		};

		window.addEventListener("pointermove", onMove);
		window.addEventListener("pointerup", onUp);
		window.addEventListener("pointercancel", onUp);
	};

	return (
		<div
			ref={railRef}
			className="page-scrollbar"
			aria-hidden="true"
			data-visible="false"
			onPointerDown={handlePointerDown}
		>
			<div className="page-scrollbar-track">
				<div ref={thumbRef} className="page-scrollbar-thumb" />
			</div>
		</div>
	);
}
