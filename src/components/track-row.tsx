import { Link } from '@tanstack/react-router';
import { ChevronRight } from 'lucide-react';
import type { ReactNode } from 'react';
import {
	formatRelativeTime,
	getImageBySize,
	millisToMinutesAndSeconds
} from '#/lib/format';
import { cn } from '#/lib/utils';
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
	const primary = (
		<>
			<span className="track-row__art-wrap">
				{cover ? (
					<img
						alt=""
						className="track-row__art"
						height={48}
						loading="lazy"
						src={cover}
						width={48}
					/>
				) : (
					<span className="track-row__art track-row__art--empty" />
				)}
				{typeof rank === 'number' && (
					<span className="track-row__rank" aria-hidden="true">
						{rank}
					</span>
				)}
			</span>
			<span className="track-row__copy">
				<span className="track-row__title">{track.name}</span>
				<span className="track-row__meta">
					{secondary ?? (
						<>
							{artists}
							<span aria-hidden="true"> · </span>
							{track.album.name}
						</>
					)}
				</span>
			</span>
		</>
	);

	const meta = (
		<span className="track-row__aside">
			{playedAt && (
				<span className="track-row__played">
					{formatRelativeTime(playedAt)}
				</span>
			)}
			{showDuration && (
				<span className="track-row__duration">
					{millisToMinutesAndSeconds(track.duration_ms)}
				</span>
			)}
			{track.id && (
				<ChevronRight
					aria-hidden="true"
					className="track-row__chevron size-4"
				/>
			)}
		</span>
	);

	const classes = cn('track-row', className);

	if (!track.id) {
		return (
			<div className={classes}>
				{primary}
				{meta}
			</div>
		);
	}

	return (
		<Link
			className={classes}
			params={{ trackId: track.id }}
			{...(search ? { search } : {})}
			to="/dashboard/tracks/$trackId"
		>
			{primary}
			{meta}
		</Link>
	);
}
