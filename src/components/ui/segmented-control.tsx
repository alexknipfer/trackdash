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
		<UISegmentedControl
			className={cn(
				'relative inline-flex isolate gap-[2px] p-[3px] rounded-pill border border-[var(--glass-stroke)] bg-[var(--control-fill)] reduced-transparency:bg-[var(--surface-opaque)]',
				className
			)}
			{...props}
		/>
	);
}

export function SegmentedControlIndicator({
	className,
	...props
}: StringClassName<ComponentProps<typeof UISegmentedControlIndicator>>) {
	return (
		<UISegmentedControlIndicator
			className={cn(
				'absolute z-[-1] rounded-pill top-[var(--segmented-control-indicator-top)] left-[var(--segmented-control-indicator-left)] w-[var(--segmented-control-indicator-width)] h-[var(--segmented-control-indicator-height)] bg-[linear-gradient(180deg,color-mix(in_srgb,white_58%,transparent),color-mix(in_srgb,white_30%,transparent))] dark:bg-[linear-gradient(180deg,color-mix(in_srgb,white_20%,transparent),color-mix(in_srgb,white_10%,transparent))] shadow-[var(--glass-edge),0_6px_16px_-8px_rgba(20,18,40,0.38)] transition-[top,left,width,height,opacity] duration-[260ms] ease-[cubic-bezier(0.22,1,0.36,1)] opacity-0 data-[visible]:opacity-100 data-[activation-direction=none]:transition-none',
				className
			)}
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
			className={cn(
				'relative inline-flex items-center justify-center gap-[0.35rem] min-h-8 rounded-pill border-0 bg-transparent px-[0.8rem] py-[0.35rem] font-sans text-[0.8rem] font-semibold whitespace-nowrap text-[var(--muted-foreground)] cursor-default transition-colors duration-[180ms] [&_svg]:size-[0.9rem] data-[checked]:text-[var(--foreground)] disabled:opacity-45',
				className
			)}
			{...props}
		/>
	);
}
