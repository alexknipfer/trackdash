import { useSuspenseQuery } from '@tanstack/react-query';
import { createFileRoute, useNavigate } from '@tanstack/react-router';
import { UsersRound } from 'lucide-react';
import { Suspense } from 'react';
import { z } from 'zod';
import { AmbientBackdrop } from '#/components/ambient-backdrop';
import { ArtistCard } from '#/components/artist-card';
import { CardGrid } from '#/components/card-grid';
import { EmptyState } from '#/components/empty-state';
import { RouteError } from '#/components/error-state';
import { PageHeader } from '#/components/page-header';
import { GridPageSkeleton } from '#/components/page-skeletons';
import { TimeRangeControl } from '#/components/time-range-control';
import { topArtistsQuery } from '#/lib/spotify/queries';
import { type SpotifyTimeRange, spotifyTimeRangeSchema } from '#/types/spotify';

const artistsSearchSchema = z.object({
	time_range: spotifyTimeRangeSchema.default('long_term')
});

export const Route = createFileRoute('/_protected/dashboard/artists/')({
	validateSearch: (search) => artistsSearchSchema.parse(search),
	pendingMs: 150,
	pendingMinMs: 300,
	// The range lives in the search string, but it must not be a loader dep: a
	// dep change rebuilds the route match and skeletons the whole page, tabs
	// included. The loader only warms the range of the entry URL (SSR). Range
	// switches are read in the results below the tabs, behind their own
	// Suspense boundary, so the tab bar stays mounted.
	loader: async ({ context, location }) => {
		const { time_range } = artistsSearchSchema.parse(location.search);
		await context.queryClient.query({
			...topArtistsQuery(time_range),
			staleTime: 'static'
		});
	},
	head: () => ({
		meta: [{ title: 'Top artists · trackdash' }]
	}),
	pendingComponent: () => <GridPageSkeleton count={18} />,
	errorComponent: ({ error }) => <RouteError error={error} />,
	component: ArtistsPage
});

function ArtistsPage() {
	const { time_range } = Route.useSearch();
	const navigate = useNavigate();

	const handleRangeChange = (next: SpotifyTimeRange) => {
		void navigate({
			replace: true,
			search: { time_range: next },
			to: '/dashboard/artists'
		});
	};

	return (
		<div className="space-y-5">
			<PageHeader
				description="The artists you keep coming back to, ranked by your listening."
				eyebrow="Library"
				title="Top artists"
			/>

			<div className="flex items-center justify-between gap-3">
				<TimeRangeControl onChange={handleRangeChange} value={time_range} />
				<Suspense fallback={null}>
					<ArtistCount range={time_range} />
				</Suspense>
			</div>

			<Suspense fallback={<GridPageSkeleton count={18} withHeader={false} />}>
				<ArtistResults range={time_range} />
			</Suspense>
		</div>
	);
}

function ArtistCount({ range }: { range: SpotifyTimeRange }) {
	const { data } = useSuspenseQuery(topArtistsQuery(range));

	return (
		<p className="hidden text-[0.8rem] text-[var(--muted-foreground)] sm:block">
			{data.items.length} artists
		</p>
	);
}

function ArtistResults({ range }: { range: SpotifyTimeRange }) {
	const { data } = useSuspenseQuery(topArtistsQuery(range));
	const artists = data.items;
	const ambient = artists
		.slice(0, 3)
		.flatMap((artist) => artist.images.slice(-1));

	return (
		<>
			<AmbientBackdrop images={ambient} />
			{artists.length > 0 ? (
				<CardGrid>
					{artists.map((artist, index) => (
						<ArtistCard
							artist={artist}
							key={artist.id}
							rank={index + 1}
							search={{ time_range: range }}
						/>
					))}
				</CardGrid>
			) : (
				<EmptyState
					description="Once you listen on Spotify, your top artists will appear here."
					icon={UsersRound}
					title="No artists in this range"
				/>
			)}
		</>
	);
}
