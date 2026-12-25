import { useQuery } from '@tanstack/react-query';
import { createFileRoute, Link } from '@tanstack/react-router';
import {
	ArrowUpRight,
	Disc3,
	ExternalLink,
	ListMusic,
	UserRound,
	UsersRound
} from 'lucide-react';
import { AmbientBackdrop } from '#/components/ambient-backdrop';
import { ArtistRow } from '#/components/artist-row';
import { SpotifyMark } from '#/components/brand/spotify-mark';
import { EmptyState } from '#/components/empty-state';
import { RouteError } from '#/components/error-state';
import { GlassPanel } from '#/components/glass-panel';
import { PageHeader } from '#/components/page-header';
import { OverviewSkeleton } from '#/components/page-skeletons';
import { StatTile } from '#/components/stat-tile';
import { TrackRow } from '#/components/track-row';
import { Avatar, AvatarFallback, AvatarImage } from '#/components/ui/avatar';
import { Button } from '#/components/ui/button';
import {
	formatCompactNumber,
	formatNumber,
	getImageBySize,
	getInitials
} from '#/lib/format';
import { dashboardQuery } from '#/lib/spotify/queries';

export const Route = createFileRoute('/_protected/dashboard/')({
	pendingMs: 150,
	pendingMinMs: 300,
	loader: async ({ context }) => {
		await context.queryClient.ensureQueryData(dashboardQuery());
	},
	head: () => ({
		meta: [{ title: 'Overview · trackdash' }]
	}),
	pendingComponent: OverviewSkeleton,
	errorComponent: ({ error }) => <RouteError error={error} />,
	component: OverviewPage
});

function OverviewPage() {
	const { data } = useQuery(dashboardQuery());

	if (!data) {
		return <OverviewSkeleton />;
	}

	const { profile, followingCount, playlistCount, topArtists, topTracks } =
		data;
	const name = profile.display_name?.trim() || 'listener';
	const firstName = name.split(/\s+/)[0];
	const avatar = getImageBySize(profile.images, 160);
	const topGenres = data.topGenres.length ? data.topGenres[0] : '—';

	const ambientImages = [
		...topArtists.slice(0, 2).flatMap((artist) => artist.images.slice(-1)),
		...topTracks.slice(0, 1).flatMap((track) => track.album.images.slice(-1))
	];

	return (
		<>
			<AmbientBackdrop images={ambientImages} />

			<div className="space-y-4">
				<PageHeader
					eyebrow="Overview"
					title={`Welcome back, ${firstName}`}
					description="A snapshot of what you have had on repeat lately."
				/>

				<GlassPanel className="overflow-hidden" radius="hero">
					<div className="hero-panel">
						<Avatar className="size-20 border border-[var(--glass-stroke)] shadow-[0_18px_36px_-18px_rgba(0,0,0,0.6)] sm:size-24">
							{avatar ? <AvatarImage src={avatar} alt="" /> : null}
							<AvatarFallback>{getInitials(name)}</AvatarFallback>
						</Avatar>

						<div className="min-w-0 flex-1">
							<p className="font-semibold text-[0.66rem] text-[var(--muted-foreground)] uppercase tracking-[0.14em]">
								{profile.email}
							</p>
							<h2 className="mt-1 font-semibold text-[clamp(1.7rem,5vw,2.5rem)] leading-[1.02] tracking-[-0.035em]">
								{name}
							</h2>
							<p className="mt-2 text-[0.9rem] text-[var(--muted-foreground)]">
								{formatNumber(profile.followers.total)} followers ·{' '}
								{formatNumber(followingCount)} following ·{' '}
								{formatNumber(playlistCount)} playlists
							</p>
							<div className="mt-4 flex flex-wrap items-center gap-2">
								<Button
									render={<Link to="/dashboard/profile" />}
									size="sm"
									variant="secondary"
								>
									<UserRound aria-hidden="true" />
									Profile
								</Button>
								<Button
									render={
										<a
											href={profile.external_urls?.spotify}
											rel="noopener noreferrer"
											target="_blank"
										/>
									}
									size="sm"
									variant="secondary"
								>
									<SpotifyMark />
									Open Spotify
								</Button>
							</div>
						</div>
					</div>
				</GlassPanel>

				<div className="stat-grid">
					<StatTile
						icon={UsersRound}
						label="Followers"
						value={formatCompactNumber(profile.followers.total)}
					/>
					<StatTile
						icon={UserRound}
						label="Following"
						value={formatCompactNumber(followingCount)}
					/>
					<StatTile
						icon={ListMusic}
						label="Playlists"
						value={formatNumber(playlistCount)}
					/>
					<StatTile icon={Disc3} label="Top genre" value={topGenres} />
				</div>

				<div className="grid gap-4 lg:grid-cols-2">
					<GlassPanel className="pb-2">
						<div className="section-heading">
							<h2>Top artists</h2>
							<Link
								className="section-link"
								search={{ time_range: 'long_term' }}
								to="/dashboard/artists"
							>
								See all
								<ArrowUpRight
									aria-hidden="true"
									className="ml-1 inline size-3"
								/>
							</Link>
						</div>
						<div className="px-2">
							{topArtists.length > 0 ? (
								topArtists
									.slice(0, 10)
									.map((artist, index) => (
										<ArtistRow
											artist={artist}
											key={artist.id}
											rank={index + 1}
										/>
									))
							) : (
								<EmptyState
									className="mx-2 mb-3 border-0 bg-transparent shadow-none"
									description="Play a few artists on Spotify and they will show up here."
									icon={UsersRound}
									title="No top artists yet"
								/>
							)}
						</div>
					</GlassPanel>

					<GlassPanel className="pb-2">
						<div className="section-heading">
							<h2>Top tracks</h2>
							<Link
								className="section-link"
								search={{ time_range: 'long_term' }}
								to="/dashboard/tracks"
							>
								See all
								<ArrowUpRight
									aria-hidden="true"
									className="ml-1 inline size-3"
								/>
							</Link>
						</div>
						<div className="px-2">
							{topTracks.length > 0 ? (
								topTracks
									.slice(0, 10)
									.map((track, index) => (
										<TrackRow
											key={`${track.id}-${index}`}
											rank={index + 1}
											track={track}
										/>
									))
							) : (
								<EmptyState
									className="mx-2 mb-3 border-0 bg-transparent shadow-none"
									description="Your most played tracks will land here after a little listening."
									icon={Disc3}
									title="No top tracks yet"
								/>
							)}
						</div>
					</GlassPanel>
				</div>

				<GlassPanel className="flex flex-col items-start justify-between gap-3 p-4 sm:flex-row sm:items-center">
					<div>
						<h2 className="font-semibold text-[0.95rem]">
							Your playlist library
						</h2>
						<p className="mt-0.5 text-[0.82rem] text-[var(--muted-foreground)]">
							Browse {formatNumber(playlistCount)} playlists, covers and all.
						</p>
					</div>
					<Button
						render={<Link to="/dashboard/playlists" />}
						size="sm"
						variant="secondary"
					>
						<ListMusic aria-hidden="true" />
						Browse playlists
						<ExternalLink aria-hidden="true" className="size-3" />
					</Button>
				</GlassPanel>
			</div>
		</>
	);
}
