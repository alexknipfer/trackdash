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
		<article className={cn('group relative', className)}>
			<Link
				className="flex flex-col gap-[0.45rem] px-[0.4rem] pt-[0.4rem] pb-[0.6rem] rounded-[1.35rem] text-inherit no-underline transition-[transform,background-color] duration-[260ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:bg-[var(--row-hover)] motion-reduce:hover:translate-y-0"
				params={{ playlistId: playlist.id }}
				to="/dashboard/playlists/$playlistId"
			>
				<span className="block w-full">
					{image ? (
						<img
							alt={`${playlist.name} cover`}
							className="block aspect-square w-full rounded-[1.15rem] object-cover shadow-[0_18px_40px_-22px_rgba(10,10,28,0.7)]"
							height={300}
							loading="lazy"
							src={image}
							width={300}
						/>
					) : (
						<span className="grid aspect-square w-full place-items-center rounded-[1.15rem] bg-[var(--muted)] text-[var(--muted-foreground)] shadow-[0_18px_40px_-22px_rgba(10,10,28,0.7)]">
							<ListMusic aria-hidden="true" className="size-8" />
						</span>
					)}
				</span>
				<span className="overflow-hidden text-[0.88rem] font-semibold text-[var(--foreground)] tracking-[-0.01em] text-ellipsis whitespace-nowrap">
					{playlist.name}
				</span>
				<span className="overflow-hidden text-[0.72rem] text-[var(--muted-foreground)] text-ellipsis whitespace-nowrap">
					{formatNumber(playlist.tracks.total)}{' '}
					{playlist.tracks.total === 1 ? 'track' : 'tracks'} · {owner}
				</span>
			</Link>
			<div className="absolute top-[0.65rem] right-[0.65rem] z-[2] opacity-0 transition-opacity duration-[180ms] group-hover:opacity-100 group-focus-within:opacity-100 no-hover:opacity-100">
				<ExternalLinkButton
					href={playlist.external_urls.spotify}
					label={`Open ${playlist.name} on Spotify`}
				/>
			</div>
		</article>
	);
}
