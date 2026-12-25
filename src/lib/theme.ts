import { useSyncExternalStore } from 'react';

export type ThemeMode = 'light' | 'dark' | 'auto';
export type ResolvedTheme = 'light' | 'dark';

const STORAGE_KEY = 'theme';
const MEDIA_QUERY = '(prefers-color-scheme: dark)';
const listeners = new Set<() => void>();

let mode: ThemeMode = 'auto';
let initialized = false;

function isThemeMode(value: string | null): value is ThemeMode {
	return value === 'light' || value === 'dark' || value === 'auto';
}

function getMediaQueryList(): MediaQueryList | null {
	if (typeof window === 'undefined' || !window.matchMedia) {
		return null;
	}

	return window.matchMedia(MEDIA_QUERY);
}

/**
 * Pure resolution used by the store and by tests. On the server there is no
 * `matchMedia`, so the caller passes `false` and hydration starts from light.
 */
export function resolveTheme(
	modeToResolve: ThemeMode,
	prefersDark: boolean
): ResolvedTheme {
	if (modeToResolve === 'auto') {
		return prefersDark ? 'dark' : 'light';
	}

	return modeToResolve;
}

function resolve(modeToResolve: ThemeMode): ResolvedTheme {
	return resolveTheme(modeToResolve, getMediaQueryList()?.matches ?? false);
}

function apply(modeToApply: ThemeMode) {
	if (typeof document === 'undefined') {
		return;
	}

	const resolved = resolve(modeToApply);
	const root = document.documentElement;

	root.classList.remove('light', 'dark');
	root.classList.add(resolved);

	if (modeToApply === 'auto') {
		root.removeAttribute('data-theme');
	} else {
		root.setAttribute('data-theme', modeToApply);
	}

	root.style.colorScheme = resolved;
}

function emit() {
	for (const listener of listeners) {
		listener();
	}
}

function handleSystemChange() {
	if (mode !== 'auto') {
		return;
	}

	apply('auto');
	emit();
}

function readStoredMode(): ThemeMode {
	if (typeof window === 'undefined') {
		return 'auto';
	}

	try {
		const stored = window.localStorage.getItem(STORAGE_KEY);
		return isThemeMode(stored) ? stored : 'auto';
	} catch {
		return 'auto';
	}
}

function init() {
	if (initialized || typeof window === 'undefined') {
		return;
	}

	initialized = true;
	mode = readStoredMode();
	apply(mode);
	getMediaQueryList()?.addEventListener('change', handleSystemChange);
}

export function getTheme(): ThemeMode {
	return mode;
}

export function getSnapshot(): ThemeMode {
	return mode;
}

export function getServerSnapshot(): ThemeMode {
	return 'auto';
}

export function getResolvedTheme(): ResolvedTheme {
	return resolve(mode);
}

export function getServerResolvedTheme(): ResolvedTheme {
	return 'light';
}

export function setTheme(nextMode: ThemeMode) {
	init();
	mode = nextMode;
	apply(mode);

	try {
		window.localStorage.setItem(STORAGE_KEY, nextMode);
	} catch {
		// Storage can be unavailable in private mode; the theme still applies.
	}

	emit();
}

export function subscribe(listener: () => void) {
	init();
	listeners.add(listener);

	return () => {
		listeners.delete(listener);
	};
}

export interface ThemeController {
	mode: ThemeMode;
	resolvedTheme: ResolvedTheme;
	setTheme: (nextMode: ThemeMode) => void;
}

export function useTheme(): ThemeController {
	const currentMode = useSyncExternalStore(
		subscribe,
		getSnapshot,
		getServerSnapshot
	);

	const resolvedTheme = useSyncExternalStore(
		subscribe,
		getResolvedTheme,
		getServerResolvedTheme
	);

	return {
		mode: currentMode,
		resolvedTheme,
		setTheme
	};
}

if (typeof window !== 'undefined') {
	init();
}
