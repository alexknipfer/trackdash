/**
 * Convert a Spotify duration in milliseconds to `m:ss`.
 *
 * Seconds are carried into minutes after rounding so a track never renders
 * something like `0:60`.
 */
export function millisToMinutesAndSeconds(millis: number): string {
	if (!Number.isFinite(millis)) {
		return '0:00';
	}

	const totalSeconds = Math.max(0, Math.round(millis / 1000));
	const minutes = Math.floor(totalSeconds / 60);
	const seconds = totalSeconds % 60;

	return `${minutes}:${seconds.toString().padStart(2, '0')}`;
}

/**
 * The app copy is English, so formatting must not follow the visitor's locale.
 * A fixed locale keeps server and browser output identical during hydration.
 */
export const APP_LOCALE = 'en-US';

export function formatNumber(
	value: number,
	locale: string = APP_LOCALE
): string {
	if (!Number.isFinite(value)) {
		return '0';
	}

	return new Intl.NumberFormat(locale, {
		maximumFractionDigits: 0
	}).format(value);
}

export function formatCompactNumber(
	value: number,
	locale: string = APP_LOCALE
): string {
	if (!Number.isFinite(value)) {
		return '0';
	}

	return new Intl.NumberFormat(locale, {
		notation: 'compact',
		maximumFractionDigits: 1
	}).format(value);
}

export function formatRelativeTime(
	input: string | number | Date,
	now: number | Date = Date.now()
): string {
	const date = input instanceof Date ? input : new Date(input);
	const nowDate = now instanceof Date ? now : new Date(now);

	if (Number.isNaN(date.getTime())) {
		return '';
	}

	const diffMs = nowDate.getTime() - date.getTime();

	if (diffMs < 0) {
		return 'just now';
	}

	const minutes = Math.floor(diffMs / 60_000);

	if (minutes < 1) {
		return 'just now';
	}

	if (minutes < 60) {
		return `${minutes} min ago`;
	}

	const hours = Math.floor(minutes / 60);

	if (hours < 24) {
		return `${hours} ${hours === 1 ? 'hr' : 'hrs'} ago`;
	}

	const days = Math.floor(hours / 24);

	if (days === 1) {
		return 'Yesterday';
	}

	if (days < 7) {
		return `${days} days ago`;
	}

	return formatLongDate(date);
}

export function formatLongDate(
	input: string | number | Date,
	locale: string = APP_LOCALE
): string {
	const date = input instanceof Date ? input : new Date(input);

	if (Number.isNaN(date.getTime())) {
		return '';
	}

	return new Intl.DateTimeFormat(locale, {
		weekday: 'long',
		month: 'long',
		day: 'numeric',
		year:
			date.getFullYear() === new Date().getFullYear() ? undefined : 'numeric'
	}).format(date);
}

export function titlecase(value: string): string {
	return value
		.split(/([\s-]+)/)
		.map((part) => {
			if (!part.trim()) {
				return part;
			}

			return part.charAt(0).toUpperCase() + part.slice(1);
		})
		.join('');
}

export function stripHtml(value: string | null | undefined): string {
	if (!value) {
		return '';
	}

	return value
		.replace(/<[^>]*>/g, ' ')
		.replace(/&nbsp;/gi, ' ')
		.replace(/&amp;/gi, '&')
		.replace(/&lt;/gi, '<')
		.replace(/&gt;/gi, '>')
		.replace(/&quot;/gi, '"')
		.replace(/&#0?39;|&apos;/gi, "'")
		.replace(/\s+/g, ' ')
		.trim();
}

export interface SpotifyImageLike {
	url: string;
	width?: number | null;
	height?: number | null;
}

/**
 * Pick the smallest image at least `target` pixels wide, falling back to the
 * largest available image and then to `fallback`.
 */
export function getImageBySize(
	images: readonly SpotifyImageLike[] | null | undefined,
	target: number,
	fallback?: string | null
): string | undefined {
	const sorted = (images ?? [])
		.filter((image) => Boolean(image?.url))
		.slice()
		.sort((a, b) => (a.width ?? a.height ?? 0) - (b.width ?? b.height ?? 0));

	if (sorted.length === 0) {
		return fallback ?? undefined;
	}

	const match = sorted.find(
		(image) => (image.width ?? image.height ?? 0) >= target
	);

	if (match) {
		return match.url;
	}

	return sorted[sorted.length - 1]?.url ?? fallback ?? undefined;
}

export function getImageUrl(
	images: readonly SpotifyImageLike[] | null | undefined,
	fallback?: string | null
): string | undefined {
	return getImageBySize(images, 300, fallback);
}

export function getLargestSpotifyImage(
	images: readonly SpotifyImageLike[] | null | undefined
): string | undefined {
	const sorted = (images ?? []).filter((image) => Boolean(image?.url));
	if (sorted.length === 0) {
		return undefined;
	}

	return sorted.reduce((largest, image) =>
		(image.width ?? image.height ?? 0) > (largest.width ?? largest.height ?? 0)
			? image
			: largest
	).url;
}

export function getInitials(name: string | null | undefined): string {
	if (!name?.trim()) {
		return '?';
	}

	const words = name.trim().split(/\s+/);
	if (words.length === 1) {
		return words[0].slice(0, 1).toUpperCase();
	}

	return `${words[0][0]}${words[words.length - 1][0]}`.toUpperCase();
}

export function clamp(value: number, min: number, max: number): number {
	return Math.min(max, Math.max(min, value));
}
