import type { ComponentProps } from 'react';
import { cn } from '#/lib/utils';

type Props = ComponentProps<'div'> & {
	/** Widest column count from the 1280px breakpoint up. */
	columns?: 5 | 6;
};

/** The thumbnail grid artists, tracks and playlists are laid out in. */
export function CardGrid({ className, columns = 6, ...props }: Props) {
	return (
		<div
			className={cn(
				'grid grid-cols-2 gap-x-[0.8rem] gap-y-[0.9rem] min-[480px]:grid-cols-3 md:grid-cols-4 lg:grid-cols-5',
				columns === 6 && 'xl:grid-cols-6',
				className
			)}
			{...props}
		/>
	);
}
