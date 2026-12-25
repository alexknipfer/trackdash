// @vitest-environment node
import { renderToString } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { ExternalLinkButton } from '#/components/external-link-button';
import { Button } from '#/components/ui/button';
import { Menu, MenuContent, MenuItem, MenuTrigger } from '#/components/ui/menu';
import {
	SegmentedControl,
	SegmentedControlIndicator,
	SegmentedControlItem
} from '#/components/ui/segmented-control';

describe('ui-sdk server rendering', () => {
	it('renders a Button with pending affordances in its markup', () => {
		const html = renderToString(<Button variant="primary">Save</Button>);

		expect(html).toContain('data-slot="button"');
		expect(html).toContain('data-variant="primary"');
		expect(html).toContain('Save');
	});

	it('renders a Button as a link with its content', () => {
		const html = renderToString(
			<Button render={<a href="/somewhere" />}>Go</Button>
		);

		expect(html).toContain('<a');
		expect(html).toContain('href="/somewhere"');
		expect(html).toContain('Go');
	});

	it('renders a Menu trigger without a window', () => {
		const html = renderToString(
			<Menu>
				<MenuTrigger>Account</MenuTrigger>
				<MenuContent>
					<MenuItem value="profile">Profile</MenuItem>
				</MenuContent>
			</Menu>
		);

		expect(html).toContain('data-slot="menu-trigger"');
		expect(html).toContain('Account');
		expect(html).toContain('aria-haspopup="menu"');
	});

	it('renders an external link button with its tooltip trigger', () => {
		const html = renderToString(
			<ExternalLinkButton
				href="https://open.spotify.com"
				label="Open Spotify"
			/>
		);

		expect(html).toContain('<a');
		expect(html).toContain('href="https://open.spotify.com"');
		expect(html).toContain('aria-label="Open Spotify"');
		expect(html).toContain('rel="noopener noreferrer"');
	});

	it('renders a SegmentedControl with a checked item', () => {
		const html = renderToString(
			<SegmentedControl aria-label="View" defaultValue="list">
				<SegmentedControlIndicator />
				<SegmentedControlItem value="list">List</SegmentedControlItem>
				<SegmentedControlItem value="grid">Grid</SegmentedControlItem>
			</SegmentedControl>
		);

		expect(html).toContain('data-slot="segmented-control"');
		expect(html).toContain('data-slot="segmented-control-item"');
		expect(html).toContain('data-checked');
		expect(html).toContain('List');
	});
});
