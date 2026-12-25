/**
 * Fixed origin used only to resolve and validate relative redirects.
 *
 * Resolving against a real origin works on both the server and the browser,
 * unlike a bare `startsWith('/')` check that a backslash can defeat.
 */
const REDIRECT_BASE = 'https://trackdash.local';
const FALLBACK_REDIRECT = '/dashboard';

function hasUnsafeCharacter(value: string): boolean {
	for (const character of value) {
		const code = character.charCodeAt(0);

		if (code <= 0x1f || code === 0x7f || character === '\\') {
			return true;
		}
	}

	return false;
}

/**
 * Accept only same-origin, path-absolute redirects.
 *
 * - rejects protocol-relative values such as `//evil.com`
 * - rejects backslashes and control characters (`/\evil.com` normalizes to
 *   `//evil.com` in browsers)
 * - rejects absolute URLs
 * - sends the login route itself (`/`, including `/?error=...`) to the
 *   dashboard so `beforeLoad` cannot redirect to itself in a loop
 */
export function safeRedirect(value: string | null | undefined): string {
	if (!value) {
		return FALLBACK_REDIRECT;
	}

	if (!value.startsWith('/') || hasUnsafeCharacter(value)) {
		return FALLBACK_REDIRECT;
	}

	try {
		const url = new URL(value, REDIRECT_BASE);

		if (url.origin !== REDIRECT_BASE) {
			return FALLBACK_REDIRECT;
		}

		if (url.pathname === '/') {
			return FALLBACK_REDIRECT;
		}

		return `${url.pathname}${url.search}${url.hash}`;
	} catch {
		return FALLBACK_REDIRECT;
	}
}
