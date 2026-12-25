import type { ComponentProps } from 'react';
import { cn } from '#/lib/utils';

type Tone = 'default' | 'subtle' | 'chrome';

type Props = ComponentProps<'section'> & {
	tone?: Tone;
	radius?: 'panel' | 'hero' | 'row';
	interactive?: boolean;
};

const toneClass: Record<Tone, string> = {
	default: 'glass',
	subtle: 'glass glass-subtle',
	chrome: 'glass glass-chrome'
};

const radiusClass = {
	panel: 'rounded-[var(--radius-glass)]',
	hero: 'rounded-[2rem]',
	row: 'rounded-[1.25rem]'
} as const;

export function GlassPanel({
	className,
	tone = 'default',
	radius = 'panel',
	interactive = false,
	children,
	...props
}: Props) {
	return (
		<section
			className={cn(
				toneClass[tone],
				radiusClass[radius],
				interactive && 'glass-interactive',
				className
			)}
			{...props}
		>
			{children}
		</section>
	);
}
