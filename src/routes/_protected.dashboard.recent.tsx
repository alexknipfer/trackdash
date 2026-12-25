import { useQuery } from '@tanstack/react-query';
import { createFileRoute } from '@tanstack/react-router';
import { Clock3 } from 'lucide-react';
import { useMemo } from 'react';
import { AmbientBackdrop } from '#/components/ambient-backdrop';
import { EmptyState } from '#/components/empty-state';
import { RouteError } from '#/components/error-state';
import { GlassPanel } from '#/components/glass-panel';
import { PageHeader } from '#/components/page-header';
import { ListPageSkeleton } from '#/components/page-skeletons';
import { TrackRow } from '#/components/track-row';
import { useHydrated } from '#/hooks/use-hydrated';
import { formatLongDate } from '#/lib/format';
import { recentlyPlayedQuery } from '#/lib/spotify/queries';
import type { SpotifyRecentlyPlayed } from '#/types/spotify';

export const Route = createFileRoute('/_protected/dashboard/recent')({
	pendingMs: 150,
	pendingMinMs: 300,
	loader: async ({ context }) => {
		await context.queryClient.ensureQueryData(recentlyPlayedQuery());
	},
	head: () => ({
		meta: [{ title: 'Recently played · trackdash' }]
	}),
	pendingComponent: () => <ListPageSkeleton rows={12} />,
	errorComponent: ({ error }) => <RouteError error={error} />,
	component: RecentPage
});

function startOfDay(date: Date) {
	const copy = new Date(date);
	copy.setHours(0, 0, 0, 0);
	return copy;
}

function dayLabel(date: Date) {
	const today = startOfDay(new Date());
	const day = startOfDay(date);
	const diff = Math.round(
		(today.getTime() - day.getTime()) / (24 * 60 * 60 * 1000)
	);

	if (diff === 0) {
		return 'Today';
	}

	if (diff === 1) {
		return 'Yesterday';
	}

	return formatLongDate(date);
}

type Group = {
	key: string;
	label: string;
	items: SpotifyRecentlyPlayed[];
};

function groupByDay(items: SpotifyRecentlyPlayed[]): Group[] {
	const groups = new Map<string, Group>();

	for (const item of items) {
		const date = new Date(item.played_at);

		if (Number.isNaN(date.getTime())) {
			continue;
		}

		const key = date.toDateString();
		const existing = groups.get(key);

		if (existing) {
			existing.items.push(item);
		} else {
			groups.set(key, {
				key,
				label: dayLabel(date),
				items: [item]
			});
		}
	}

	return Array.from(groups.values());
}

function filterPlayable(items: SpotifyRecentlyPlayed[]) {
	return items.filter(
		(
			item
		): item is SpotifyRecentlyPlayed & {
			track: NonNullable<SpotifyRecentlyPlayed['track']>;
		} => Boolean(item.track)
	);
}

function RecentPage() {
	const hydrated = useHydrated();
	const { data } = useQuery(recentlyPlayedQuery());
	const items = filterPlayable(data?.items ?? []);
	const groups = useMemo(
		() => (hydrated ? groupByDay(items) : []),
		[hydrated, items]
	);

	const ambient = items
		.slice(0, 3)
		.flatMap((item) => item.track.album.images.slice(-1));

	const renderRow = (item: SpotifyRecentlyPlayed, index: number) =>
		item.track ? (
			<TrackRow
				key={`${item.track.id ?? item.track.name}-${item.played_at}-${index}`}
				playedAt={hydrated ? item.played_at : undefined}
				track={item.track}
			/>
		) : null;

	return (
		<>
			<AmbientBackdrop images={ambient} />
			<div className="space-y-5">
				<PageHeader
					description="Your last 50 plays, straight from Spotify."
					eyebrow="History"
					title="Recently played"
				/>

				{items.length > 0 ? (
					hydrated ? (
						<div className="space-y-5">
							{groups.map((group) => (
								<section key={group.key}>
									<h2 className="mb-2 px-2 font-semibold text-[0.72rem] text-[var(--muted-foreground)] uppercase tracking-[0.14em]">
										{group.label}
									</h2>
									<GlassPanel className="px-2 py-2">
										{group.items.map((item, index) => renderRow(item, index))}
									</GlassPanel>
								</section>
							))}
						</div>
					) : (
						<GlassPanel className="px-2 py-2">
							{items.map((item, index) => renderRow(item, index))}
						</GlassPanel>
					)
				) : (
					<EmptyState
						description="Play something on Spotify and it will show up here."
						icon={Clock3}
						title="Nothing played yet"
					/>
				)}
			</div>
		</>
	);
}
