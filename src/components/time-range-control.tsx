import {
	SegmentedControl,
	SegmentedControlIndicator,
	SegmentedControlItem
} from '#/components/ui/segmented-control';
import { cn } from '#/lib/utils';
import type { SpotifyTimeRange } from '#/types/spotify';

export const timeRangeOptions = [
	{ value: 'long_term', label: 'All time' },
	{ value: 'medium_term', label: '6 months' },
	{ value: 'short_term', label: '4 weeks' }
] as const;

type Props = {
	value: SpotifyTimeRange;
	onChange: (value: SpotifyTimeRange) => void;
	className?: string;
};

export function TimeRangeControl({ value, onChange, className }: Props) {
	return (
		<SegmentedControl
			aria-label="Time range"
			className={cn(className)}
			onValueChange={(next) => onChange(next as SpotifyTimeRange)}
			value={value}
		>
			<SegmentedControlIndicator />
			{timeRangeOptions.map((option) => (
				<SegmentedControlItem key={option.value} value={option.value}>
					{option.label}
				</SegmentedControlItem>
			))}
		</SegmentedControl>
	);
}
