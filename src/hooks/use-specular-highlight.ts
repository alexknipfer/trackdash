import { type RefObject, useEffect, useRef } from 'react';

/**
 * Track the pointer inside a glass surface through `--spec-x` / `--spec-y`.
 * Only active on fine pointers without reduced motion, and always cleaned up.
 */
export function useSpecularHighlight<
	T extends HTMLElement
>(): RefObject<T | null> {
	const ref = useRef<T | null>(null);

	useEffect(() => {
		const element = ref.current;

		if (!element || typeof window === 'undefined') {
			return;
		}

		const hoverMedia = window.matchMedia('(hover: hover) and (pointer: fine)');
		const motionMedia = window.matchMedia('(prefers-reduced-motion: reduce)');

		if (!hoverMedia.matches || motionMedia.matches) {
			return;
		}

		let frame = 0;

		const handlePointerMove = (event: PointerEvent) => {
			if (frame) {
				return;
			}

			frame = window.requestAnimationFrame(() => {
				frame = 0;
				const rect = element.getBoundingClientRect();

				if (rect.width === 0 || rect.height === 0) {
					return;
				}

				const x = ((event.clientX - rect.left) / rect.width) * 100;
				const y = ((event.clientY - rect.top) / rect.height) * 100;

				element.style.setProperty('--spec-x', `${x.toFixed(2)}%`);
				element.style.setProperty('--spec-y', `${y.toFixed(2)}%`);
			});
		};

		const handlePointerLeave = () => {
			element.style.removeProperty('--spec-x');
			element.style.removeProperty('--spec-y');
		};

		element.addEventListener('pointermove', handlePointerMove);
		element.addEventListener('pointerleave', handlePointerLeave);

		return () => {
			if (frame) {
				window.cancelAnimationFrame(frame);
			}
			element.removeEventListener('pointermove', handlePointerMove);
			element.removeEventListener('pointerleave', handlePointerLeave);
			element.style.removeProperty('--spec-x');
			element.style.removeProperty('--spec-y');
		};
	}, []);

	return ref;
}
