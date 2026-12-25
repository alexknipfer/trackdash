import { Link } from '@tanstack/react-router';
import type { ReactNode } from 'react';
import {
	ListRow,
	ListRowArt,
	ListRowAside,
	ListRowChevron,
	ListRowCopy,
	ListRowMeta,
	ListRowTitle
} from '#/components/list-row';
import {
	formatRelativeTime,
	getImageBySize,
	millisToMinutesAndSeconds
} from '#/lib/format';
import type { SpotifyTimeRange, SpotifyTrack } from '#/types/spotify';

type Props = {
	track: SpotifyTrack;
	rank?: number;
	secondary?: ReactNode;
	playedAt?: string;
	showDuration?: boolean;
	search?: { time_range: SpotifyTimeRange };
	className?: string;
};

export function TrackRow({
	track,
	rank,
	secondary,
	playedAt,
	showDuration = true,
	search,
	className
}: Props) {
	const cover = getImageBySize(track.album.images, 96, undefined);
	const artists = track.artists.map((artist) => artist.name).join(', ');
	// A track without an id is not playable, so the row stays a plain div.
	const render = track.id ? (
		<Link
			params={{ trackId: track.id }}
			{...(search ? { search } : {})}
			to="/dashboard/tracks/$trackId"
		/>
	) : undefined;

	return (
		<ListRow className={className} render={render}>
			<ListRowArt rank={rank} src={cover} />
			<ListRowCopy>
				<ListRowTitle>{track.name}</ListRowTitle>
				<ListRowMeta>
					{secondary ?? (
						<>
							{artists}
							<span aria-hidden="true"> · </span>
							{track.album.name}
						</>
					)}
				</ListRowMeta>
			</ListRowCopy>
			<ListRowAside>
				{playedAt && (
					<span className="hidden text-[0.72rem] whitespace-nowrap sm:inline">
						{formatRelativeTime(playedAt)}
					</span>
				)}
				{showDuration && (
					<span className="text-[0.78rem] tabular-nums">
						{millisToMinutesAndSeconds(track.duration_ms)}
					</span>
				)}
				{track.id && <ListRowChevron />}
			</ListRowAside>
		</ListRow>
	);
}
