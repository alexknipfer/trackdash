import type { SpotifyAudioFeatures } from '#/types/spotify';

const features = [
	{ key: 'acousticness', label: 'Acousticness' },
	{ key: 'danceability', label: 'Danceability' },
	{ key: 'energy', label: 'Energy' },
	{ key: 'liveness', label: 'Liveness' },
	{ key: 'speechiness', label: 'Speechiness' },
	{ key: 'valence', label: 'Valence' }
] as const;

type FeatureKey = (typeof features)[number]['key'];

const size = 320;
const center = size / 2;
const radius = 108;
const gridSteps = [0.25, 0.5, 0.75, 1];

function readFeature(
	featuresData: SpotifyAudioFeatures,
	key: FeatureKey
): number {
	const raw = featuresData[key];
	const value = typeof raw === 'number' && Number.isFinite(raw) ? raw : 0;
	return Math.min(1, Math.max(0, value));
}

function pointFor(index: number, scale: number) {
	const angle = (Math.PI * 2 * index) / features.length - Math.PI / 2;
	return {
		x: center + Math.cos(angle) * radius * scale,
		y: center + Math.sin(angle) * radius * scale
	};
}

function polygonFor(scale: number) {
	return features
		.map((_, index) => {
			const point = pointFor(index, scale);
			return `${point.x.toFixed(2)},${point.y.toFixed(2)}`;
		})
		.join(' ');
}

type Props = {
	audioFeatures: SpotifyAudioFeatures;
	className?: string;
};

export function AudioFeaturesRadar({ audioFeatures, className }: Props) {
	const values = features.map((feature) =>
		readFeature(audioFeatures, feature.key)
	);
	const filled = values
		.map((value, index) => {
			const point = pointFor(index, value);
			return `${point.x.toFixed(2)},${point.y.toFixed(2)}`;
		})
		.join(' ');

	return (
		<figure className={className}>
			<figcaption className="mb-4">
				<h2 className="font-semibold text-[1.05rem] tracking-[-0.02em]">
					Audio features
				</h2>
				<p className="mt-1 text-[0.85rem] text-[var(--muted-foreground)]">
					Spotify&apos;s six musical dimensions, scaled from 0 to 100%.
				</p>
			</figcaption>

			<div className="grid gap-5 sm:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] sm:items-center">
				<div className="grid place-items-center">
					<svg
						aria-hidden="true"
						className="h-auto w-full max-w-[22rem] overflow-visible"
						role="presentation"
						viewBox={`0 0 ${size} ${size}`}
						xmlns="http://www.w3.org/2000/svg"
					>
						<defs>
							<radialGradient
								id="trackdash-radar-fill"
								cx="50%"
								cy="50%"
								r="70%"
							>
								<stop
									offset="0%"
									stopColor="var(--accent)"
									stopOpacity="0.38"
								/>
								<stop
									offset="100%"
									stopColor="var(--accent)"
									stopOpacity="0.12"
								/>
							</radialGradient>
						</defs>

						{gridSteps.map((step) => (
							<polygon
								className="[fill:none] [stroke:color-mix(in_srgb,var(--foreground)_16%,transparent)] [stroke-width:0.8]"
								key={step}
								points={polygonFor(step)}
							/>
						))}

						{features.map((feature, index) => {
							const point = pointFor(index, 1);
							return (
								<line
									className="[stroke:color-mix(in_srgb,var(--foreground)_12%,transparent)] [stroke-width:0.8]"
									key={feature.key}
									x1={center}
									x2={point.x}
									y1={center}
									y2={point.y}
								/>
							);
						})}

						<polygon
							className="[transform-box:fill-box] origin-center animate-radar-grow [stroke:var(--accent)] [stroke-width:1.6] [stroke-linejoin:round]"
							fill="url(#trackdash-radar-fill)"
							points={filled}
						/>

						{values.map((value, index) => {
							const point = pointFor(index, value);
							return (
								<circle
									className="[fill:var(--accent)]"
									key={features[index].key}
									r={2.4}
									cx={point.x}
									cy={point.y}
								/>
							);
						})}

						{features.map((feature, index) => {
							const angle =
								(Math.PI * 2 * index) / features.length - Math.PI / 2;
							const labelRadius = radius + 22;
							const x = center + Math.cos(angle) * labelRadius;
							const y = center + Math.sin(angle) * labelRadius;
							const anchor =
								x > center + 4 ? 'start' : x < center - 4 ? 'end' : 'middle';

							return (
								<text
									className="[fill:var(--muted-foreground)] font-sans text-[8.5px] font-semibold tracking-[0.02em] capitalize"
									dominantBaseline="middle"
									key={feature.key}
									textAnchor={anchor}
									x={x}
									y={y}
								>
									{feature.label}
								</text>
							);
						})}
					</svg>
				</div>

				<ul
					aria-hidden="true"
					className="grid grid-cols-2 gap-x-4 gap-y-2.5 sm:grid-cols-1"
				>
					{features.map((feature, index) => (
						<li
							className="flex items-center justify-between gap-2 border-[var(--border)] border-b pb-1.5"
							key={feature.key}
						>
							<span className="text-[0.8rem] text-[var(--muted-foreground)]">
								{feature.label}
							</span>
							<span className="font-semibold text-[0.82rem] tabular-nums">
								{Math.round(values[index] * 100)}%
							</span>
						</li>
					))}
				</ul>
			</div>

			<ul className="sr-only">
				{features.map((feature, index) => (
					<li key={feature.key}>
						{feature.label}: {Math.round(values[index] * 100)} percent
					</li>
				))}
			</ul>
		</figure>
	);
}
