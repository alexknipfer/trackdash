import { useQuery } from '@tanstack/react-query';
import { createFileRoute, Link } from '@tanstack/react-router';
import { ArrowLeft, Disc3, Headphones, TrendingUp } from 'lucide-react';
import { z } from 'zod';
import { AmbientBackdrop } from '#/components/ambient-backdrop';
import { SpotifyMark } from '#/components/brand/spotify-mark';
import { Chip, ChipRow } from '#/components/chip';
import { EmptyState } from '#/components/empty-state';
import { RouteError } from '#/components/error-state';
import { GlassPanel } from '#/components/glass-panel';
import { HeroPanel } from '#/components/hero-panel';
import { DetailPageSkeleton } from '#/components/page-skeletons';
import { SectionHeading } from '#/components/section-heading';
import { StatTile } from '#/components/stat-tile';
import { TrackRow } from '#/components/track-row';
import { Button } from '#/components/ui/button';
import {
	formatCompactNumber,
	formatNumber,
	getImageBySize
} from '#/lib/format';
import { artistQuery } from '#/lib/spotify/queries';
import { spotifyTimeRangeSchema } from '#/types/spotify';

const detailSearchSchema = z.object({
	time_range: spotifyTimeRangeSchema.optional()
});

export const Route = createFileRoute('/_protected/dashboard/artists/$artistId')(
	{
		validateSearch: (search) => detailSearchSchema.parse(search),
		pendingMs: 150,
		pendingMinMs: 300,
		loader: async ({ context, params }) =>
			context.queryClient.query({
				...artistQuery(params.artistId),
				staleTime: 'static'
			}),
		head: ({ loaderData }) => ({
			meta: [
				{
					title: `${loaderData?.artist.name ?? 'Artist'} · trackdash`
				}
			]
		}),
		pendingComponent: () => <DetailPageSkeleton circular />,
		errorComponent: ({ error }) => <RouteError error={error} />,
		component: ArtistDetailPage
	}
);

function ArtistDetailPage() {
	const { artistId } = Route.useParams();
	const { time_range } = Route.useSearch();
	const { data } = useQuery(artistQuery(artistId));

	if (!data) {
		return <DetailPageSkeleton circular />;
	}

	const { artist, topTracks } = data;
	const image = getImageBySize(artist.images, 640);
	const tracks = topTracks.filter((track) => Boolean(track.id));

	return (
		<>
			<AmbientBackdrop images={[artist.images.at(-1)]} />

			<div className="space-y-4">
				<Link
					className="inline-flex items-center gap-1.5 text-[0.8rem] font-semibold text-[var(--muted-foreground)] transition-colors hover:text-[var(--foreground)]"
					search={{ time_range: time_range ?? 'long_term' }}
					to="/dashboard/artists"
				>
					<ArrowLeft className="size-3.5" aria-hidden="true" />
					All artists
				</Link>

				<GlassPanel radius="hero">
					<HeroPanel>
						{image ? (
							<img
								alt={`${artist.name} portrait`}
								className="size-40 shrink-0 rounded-full object-cover shadow-[0_26px_60px_-26px_rgba(0,0,0,0.7)] sm:size-48"
								height={480}
								src={image}
								width={480}
							/>
						) : (
							<span className="size-40 shrink-0 rounded-full bg-[var(--muted)] sm:size-48" />
						)}

						<div className="min-w-0 flex-1">
							<p className="font-semibold text-[0.66rem] text-[var(--muted-foreground)] uppercase tracking-[0.14em]">
								Artist
							</p>
							<h1 className="mt-1 font-semibold text-[clamp(1.9rem,6vw,3.1rem)] leading-[0.98] tracking-[-0.04em]">
								{artist.name}
							</h1>

							<ChipRow className="mt-3">
								{artist.genres.length > 0 ? (
									artist.genres
										.slice(0, 5)
										.map((genre) => <Chip key={genre}>{genre}</Chip>)
								) : (
									<Chip>No genres listed</Chip>
								)}
							</ChipRow>

							<div className="mt-4">
								<Button
									render={
										<a
											href={artist.external_urls.spotify}
											rel="noopener noreferrer"
											target="_blank"
										/>
									}
									size="sm"
									variant="primary"
								>
									<SpotifyMark />
									Listen on Spotify
								</Button>
							</div>
						</div>
					</HeroPanel>
				</GlassPanel>

				<div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
					<StatTile
						icon={Headphones}
						label="Followers"
						value={formatCompactNumber(artist.followers.total)}
					/>
					<StatTile
						icon={TrendingUp}
						label="Popularity"
						value={`${formatNumber(artist.popularity)}%`}
					/>
					<StatTile
						icon={Disc3}
						label="Top tracks"
						value={formatNumber(tracks.length)}
					/>
					<StatTile
						icon={TrendingUp}
						label="Genres"
						value={formatNumber(artist.genres.length)}
					/>
				</div>

				<GlassPanel className="pb-2">
					<SectionHeading title="Top tracks">
						<p className="text-[0.75rem] text-[var(--muted-foreground)]">
							Popular with listeners
						</p>
					</SectionHeading>
					<div className="px-2">
						{tracks.length > 0 ? (
							tracks
								.slice(0, 10)
								.map((track, index) => (
									<TrackRow
										key={`${track.id}-${index}`}
										rank={index + 1}
										search={{ time_range: time_range ?? 'long_term' }}
										track={track}
									/>
								))
						) : (
							<EmptyState
								className="mx-2 mb-3 border-0 bg-transparent shadow-none"
								description="Spotify does not have top tracks for this artist right now."
								icon={Disc3}
								title="No top tracks available"
							/>
						)}
					</div>
				</GlassPanel>
			</div>
		</>
	);
}
