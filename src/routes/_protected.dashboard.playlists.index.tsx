import { useInfiniteQuery } from '@tanstack/react-query';
import { createFileRoute } from '@tanstack/react-router';
import { ListMusic } from 'lucide-react';
import { AmbientBackdrop } from '#/components/ambient-backdrop';
import { CardGrid } from '#/components/card-grid';
import { EmptyState } from '#/components/empty-state';
import { RouteError } from '#/components/error-state';
import { PageHeader } from '#/components/page-header';
import { GridPageSkeleton } from '#/components/page-skeletons';
import { PlaylistCard } from '#/components/playlist-card';
import { Skeleton } from '#/components/skeleton';
import { Button } from '#/components/ui/button';
import { formatNumber } from '#/lib/format';
import {
	playlistsFirstPageQuery,
	playlistsInfiniteQuery
} from '#/lib/spotify/queries';

export const Route = createFileRoute('/_protected/dashboard/playlists/')({
	pendingMs: 150,
	pendingMinMs: 300,
	loader: async ({ context }) => {
		const first = await context.queryClient.query({
			...playlistsFirstPageQuery(),
			staleTime: 'static'
		});

		return { first };
	},
	head: () => ({
		meta: [{ title: 'Playlists · trackdash' }]
	}),
	pendingComponent: () => (
		<GridPageSkeleton circular={false} count={12} square />
	),
	errorComponent: ({ error }) => <RouteError error={error} />,
	component: PlaylistsPage
});

function PlaylistsPage() {
	const { first } = Route.useLoaderData();
	const { data, fetchNextPage, hasNextPage, isFetchingNextPage, isFetching } =
		useInfiniteQuery({
			...playlistsInfiniteQuery(),
			initialData: {
				pages: [first],
				pageParams: [0]
			}
		});

	const playlists = data?.pages.flatMap((page) => page.items) ?? [];
	const total = data?.pages[0]?.total ?? 0;
	const ambient = playlists
		.slice(0, 3)
		.flatMap((playlist) => playlist.images.slice(-1));

	return (
		<>
			<AmbientBackdrop images={ambient} />
			<div className="space-y-5">
				<PageHeader
					description={`${formatNumber(total)} playlists in your library, from saved mixes to your own.`}
					eyebrow="Library"
					title="Playlists"
				/>

				{playlists.length > 0 ? (
					<>
						<CardGrid columns={5}>
							{playlists.map((playlist) => (
								<PlaylistCard key={playlist.id} playlist={playlist} />
							))}
							{isFetchingNextPage &&
								Array.from({ length: 4 }, (_, index) => (
									<div className="space-y-2 p-1" key={`next-${index}`}>
										<Skeleton className="aspect-square w-full rounded-[1.15rem]" />
										<Skeleton className="h-3.5 w-3/4" />
										<Skeleton className="h-2.5 w-1/2" />
									</div>
								))}
						</CardGrid>

						<div className="flex justify-center pt-2">
							{hasNextPage ? (
								<Button
									disabled={isFetchingNextPage || isFetching}
									onClick={() => fetchNextPage()}
									variant="secondary"
								>
									{isFetchingNextPage ? 'Loading' : 'Load more'}
								</Button>
							) : (
								<p className="text-[0.78rem] text-[var(--muted-foreground)]">
									You have reached the end of your library.
								</p>
							)}
						</div>
					</>
				) : (
					<EmptyState
						description="Create a playlist on Spotify and it will show up here."
						icon={ListMusic}
						title="No playlists yet"
					/>
				)}
			</div>
		</>
	);
}
