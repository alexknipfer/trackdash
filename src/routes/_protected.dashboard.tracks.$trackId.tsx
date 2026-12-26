import { useQuery } from '@tanstack/react-query';
import { createFileRoute, Link } from '@tanstack/react-router';
import {
	ArrowLeft,
	Clock3,
	Disc3,
	Gauge,
	Music2,
	Radio,
	TrendingUp
} from 'lucide-react';
import { Fragment } from 'react';
import { z } from 'zod';
import { AmbientBackdrop } from '#/components/ambient-backdrop';
import { SpotifyMark } from '#/components/brand/spotify-mark';
import { AudioFeaturesRadar } from '#/components/charts/audio-features-radar';
import { RouteError } from '#/components/error-state';
import { GlassPanel } from '#/components/glass-panel';
import { HeroPanel } from '#/components/hero-panel';
import { DetailPageSkeleton } from '#/components/page-skeletons';
import { StatTile } from '#/components/stat-tile';
import { Button } from '#/components/ui/button';
import {
	formatNumber,
	getImageBySize,
	millisToMinutesAndSeconds
} from '#/lib/format';
import { trackQuery } from '#/lib/spotify/queries';
import { describeKey, spotifyTimeRangeSchema } from '#/types/spotify';

const detailSearchSchema = z.object({
	time_range: spotifyTimeRangeSchema.optional()
});

export const Route = createFileRoute('/_protected/dashboard/tracks/$trackId')({
	validateSearch: (search) => detailSearchSchema.parse(search),
	pendingMs: 150,
	pendingMinMs: 300,
	loader: async ({ context, params }) =>
		context.queryClient.query({
			...trackQuery(params.trackId),
			staleTime: 'static'
		}),
	head: ({ loaderData }) => ({
		meta: [{ title: `${loaderData?.track.name ?? 'Track'} · trackdash` }]
	}),
	pendingComponent: () => <DetailPageSkeleton />,
	errorComponent: ({ error }) => <RouteError error={error} />,
	component: TrackDetailPage
});

function TrackDetailPage() {
	const { trackId } = Route.useParams();
	const { time_range } = Route.useSearch();
	const { data } = useQuery(trackQuery(trackId));

	if (!data) {
		return <DetailPageSkeleton />;
	}

	const { track, audioFeatures } = data;
	const cover = getImageBySize(track.album.images, 640);
	const releaseYear = track.album.release_date?.slice(0, 4);
	const artists = track.artists.filter((artist) => Boolean(artist.id));

	return (
		<>
			<AmbientBackdrop images={[track.album.images.at(-1)]} />

			<div className="space-y-4">
				<Link
					className="inline-flex items-center gap-1.5 text-[0.8rem] font-semibold text-[var(--muted-foreground)] transition-colors hover:text-[var(--foreground)]"
					search={{ time_range: time_range ?? 'long_term' }}
					to="/dashboard/tracks"
				>
					<ArrowLeft className="size-3.5" aria-hidden="true" />
					All tracks
				</Link>

				<GlassPanel radius="hero">
					<HeroPanel>
						{cover ? (
							<img
								alt={`${track.album.name} cover`}
								className="size-44 shrink-0 rounded-[1.5rem] object-cover shadow-[0_28px_66px_-28px_rgba(0,0,0,0.75)] sm:size-56"
								height={448}
								src={cover}
								width={448}
							/>
						) : (
							<span className="size-44 shrink-0 rounded-[1.5rem] bg-[var(--muted)] sm:size-56" />
						)}

						<div className="min-w-0 flex-1">
							<p className="font-semibold text-[0.66rem] text-[var(--muted-foreground)] uppercase tracking-[0.14em]">
								Track
							</p>
							<h1 className="mt-1 font-semibold text-[clamp(1.8rem,6vw,3rem)] leading-[0.98] tracking-[-0.04em]">
								{track.name}
							</h1>
							<p className="mt-2 text-[0.95rem] text-[var(--muted-foreground)]">
								{artists.length > 0
									? artists.map((artist, index) => (
											<Fragment key={artist.id}>
												{index > 0 && <span aria-hidden="true">, </span>}
												<Link
													className="font-semibold text-[var(--foreground)] underline decoration-transparent decoration-1 underline-offset-4 transition-colors hover:decoration-current"
													params={{ artistId: artist.id }}
													search={{ time_range }}
													to="/dashboard/artists/$artistId"
												>
													{artist.name}
												</Link>
											</Fragment>
										))
									: track.artists.map((artist) => artist.name).join(', ')}
							</p>
							<p className="mt-1 text-[0.85rem] text-[var(--muted-foreground)]">
								{track.album.name}
								{releaseYear ? ` · ${releaseYear}` : ''}
							</p>

							<div className="mt-4">
								<Button
									render={
										<a
											href={track.external_urls.spotify}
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

				<div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6">
					<StatTile
						icon={TrendingUp}
						label="Popularity"
						value={`${formatNumber(track.popularity ?? 0)}%`}
					/>
					<StatTile
						icon={Clock3}
						label="Duration"
						value={millisToMinutesAndSeconds(track.duration_ms)}
					/>
					<StatTile
						icon={Gauge}
						label="Tempo"
						value={
							audioFeatures ? `${Math.round(audioFeatures.tempo)} BPM` : '—'
						}
					/>
					<StatTile
						icon={Radio}
						label="Loudness"
						value={
							audioFeatures ? `${audioFeatures.loudness.toFixed(1)} dB` : '—'
						}
					/>
					<StatTile
						icon={Music2}
						label="Key"
						value={
							audioFeatures
								? describeKey(audioFeatures.key, audioFeatures.mode)
								: '—'
						}
					/>
					<StatTile
						icon={Disc3}
						label="Time signature"
						value={audioFeatures ? `${audioFeatures.time_signature}/4` : '—'}
					/>
				</div>

				<GlassPanel className="p-5 sm:p-6">
					{audioFeatures ? (
						<AudioFeaturesRadar audioFeatures={audioFeatures} />
					) : (
						<div className="flex flex-col items-start gap-2">
							<h2 className="font-semibold text-[1.05rem] tracking-[-0.02em]">
								Audio features
							</h2>
							<p className="max-w-xl text-[0.88rem] text-[var(--muted-foreground)]">
								Spotify no longer shares audio features for this app, so tempo,
								loudness, key, and the radar chart are unavailable. Everything
								else still works.
							</p>
						</div>
					)}
				</GlassPanel>
			</div>
		</>
	);
}
