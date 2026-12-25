import type { ComponentProps } from 'react';
import { cn } from '#/lib/utils';

/**
 * Hero layout for a detail page: artwork beside its copy, stacked on phones and
 * side by side from 640px.
 */
export function HeroPanel({ className, ...props }: ComponentProps<'div'>) {
	return (
		<div
			className={cn(
				'flex flex-col items-center gap-5 p-[1.35rem] text-center',
				'sm:flex-row sm:items-center sm:gap-[1.6rem] sm:p-[1.6rem] sm:text-left',
				className
			)}
			{...props}
		/>
	);
}
