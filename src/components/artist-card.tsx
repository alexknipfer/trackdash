import { Link } from '@tanstack/react-router';
import { ExternalLinkButton } from '#/components/external-link-button';
import { formatCompactNumber, getImageBySize } from '#/lib/format';
import { cn } from '#/lib/utils';
import type { SpotifyArtist, SpotifyTimeRange } from '#/types/spotify';

type Props = {
	artist: SpotifyArtist;
	rank?: number;
	search?: { time_range: SpotifyTimeRange };
	className?: string;
};

export function ArtistCard({ artist, rank, search, className }: Props) {
	const image = getImageBySize(artist.images, 300);

	return (
		<article className={cn('group relative', className)}>
			<Link
				className="flex flex-col items-center gap-[0.55rem] px-[0.3rem] pt-[0.55rem] pb-[0.7rem] rounded-[1.4rem] text-inherit no-underline transition-[transform,background-color] duration-[260ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:bg-[var(--row-hover)] motion-reduce:hover:translate-y-0"
				params={{ artistId: artist.id }}
				{...(search ? { search } : {})}
				to="/dashboard/artists/$artistId"
			>
				<span className="relative block w-full">
					{image ? (
						<img
							alt={`${artist.name} artwork`}
							className="block aspect-square w-full rounded-full object-cover shadow-[0_18px_40px_-22px_rgba(10,10,28,0.7)]"
							height={300}
							loading="lazy"
							src={image}
							width={300}
						/>
					) : (
						<span className="block aspect-square w-full rounded-full bg-[var(--muted)] object-cover shadow-[0_18px_40px_-22px_rgba(10,10,28,0.7)]" />
					)}
					{typeof rank === 'number' && (
						<span
							aria-hidden="true"
							className="absolute top-[6%] left-[4%] grid h-[1.55rem] min-w-[1.55rem] place-items-center rounded-pill border border-[var(--glass-stroke)] bg-[var(--glass-fill-strong)] px-[0.3rem] text-[0.66rem] font-bold text-[var(--foreground)] shadow-[0_4px_12px_-6px_rgba(0,0,0,0.5)] backdrop-blur-[10px]"
						>
							{rank}
						</span>
					)}
				</span>
				<span className="max-w-full overflow-hidden text-center text-[0.9rem] font-semibold text-[var(--foreground)] tracking-[-0.01em] text-ellipsis whitespace-nowrap">
					{artist.name}
				</span>
				<span className="text-[0.72rem] text-[var(--muted-foreground)]">
					{formatCompactNumber(artist.followers.total)} followers
				</span>
			</Link>
			<div className="absolute top-[0.9rem] right-2 z-[2] opacity-0 transition-opacity duration-[180ms] group-hover:opacity-100 group-focus-within:opacity-100 no-hover:opacity-100">
				<ExternalLinkButton
					href={artist.external_urls.spotify}
					label={`Open ${artist.name} on Spotify`}
				/>
			</div>
		</article>
	);
}
