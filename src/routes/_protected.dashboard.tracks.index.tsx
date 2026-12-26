import { useSuspenseQuery } from '@tanstack/react-query';
import { createFileRoute, useNavigate } from '@tanstack/react-router';
import { Disc3 } from 'lucide-react';
import { Suspense } from 'react';
import { z } from 'zod';
import { AmbientBackdrop } from '#/components/ambient-backdrop';
import { EmptyState } from '#/components/empty-state';
import { RouteError } from '#/components/error-state';
import { GlassPanel } from '#/components/glass-panel';
import { PageHeader } from '#/components/page-header';
import { ListPageSkeleton } from '#/components/page-skeletons';
import { TimeRangeControl } from '#/components/time-range-control';
import { TrackRow } from '#/components/track-row';
import { topTracksQuery } from '#/lib/spotify/queries';
import { type SpotifyTimeRange, spotifyTimeRangeSchema } from '#/types/spotify';

const tracksSearchSchema = z.object({
	time_range: spotifyTimeRangeSchema.default('long_term')
});

export const Route = createFileRoute('/_protected/dashboard/tracks/')({
	validateSearch: (search) => tracksSearchSchema.parse(search),
	pendingMs: 150,
	pendingMinMs: 300,
	// The range lives in the search string, but it must not be a loader dep: a
	// dep change rebuilds the route match and skeletons the whole page, tabs
	// included. The loader only warms the range of the entry URL (SSR). Range
	// switches are read in the results below the tabs, behind their own
	// Suspense boundary, so the tab bar stays mounted.
	loader: async ({ context, location }) => {
		const { time_range } = tracksSearchSchema.parse(location.search);
		await context.queryClient.query({
			...topTracksQuery(time_range),
			staleTime: 'static'
		});
	},
	head: () => ({
		meta: [{ title: 'Top tracks · trackdash' }]
	}),
	pendingComponent: () => <ListPageSkeleton rows={20} />,
	errorComponent: ({ error }) => <RouteError error={error} />,
	component: TracksPage
});

function TracksPage() {
	const { time_range } = Route.useSearch();
	const navigate = useNavigate();

	const handleRangeChange = (next: SpotifyTimeRange) => {
		void navigate({
			replace: true,
			search: { time_range: next },
			to: '/dashboard/tracks'
		});
	};

	return (
		<div className="space-y-5">
			<PageHeader
				description="Your most played tracks, ranked across the range you choose."
				eyebrow="Library"
				title="Top tracks"
			/>

			<div className="flex items-center justify-between gap-3">
				<TimeRangeControl onChange={handleRangeChange} value={time_range} />
				<Suspense fallback={null}>
					<TrackCount range={time_range} />
				</Suspense>
			</div>

			<Suspense fallback={<ListPageSkeleton rows={20} withHeader={false} />}>
				<TrackResults range={time_range} />
			</Suspense>
		</div>
	);
}

function TrackCount({ range }: { range: SpotifyTimeRange }) {
	const { data } = useSuspenseQuery(topTracksQuery(range));

	return (
		<p className="hidden text-[0.8rem] text-[var(--muted-foreground)] sm:block">
			{data.items.length} tracks
		</p>
	);
}

function TrackResults({ range }: { range: SpotifyTimeRange }) {
	const { data } = useSuspenseQuery(topTracksQuery(range));
	const tracks = data.items;
	const ambient = tracks
		.slice(0, 3)
		.flatMap((track) => track.album.images.slice(-1));

	return (
		<>
			<AmbientBackdrop images={ambient} />
			{tracks.length > 0 ? (
				<GlassPanel className="px-2 py-2">
					{tracks.map((track, index) => (
						<TrackRow
							key={`${track.id}-${index}`}
							rank={index + 1}
							search={{ time_range: range }}
							track={track}
						/>
					))}
				</GlassPanel>
			) : (
				<EmptyState
					description="Listen to a few tracks on Spotify and your top plays will show up here."
					icon={Disc3}
					title="No tracks in this range"
				/>
			)}
		</>
	);
}
