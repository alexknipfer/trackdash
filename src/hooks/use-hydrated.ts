import { useSyncExternalStore } from 'react';

const subscribe = () => () => {};

/**
 * False during SSR and the first client render, true after hydration.
 * Use it around anything that depends on the browser (timezone, storage).
 */
export function useHydrated(): boolean {
	return useSyncExternalStore(
		subscribe,
		() => true,
		() => false
	);
}
