import {
	Progress as UIProgress,
	ProgressIndicator as UIProgressIndicator,
	ProgressTrack as UIProgressTrack
} from '@ui-sdk/react/progress';
import type { ComponentProps } from 'react';
import { cn } from '#/lib/utils';

type StringClassName<T> = Omit<T, 'className'> & { className?: string };

export function Progress({
	className,
	...props
}: StringClassName<ComponentProps<typeof UIProgress>>) {
	return <UIProgress className={className} {...props} />;
}

export function ProgressTrack({
	className,
	...props
}: StringClassName<ComponentProps<typeof UIProgressTrack>>) {
	return (
		<UIProgressTrack
			className={cn(
				'overflow-hidden w-full h-[3px] rounded-pill bg-[color-mix(in_srgb,var(--foreground)_14%,transparent)] data-[indeterminate]:relative',
				className
			)}
			{...props}
		/>
	);
}

export function ProgressIndicator({
	className,
	...props
}: StringClassName<ComponentProps<typeof UIProgressIndicator>>) {
	return (
		<UIProgressIndicator
			className={cn(
				'h-full rounded-[inherit] bg-[var(--accent)] transition-[width] duration-[450ms] ease-[cubic-bezier(0.22,1,0.36,1)] data-[indeterminate]:w-[35%] data-[indeterminate]:animate-progress-sweep',
				className
			)}
			{...props}
		/>
	);
}
