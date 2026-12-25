import { Link } from '@tanstack/react-router';
import { ChevronRight } from 'lucide-react';
import { formatCompactNumber, getImageBySize } from '#/lib/format';
import type { SpotifyArtist } from '#/types/spotify';

type Props = {
	artist: SpotifyArtist;
	rank?: number;
};

export function ArtistRow({ artist, rank }: Props) {
	const image = getImageBySize(artist.images, 96);

	return (
		<Link
			className="track-row"
			params={{ artistId: artist.id }}
			to="/dashboard/artists/$artistId"
		>
			<span className="track-row__art-wrap">
				{image ? (
					<img
						alt=""
						className="track-row__art rounded-full"
						height={48}
						loading="lazy"
						src={image}
						width={48}
					/>
				) : (
					<span className="track-row__art track-row__art--empty rounded-full" />
				)}
				{typeof rank === 'number' && (
					<span className="track-row__rank" aria-hidden="true">
						{rank}
					</span>
				)}
			</span>
			<span className="track-row__copy">
				<span className="track-row__title">{artist.name}</span>
				<span className="track-row__meta">
					{formatCompactNumber(artist.followers.total)} followers
				</span>
			</span>
			<span className="track-row__aside">
				<ChevronRight
					aria-hidden="true"
					className="track-row__chevron size-4"
				/>
			</span>
		</Link>
	);
}
