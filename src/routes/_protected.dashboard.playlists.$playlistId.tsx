import { useInfiniteQuery, useQuery } from '@tanstack/react-query';
import { createFileRoute, Link } from '@tanstack/react-router';
import { ArrowLeft, ListMusic, Music2 } from 'lucide-react';
import { AmbientBackdrop } from '#/components/ambient-backdrop';
import { SpotifyMark } from '#/components/brand/spotify-mark';
import { EmptyState } from '#/components/empty-state';
import { RouteError } from '#/components/error-state';
import { GlassPanel } from '#/components/glass-panel';
import { HeroPanel } from '#/components/hero-panel';
import { DetailPageSkeleton } from '#/components/page-skeletons';
import { Skeleton } from '#/components/skeleton';
import { TrackRow } from '#/components/track-row';
import { Button } from '#/components/ui/button';
import {
	formatNumber,
	getImageBySize,
	millisToMinutesAndSeconds,
	stripHtml
} from '#/lib/format';
import {
	playlistQuery,
	playlistTracksFirstPageQuery,
	playlistTracksInfiniteQuery
} from '#/lib/spotify/queries';

export const Route = createFileRoute(
	'/_protected/dashboard/playlists/$playlistId'
)({
	pendingMs: 150,
	pendingMinMs: 300,
	loader: async ({ context, params }) => {
		const [playlist, firstTracks] = await Promise.all([
			context.queryClient.query({
				...playlistQuery(params.playlistId),
				staleTime: 'static'
			}),
			context.queryClient.query({
				...playlistTracksFirstPageQuery(params.playlistId),
				staleTime: 'static'
			})
		]);

		return { firstTracks, playlist };
	},
	head: ({ loaderData }) => ({
		meta: [{ title: `${loaderData?.playlist.name ?? 'Playlist'} · trackdash` }]
	}),
	pendingComponent: () => <DetailPageSkeleton />,
	errorComponent: ({ error }) => <RouteError error={error} />,
	component: PlaylistDetailPage
});

function PlaylistDetailPage() {
	const { playlistId } = Route.useParams();
	const { firstTracks, playlist: initialPlaylist } = Route.useLoaderData();
	const { data: playlist = initialPlaylist } = useQuery({
		...playlistQuery(playlistId),
		initialData: initialPlaylist
	});

	const { data, fetchNextPage, hasNextPage, isFetchingNextPage } =
		useInfiniteQuery({
			...playlistTracksInfiniteQuery(playlistId),
			initialData: {
				pages: [firstTracks],
				pageParams: [0]
			}
		});

	const cover = getImageBySize(playlist.images, 640);
	const description = stripHtml(playlist.description);
	const tracks = (data?.pages ?? [])
		.flatMap((page) => page.items)
		.flatMap((item) => (item.track ? [item.track] : []));
	const owner = playlist.owner.display_name || 'Spotify';
	const loadedAllTracks = tracks.length >= playlist.tracks.total;
	const totalDuration = tracks.reduce(
		(total, track) => total + track.duration_ms,
		0
	);

	return (
		<>
			<AmbientBackdrop images={[playlist.images.at(-1)]} />

			<div className="space-y-4">
				<Link
					className="inline-flex items-center gap-1.5 text-[0.8rem] font-semibold text-[var(--muted-foreground)] transition-colors hover:text-[var(--foreground)]"
					to="/dashboard/playlists"
				>
					<ArrowLeft className="size-3.5" aria-hidden="true" />
					All playlists
				</Link>

				<GlassPanel radius="hero">
					<HeroPanel>
						{cover ? (
							<img
								alt={`${playlist.name} cover`}
								className="size-40 shrink-0 rounded-[1.5rem] object-cover shadow-[0_28px_66px_-28px_rgba(0,0,0,0.75)] sm:size-48"
								height={480}
								src={cover}
								width={480}
							/>
						) : (
							<span className="grid size-40 shrink-0 place-items-center rounded-[1.5rem] bg-[var(--muted)] text-[var(--muted-foreground)] sm:size-48">
								<ListMusic className="size-10" aria-hidden="true" />
							</span>
						)}

						<div className="min-w-0 flex-1">
							<p className="font-semibold text-[0.66rem] text-[var(--muted-foreground)] uppercase tracking-[0.14em]">
								Playlist · {owner}
							</p>
							<h1 className="mt-1 font-semibold text-[clamp(1.8rem,6vw,3rem)] leading-[0.98] tracking-[-0.04em]">
								{playlist.name}
							</h1>
							{description && (
								<p className="mt-2 line-clamp-3 max-w-2xl text-[0.9rem] text-[var(--muted-foreground)]">
									{description}
								</p>
							)}
							<p className="mt-2 text-[0.8rem] text-[var(--muted-foreground)]">
								{formatNumber(playlist.tracks.total)} tracks
								{loadedAllTracks && totalDuration > 0
									? ` · ${millisToMinutesAndSeconds(totalDuration)} total`
									: ''}
								{playlist.followers
									? ` · ${formatNumber(playlist.followers.total)} followers`
									: ''}
							</p>
							<div className="mt-4">
								<Button
									render={
										<a
											href={playlist.external_urls.spotify}
											rel="noopener noreferrer"
											target="_blank"
										/>
									}
									size="sm"
									variant="primary"
								>
									<SpotifyMark />
									Open in Spotify
								</Button>
							</div>
						</div>
					</HeroPanel>
				</GlassPanel>

				{tracks.length > 0 ? (
					<GlassPanel className="px-2 py-2">
						{tracks.map((track, index) => (
							<TrackRow
								key={`${track.id}-${index}`}
								rank={index + 1}
								track={track}
							/>
						))}
						{isFetchingNextPage &&
							Array.from({ length: 3 }, (_, index) => (
								<div
									className="flex items-center gap-3 px-1 py-2"
									key={`track-skeleton-${index}`}
								>
									<Skeleton className="size-12 shrink-0" />
									<div className="flex-1 space-y-2">
										<Skeleton className="h-3.5 w-2/5" />
										<Skeleton className="h-3 w-1/4" />
									</div>
								</div>
							))}
					</GlassPanel>
				) : (
					<EmptyState
						description="This playlist does not have any playable tracks right now."
						icon={Music2}
						title="Empty playlist"
					/>
				)}

				{hasNextPage && (
					<div className="flex justify-center pt-1">
						<Button
							disabled={isFetchingNextPage}
							onClick={() => fetchNextPage()}
							variant="secondary"
						>
							{isFetchingNextPage ? 'Loading' : 'Load more tracks'}
						</Button>
					</div>
				)}
				{isFetchingNextPage && (
					<p className="text-center text-[0.75rem] text-[var(--muted-foreground)]">
						Fetching more tracks…
					</p>
				)}
			</div>
		</>
	);
}
