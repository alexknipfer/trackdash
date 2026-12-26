import { getLargestSpotifyImage } from '#/lib/format';
import { cn } from '#/lib/utils';
import type { SpotifyImage } from '#/types/spotify';

type ImageInput = string | SpotifyImage | null | undefined;

export function resolveAmbientImage(image: ImageInput): string | undefined {
	if (!image) {
		return undefined;
	}

	if (typeof image === 'string') {
		return image;
	}

	return image.url || getLargestSpotifyImage([image]);
}

type Props = {
	images?: ImageInput[] | null;
	className?: string;
	drift?: boolean;
};

export function AmbientBackdrop({ images, className, drift = true }: Props) {
	const layers = Array.from(
		new Set(
			(images ?? [])
				.map(resolveAmbientImage)
				.filter((image): image is string => Boolean(image))
		)
	).slice(0, 3);

	return (
		<div
			aria-hidden="true"
			className={cn(
				'group/ambient pointer-events-none fixed inset-0 -z-10 overflow-hidden dark:hidden',
				className
			)}
			data-drift={drift ? 'true' : 'false'}
		>
			<div className="absolute inset-0 bg-[var(--ambient-base)]" />
			{layers.map((image, index) => (
				<div
					className="absolute -inset-[18%] bg-center bg-cover opacity-80 [filter:blur(64px)_var(--ambient-tone)] origin-center [transform:scale(1.4)] animate-ambient-fade group-data-[drift=true]/ambient:motion-safe:fine-pointer:animate-ambient-drift reduced-transparency:opacity-[0.18] [&:nth-child(3)]:top-[-10%] [&:nth-child(3)]:right-[-10%] [&:nth-child(3)]:bottom-[35%] [&:nth-child(3)]:left-[55%] [&:nth-child(4)]:top-[50%] [&:nth-child(4)]:right-[45%] [&:nth-child(4)]:bottom-[-10%] [&:nth-child(4)]:left-[-10%]"
					key={image}
					style={{
						backgroundImage: `url("${image}")`,
						animationDelay: `${index * 0.3}s`
					}}
				/>
			))}
			<div className="absolute inset-0 bg-[linear-gradient(180deg,var(--ambient-scrim),var(--ambient-scrim-strong))] contrast-more:bg-[color-mix(in_srgb,var(--background)_86%,transparent)]" />
		</div>
	);
}
