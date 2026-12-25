import type { ComponentProps } from 'react';
import { cn } from '#/lib/utils';

/** Wraps a run of chips, with room to add margin from the call site. */
export function ChipRow({ className, ...props }: ComponentProps<'div'>) {
	return (
		<div className={cn('flex flex-wrap gap-[0.4rem]', className)} {...props} />
	);
}

export function Chip({ className, ...props }: ComponentProps<'span'>) {
	return (
		<span
			className={cn(
				'inline-flex items-center rounded-pill border border-[var(--glass-stroke)]',
				'bg-[var(--control-fill)] px-[0.6rem] py-[0.32rem] capitalize',
				'text-[var(--foreground)] text-[0.72rem] font-semibold',
				className
			)}
			{...props}
		/>
	);
}
