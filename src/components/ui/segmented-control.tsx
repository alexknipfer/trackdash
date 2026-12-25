import {
	SegmentedControl as UISegmentedControl,
	SegmentedControlIndicator as UISegmentedControlIndicator,
	SegmentedControlItem as UISegmentedControlItem
} from '@ui-sdk/react/segmented-control';
import type { ComponentProps } from 'react';
import { cn } from '#/lib/utils';

type StringClassName<T> = Omit<T, 'className'> & { className?: string };

export function SegmentedControl({
	className,
	...props
}: StringClassName<ComponentProps<typeof UISegmentedControl>>) {
	return (
		<UISegmentedControl className={cn('ui-segmented', className)} {...props} />
	);
}

export function SegmentedControlIndicator({
	className,
	...props
}: StringClassName<ComponentProps<typeof UISegmentedControlIndicator>>) {
	return (
		<UISegmentedControlIndicator
			className={cn('ui-segmented__indicator', className)}
			{...props}
		/>
	);
}

export function SegmentedControlItem({
	className,
	...props
}: StringClassName<ComponentProps<typeof UISegmentedControlItem>>) {
	return (
		<UISegmentedControlItem
			className={cn('ui-segmented__item', className)}
			{...props}
		/>
	);
}
