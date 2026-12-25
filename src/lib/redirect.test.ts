import { describe, expect, it } from 'vitest';
import { safeRedirect } from '#/lib/redirect';

describe('safeRedirect', () => {
	it('keeps same-origin paths and their query strings', () => {
		expect(safeRedirect('/dashboard')).toBe('/dashboard');
		expect(safeRedirect('/dashboard/artists?time_range=short_term')).toBe(
			'/dashboard/artists?time_range=short_term'
		);
		expect(safeRedirect('/dashboard/tracks/abc#top')).toBe(
			'/dashboard/tracks/abc#top'
		);
	});

	it('falls back when there is nothing to preserve', () => {
		expect(safeRedirect(undefined)).toBe('/dashboard');
		expect(safeRedirect('')).toBe('/dashboard');
		expect(safeRedirect('/')).toBe('/dashboard');
		expect(safeRedirect('/?error=auth')).toBe('/dashboard');
	});

	it('rejects absolute and protocol-relative URLs', () => {
		expect(safeRedirect('https://evil.com')).toBe('/dashboard');
		expect(safeRedirect('//evil.com')).toBe('/dashboard');
		expect(safeRedirect('///evil.com')).toBe('/dashboard');
		expect(safeRedirect('/\\evil.com')).toBe('/dashboard');
	});

	it('rejects control characters and backslashes that normalize to //', () => {
		expect(safeRedirect('/\tevil')).toBe('/dashboard');
		expect(safeRedirect('/\nevil')).toBe('/dashboard');
		expect(safeRedirect('/\u0000evil')).toBe('/dashboard');
		expect(safeRedirect('/dashboard\\..\\..\\evil')).toBe('/dashboard');
	});
});
