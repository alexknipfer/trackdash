import { type PartProps, renderElement } from '@ui-sdk/react/primitive';
import { ChevronRight } from 'lucide-react';
import type { ComponentProps, ReactNode } from 'react';
import { cn } from '#/lib/utils';

type RowProps = Omit<PartProps<'div'>, 'children' | 'className'> & {
	className?: string;
	children?: ReactNode;
};

/**
 * Dense list row. Tracks, artists and playlist entries are built from these
 * parts, so an artist's row is a track's row with round artwork.
 *
 * `render` picks the element, so a playable row is a link and one without a
 * target is a plain div, with no styling difference between them.
 */
export function ListRow({ children, className, render, ...props }: RowProps) {
	return renderElement(
		'div',
		{
			...props,
			children,
			className: cn(
				'group flex items-center justify-between gap-3 px-2 py-[0.42rem] rounded-[1.25rem] text-inherit no-underline transition-colors duration-[180ms] hover:bg-[var(--row-hover)]',
				className
			)
		},
		render
	);
}

type ArtProps = {
	/** Omit to render the muted placeholder, for a track with no cover. */
	src?: string | null;
	alt?: string;
	/** Position from a ranked list, drawn over the corner of the artwork. */
	rank?: number;
	/** Artists are circular; everything else keeps the cover radius. */
	round?: boolean;
};

export function ListRowArt({ alt = '', rank, round, src }: ArtProps) {
	return (
		<span className="relative shrink-0">
			{src ? (
				<img
					alt={alt}
					className={cn(
						'block size-12 rounded-[0.85rem] object-cover shadow-[0_6px_16px_-10px_rgba(10,10,28,0.6)]',
						round && 'rounded-full'
					)}
					height={48}
					loading="lazy"
					src={src}
					width={48}
				/>
			) : (
				<span
					className={cn(
						'block size-12 rounded-[0.85rem] bg-[var(--muted)] object-cover shadow-[0_6px_16px_-10px_rgba(10,10,28,0.6)]',
						round && 'rounded-full'
					)}
				/>
			)}
			{typeof rank === 'number' && (
				<span
					aria-hidden="true"
					className="absolute -top-[5px] -left-[5px] grid h-[1.15rem] min-w-[1.15rem] place-items-center rounded-pill border border-[var(--glass-stroke)] bg-[var(--surface-opaque-strong)] px-[0.2rem] text-[0.58rem] font-bold tabular-nums text-[var(--muted-foreground)]"
				>
					{rank}
				</span>
			)}
		</span>
	);
}

export function ListRowCopy({
	children,
	className,
	...props
}: ComponentProps<'span'>) {
	return (
		<span
			className={cn('flex min-w-0 flex-1 flex-col gap-[0.12rem]', className)}
			{...props}
		>
			{children}
		</span>
	);
}

export function ListRowTitle({
	children,
	className,
	...props
}: ComponentProps<'span'>) {
	return (
		<span
			className={cn(
				'overflow-hidden text-ellipsis whitespace-nowrap text-[0.9rem] font-semibold tracking-[-0.01em] text-[var(--foreground)]',
				className
			)}
			{...props}
		>
			{children}
		</span>
	);
}

export function ListRowMeta({
	children,
	className,
	...props
}: ComponentProps<'span'>) {
	return (
		<span
			className={cn(
				'overflow-hidden text-ellipsis whitespace-nowrap text-[0.76rem] text-[var(--muted-foreground)]',
				className
			)}
			{...props}
		>
			{children}
		</span>
	);
}

export function ListRowAside({
	children,
	className,
	...props
}: ComponentProps<'span'>) {
	return (
		<span
			className={cn(
				'flex shrink-0 items-center gap-[0.6rem] text-[var(--muted-foreground)]',
				className
			)}
			{...props}
		>
			{children}
		</span>
	);
}

/** Nudges right under the pointer, to say the row opens something. */
export function ListRowChevron() {
	return (
		<ChevronRight
			aria-hidden="true"
			className="size-4 opacity-50 transition-transform duration-[180ms] group-hover:translate-x-0.5"
		/>
	);
}
