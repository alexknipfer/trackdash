import { useQuery } from '@tanstack/react-query';
import { Link } from '@tanstack/react-router';
import { Pause, Play } from 'lucide-react';
import { useEffect, useState } from 'react';
import { ExternalLinkButton } from '#/components/external-link-button';
import { GlassChrome } from '#/components/glass-chrome';
import {
	Progress,
	ProgressIndicator,
	ProgressTrack
} from '#/components/ui/progress';
import { getImageBySize } from '#/lib/format';
import { glassLens } from '#/lib/glass-lens';
import { nowPlayingQuery } from '#/lib/spotify/queries';

export function NowPlaying() {
	const { data } = useQuery({
		...nowPlayingQuery(),
		retry: false
	});

	const track = data?.item ?? null;
	const duration = track?.duration_ms ?? 0;
	const [frame, setFrame] = useState({
		progress: data?.progress_ms ?? 0,
		at: Date.now()
	});

	// biome-ignore lint/correctness/useExhaustiveDependencies: reset the local clock when the track or progress changes
	useEffect(() => {
		setFrame({
			progress: data?.progress_ms ?? 0,
			at: Date.now()
		});
	}, [data?.progress_ms, data?.item?.id]);

	useEffect(() => {
		if (!data?.is_playing) {
			return;
		}

		const interval = window.setInterval(() => {
			setFrame((current) => ({ ...current, at: Date.now() }));
		}, 1000);

		return () => window.clearInterval(interval);
	}, [data?.is_playing]);

	if (!track) {
		return null;
	}

	const elapsed = data?.is_playing ? Math.max(0, Date.now() - frame.at) : 0;
	const progress = Math.min(duration, frame.progress + elapsed);
	const percent = duration > 0 ? (progress / duration) * 100 : 0;
	const cover = getImageBySize(track.album.images, 96);
	const artists = track.artists.map((artist) => artist.name).join(', ');

	return (
		<GlassChrome
			aria-label="Now playing"
			className="fixed right-3 bottom-[calc(6.4rem+env(safe-area-inset-bottom,0px))] left-3 z-[44] flex items-center gap-[0.7rem] px-[0.7rem] py-[0.6rem] rounded-[1.6rem] md:right-6 md:bottom-6 md:left-auto md:w-84"
			ref={glassLens}
			render={<aside />}
		>
			<div className="flex min-w-0 items-center gap-2.5">
				{track.id ? (
					<Link
						className="shrink-0"
						params={{ trackId: track.id }}
						to="/dashboard/tracks/$trackId"
					>
						{cover ? (
							<img
								alt=""
								className="size-[2.7rem] shrink-0 rounded-[0.7rem] object-cover"
								height={64}
								src={cover}
								width={64}
							/>
						) : (
							<span className="size-[2.7rem] shrink-0 rounded-[0.7rem] object-cover" />
						)}
					</Link>
				) : (
					cover && (
						<img
							alt=""
							className="size-[2.7rem] shrink-0 rounded-[0.7rem] object-cover"
							height={64}
							src={cover}
							width={64}
						/>
					)
				)}

				<div className="min-w-0 flex-1">
					{track.id ? (
						<Link
							className="block overflow-hidden text-[0.8rem] font-semibold text-ellipsis whitespace-nowrap"
							params={{ trackId: track.id }}
							to="/dashboard/tracks/$trackId"
						>
							{track.name}
						</Link>
					) : (
						<p className="overflow-hidden text-[0.8rem] font-semibold text-ellipsis whitespace-nowrap">
							{track.name}
						</p>
					)}
					<p className="overflow-hidden text-[0.7rem] text-[var(--muted-foreground)] text-ellipsis whitespace-nowrap">
						{artists}
					</p>
				</div>

				<span
					aria-hidden="true"
					className="grid size-[1.8rem] shrink-0 place-items-center rounded-full bg-[color-mix(in_srgb,var(--accent)_18%,transparent)] text-[var(--accent)]"
					title={data?.is_playing ? 'Playing' : 'Paused'}
				>
					{data?.is_playing ? (
						<Pause className="size-3.5" />
					) : (
						<Play className="size-3.5" />
					)}
				</span>

				<ExternalLinkButton
					className="shrink-0"
					href={track.external_urls.spotify}
					label={`Open ${track.name} on Spotify`}
				/>
			</div>

			<div className="mt-[0.35rem]">
				<Progress
					aria-label={`Playback progress for ${track.name}`}
					max={100}
					value={percent}
				>
					<ProgressTrack>
						<ProgressIndicator />
					</ProgressTrack>
				</Progress>
			</div>
		</GlassChrome>
	);
}
