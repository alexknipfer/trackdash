import { Link } from '@tanstack/react-router';
import {
	ListRow,
	ListRowArt,
	ListRowAside,
	ListRowChevron,
	ListRowCopy,
	ListRowMeta,
	ListRowTitle
} from '#/components/list-row';
import { formatCompactNumber, getImageBySize } from '#/lib/format';
import type { SpotifyArtist } from '#/types/spotify';

type Props = {
	artist: SpotifyArtist;
	rank?: number;
};

export function ArtistRow({ artist, rank }: Props) {
	const image = getImageBySize(artist.images, 96);

	return (
		<ListRow
			render={
				<Link
					params={{ artistId: artist.id }}
					to="/dashboard/artists/$artistId"
				/>
			}
		>
			<ListRowArt rank={rank} round src={image} />
			<ListRowCopy>
				<ListRowTitle>{artist.name}</ListRowTitle>
				<ListRowMeta>
					{formatCompactNumber(artist.followers.total)} followers
				</ListRowMeta>
			</ListRowCopy>
			<ListRowAside>
				<ListRowChevron />
			</ListRowAside>
		</ListRow>
	);
}
