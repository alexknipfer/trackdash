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
				'ambient-backdrop pointer-events-none fixed inset-0 -z-10 overflow-hidden',
				className
			)}
			data-drift={drift ? 'true' : 'false'}
		>
			<div className="ambient-backdrop__base" />
			{layers.map((image, index) => (
				<div
					className="ambient-backdrop__layer"
					key={image}
					style={{
						backgroundImage: `url("${image}")`,
						opacity: 0.44 - index * 0.06,
						animationDelay: `${index * 1.8}s`,
						top: index === 1 ? '-12%' : undefined,
						left: index === 2 ? '-10%' : undefined
					}}
				/>
			))}
			<div className="ambient-backdrop__scrim" />
		</div>
	);
}
