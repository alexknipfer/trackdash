import { describe, expect, it } from 'vitest';
import { getServerSnapshot, resolveTheme } from '#/lib/theme';

describe('resolveTheme', () => {
	it('follows the system preference in auto mode', () => {
		expect(resolveTheme('auto', true)).toBe('dark');
		expect(resolveTheme('auto', false)).toBe('light');
	});

	it('honours an explicit override', () => {
		expect(resolveTheme('dark', false)).toBe('dark');
		expect(resolveTheme('light', true)).toBe('light');
	});

	it('starts from auto during SSR', () => {
		expect(getServerSnapshot()).toBe('auto');
	});
});
