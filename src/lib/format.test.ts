import { describe, expect, it } from 'vitest';
import {
	APP_LOCALE,
	formatCompactNumber,
	formatLongDate,
	formatNumber,
	formatRelativeTime,
	getImageBySize,
	getImageUrl,
	getInitials,
	getLargestSpotifyImage,
	millisToMinutesAndSeconds,
	stripHtml,
	titlecase
} from '#/lib/format';
import { describeKey, spotifyKeyNames } from '#/types/spotify';

describe('millisToMinutesAndSeconds', () => {
	it('formats whole minutes and carries rounded seconds', () => {
		expect(millisToMinutesAndSeconds(0)).toBe('0:00');
		expect(millisToMinutesAndSeconds(59_000)).toBe('0:59');
		expect(millisToMinutesAndSeconds(59_600)).toBe('1:00');
		expect(millisToMinutesAndSeconds(215_400)).toBe('3:35');
	});

	it('handles bad input without negative numbers', () => {
		expect(millisToMinutesAndSeconds(-50)).toBe('0:00');
		expect(millisToMinutesAndSeconds(Number.NaN)).toBe('0:00');
	});
});

describe('number formatting', () => {
	it('pins formatting to the app locale', () => {
		expect(APP_LOCALE).toBe('en-US');
		expect(formatNumber(1_284_912)).toBe('1,284,912');
		expect(formatNumber(999)).toBe('999');
		expect(formatCompactNumber(1_284_912)).toBe('1.3M');
		expect(formatCompactNumber(Number.NaN)).toBe('0');
	});

	it('keeps an explicit locale override working', () => {
		expect(formatNumber(1_284_912, 'de-DE')).toBe('1.284.912');
	});
});

describe('long dates', () => {
	it('uses English month and weekday names regardless of locale', () => {
		expect(formatLongDate(new Date(2025, 3, 21, 12))).toBe(
			'Monday, April 21, 2025'
		);
	});

	it('returns an empty string for invalid dates', () => {
		expect(formatLongDate('not-a-date')).toBe('');
	});
});

describe('relative dates', () => {
	const now = new Date('2026-04-20T12:00:00Z');

	it('describes recent plays', () => {
		expect(formatRelativeTime('2026-04-20T11:59:40Z', now)).toBe('just now');
		expect(formatRelativeTime('2026-04-20T11:35:00Z', now)).toBe('25 min ago');
		expect(formatRelativeTime('2026-04-20T09:00:00Z', now)).toBe('3 hrs ago');
		expect(formatRelativeTime('2026-04-19T12:00:00Z', now)).toBe('Yesterday');
	});

	it('returns an empty string for invalid dates', () => {
		expect(formatRelativeTime('not-a-date', now)).toBe('');
	});
});

describe('text helpers', () => {
	it('titlecases genre labels', () => {
		expect(titlecase('hip hop')).toBe('Hip Hop');
		expect(titlecase('singer-songwriter')).toBe('Singer-Songwriter');
	});

	it('strips HTML and decodes entities', () => {
		expect(stripHtml('<p>Hello <strong>world</strong> &amp; friends</p>')).toBe(
			'Hello world & friends'
		);
		expect(stripHtml(null)).toBe('');
	});

	it('derives initials', () => {
		expect(getInitials('Ada Lovelace')).toBe('AL');
		expect(getInitials('Spotify')).toBe('S');
		expect(getInitials(null)).toBe('?');
	});
});

describe('spotify images', () => {
	const images = [
		{ url: 'small.jpg', width: 64, height: 64 },
		{ url: 'medium.jpg', width: 300, height: 300 },
		{ url: 'large.jpg', width: 640, height: 640 }
	];

	it('picks the smallest image that fits the target', () => {
		expect(getImageBySize(images, 300)).toBe('medium.jpg');
		expect(getImageBySize(images, 200)).toBe('medium.jpg');
		expect(getImageBySize(images, 900)).toBe('large.jpg');
	});

	it('falls back safely', () => {
		expect(getImageUrl([], 'fallback.jpg')).toBe('fallback.jpg');
		expect(getImageBySize(null, 100)).toBeUndefined();
		expect(getLargestSpotifyImage(images)).toBe('large.jpg');
		expect(getLargestSpotifyImage([])).toBeUndefined();
	});
});

describe('spotify keys', () => {
	it('describes major and minor keys', () => {
		expect(spotifyKeyNames).toHaveLength(12);
		expect(describeKey(1, 0)).toBe('C♯ minor');
		expect(describeKey(0, 1)).toBe('C major');
		expect(describeKey(null, 1)).toBe('Unknown');
	});
});
