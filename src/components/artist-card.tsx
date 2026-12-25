import { Link } from '@tanstack/react-router';
import { ExternalLinkButton } from '#/components/external-link-button';
import { formatCompactNumber, getImageBySize } from '#/lib/format';
import { cn } from '#/lib/utils';
import type { SpotifyArtist } from '#/types/spotify';

type Props = {
	artist: SpotifyArtist;
	rank?: number;
	className?: string;
};

export function ArtistCard({ artist, rank, className }: Props) {
	const image = getImageBySize(artist.images, 320);

	return (
		<article className={cn('artist-card group relative', className)}>
			<Link
				className="artist-card__link"
				params={{ artistId: artist.id }}
				to="/dashboard/artists/$artistId"
			>
				<span className="artist-card__art-wrap">
					{image ? (
						<img
							alt={`${artist.name} artwork`}
							className="artist-card__art"
							height={320}
							loading="lazy"
							src={image}
							width={320}
						/>
					) : (
						<span className="artist-card__art artist-card__art--empty" />
					)}
					{typeof rank === 'number' && (
						<span className="artist-card__rank" aria-hidden="true">
							{rank}
						</span>
					)}
				</span>
				<span className="artist-card__name">{artist.name}</span>
				<span className="artist-card__meta">
					{formatCompactNumber(artist.followers.total)} followers
				</span>
			</Link>
			<div className="artist-card__external">
				<ExternalLinkButton
					href={artist.external_urls.spotify}
					label={`Open ${artist.name} on Spotify`}
				/>
			</div>
		</article>
	);
}
