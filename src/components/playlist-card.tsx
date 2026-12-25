import { Link } from '@tanstack/react-router';
import { ListMusic } from 'lucide-react';
import { ExternalLinkButton } from '#/components/external-link-button';
import { formatNumber, getImageBySize } from '#/lib/format';
import { cn } from '#/lib/utils';
import type { SpotifyPlaylist } from '#/types/spotify';

type Props = {
	playlist: SpotifyPlaylist;
	className?: string;
};

export function PlaylistCard({ playlist, className }: Props) {
	const image = getImageBySize(playlist.images, 300);
	const owner = playlist.owner.display_name || 'Spotify';

	return (
		<article className={cn('playlist-card group relative', className)}>
			<Link
				className="playlist-card__link"
				params={{ playlistId: playlist.id }}
				to="/dashboard/playlists/$playlistId"
			>
				<span className="playlist-card__art-wrap">
					{image ? (
						<img
							alt={`${playlist.name} cover`}
							className="playlist-card__art"
							height={300}
							loading="lazy"
							src={image}
							width={300}
						/>
					) : (
						<span className="playlist-card__art playlist-card__art--empty">
							<ListMusic aria-hidden="true" className="size-8" />
						</span>
					)}
				</span>
				<span className="playlist-card__name">{playlist.name}</span>
				<span className="playlist-card__meta">
					{formatNumber(playlist.tracks.total)}{' '}
					{playlist.tracks.total === 1 ? 'track' : 'tracks'} · {owner}
				</span>
			</Link>
			<div className="playlist-card__external">
				<ExternalLinkButton
					href={playlist.external_urls.spotify}
					label={`Open ${playlist.name} on Spotify`}
				/>
			</div>
		</article>
	);
}
