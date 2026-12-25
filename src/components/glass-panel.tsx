import type { ComponentProps } from 'react';
import { useSpecularHighlight } from '#/hooks/use-specular-highlight';
import { cn } from '#/lib/utils';

type Tone = 'default' | 'subtle' | 'chrome';

type Props = ComponentProps<'section'> & {
	tone?: Tone;
	radius?: 'panel' | 'hero' | 'row';
	specular?: boolean;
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
	specular = true,
	interactive = false,
	children,
	...props
}: Props) {
	const ref = useSpecularHighlight<HTMLElement>();

	return (
		<section
			ref={ref}
			className={cn(
				toneClass[tone],
				radiusClass[radius],
				specular && 'glass-specular',
				interactive && 'glass-interactive',
				className
			)}
			{...props}
		>
			{children}
		</section>
	);
}
