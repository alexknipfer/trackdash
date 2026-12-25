import { useQuery } from '@tanstack/react-query';
import { Link } from '@tanstack/react-router';
import { Pause, Play } from 'lucide-react';
import { useEffect, useState } from 'react';
import { ExternalLinkButton } from '#/components/external-link-button';
import {
	Progress,
	ProgressIndicator,
	ProgressTrack
} from '#/components/ui/progress';
import { useHydrated } from '#/hooks/use-hydrated';
import { getImageBySize } from '#/lib/format';
import { glassLens } from '#/lib/glass-lens';
import { nowPlayingQuery } from '#/lib/spotify/queries';

export function NowPlaying() {
	const hydrated = useHydrated();
	const { data } = useQuery({
		...nowPlayingQuery(),
		enabled: hydrated,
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

	if (!hydrated || !track) {
		return null;
	}

	const elapsed = data?.is_playing ? Math.max(0, Date.now() - frame.at) : 0;
	const progress = Math.min(duration, frame.progress + elapsed);
	const percent = duration > 0 ? (progress / duration) * 100 : 0;
	const cover = getImageBySize(track.album.images, 96);
	const artists = track.artists.map((artist) => artist.name).join(', ');

	return (
		<aside className="now-playing" aria-label="Now playing" ref={glassLens}>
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
								className="now-playing__art"
								height={64}
								src={cover}
								width={64}
							/>
						) : (
							<span className="now-playing__art" />
						)}
					</Link>
				) : (
					cover && (
						<img
							alt=""
							className="now-playing__art"
							height={64}
							src={cover}
							width={64}
						/>
					)
				)}

				<div className="now-playing__body">
					{track.id ? (
						<Link
							className="now-playing__title block"
							params={{ trackId: track.id }}
							to="/dashboard/tracks/$trackId"
						>
							{track.name}
						</Link>
					) : (
						<p className="now-playing__title">{track.name}</p>
					)}
					<p className="now-playing__meta">{artists}</p>
				</div>

				<span
					aria-hidden="true"
					className="now-playing__state"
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

			<div className="now-playing__progress">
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
		</aside>
	);
}
