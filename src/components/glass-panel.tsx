import { type PartProps, renderElement } from '@ui-sdk/react/primitive';
import type { ReactNode } from 'react';
import { cn } from '#/lib/utils';

type Props = Omit<PartProps<'section'>, 'children' | 'className'> & {
	className?: string;
	children?: ReactNode;
	tone?: 'default' | 'subtle';
	radius?: 'panel' | 'hero' | 'row';
	interactive?: boolean;
};

/** A quiet, borderless content fill. Floating controls use `GlassChrome`. */
export function GlassPanel({
	children,
	className,
	interactive = false,
	radius = 'panel',
	render,
	tone = 'default',
	...props
}: Props) {
	return renderElement(
		'section',
		{
			...props,
			children,
			className: cn(
				// Light mode blurs what sits behind it; dark mode is flat.
				'relative border border-transparent [backdrop-filter:blur(24px)_saturate(150%)] [-webkit-backdrop-filter:blur(24px)_saturate(150%)] dark:[backdrop-filter:none] dark:[-webkit-backdrop-filter:none]',
				// Mandatory fallbacks.
				'no-backdrop-filter:bg-[var(--surface-opaque)] no-backdrop-filter:[backdrop-filter:none] no-backdrop-filter:[-webkit-backdrop-filter:none] reduced-transparency:bg-[var(--surface-opaque)] reduced-transparency:[backdrop-filter:none] reduced-transparency:[-webkit-backdrop-filter:none] contrast-more:border-[color-mix(in_srgb,var(--foreground)_32%,transparent)]',
				tone === 'subtle'
					? 'bg-[var(--glass-fill-soft)]'
					: 'bg-[var(--glass-fill)]',
				radius === 'hero' && 'rounded-hero',
				radius === 'row' && 'rounded-row',
				radius === 'panel' && 'rounded-glass',
				interactive &&
					'transition-[transform,box-shadow,background-color,border-color] duration-[260ms] ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.97] motion-reduce:active:scale-100 focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[var(--focus-ring)] focus-visible:shadow-[0_0_0_6px_color-mix(in_srgb,var(--background)_62%,transparent),var(--glass-shadow)] hover:fine-pointer:motion-safe:-translate-y-0.5 hover:fine-pointer:motion-safe:shadow-[var(--glass-shadow-lift)] motion-reduce:hover:translate-y-0',
				className
			)
		},
		render
	);
}
