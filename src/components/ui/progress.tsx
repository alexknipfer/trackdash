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
	return <UIProgress className={cn('ui-progress', className)} {...props} />;
}

export function ProgressTrack({
	className,
	...props
}: StringClassName<ComponentProps<typeof UIProgressTrack>>) {
	return (
		<UIProgressTrack
			className={cn('ui-progress__track', className)}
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
			className={cn('ui-progress__indicator', className)}
			{...props}
		/>
	);
}
