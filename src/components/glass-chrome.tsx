import { type PartProps, renderElement } from '@ui-sdk/react/primitive';
import type { ReactNode } from 'react';
import { cn } from '#/lib/utils';

type Props = Omit<PartProps<'div'>, 'children' | 'className'> & {
	className?: string;
	children?: ReactNode;
};

/**
 * Liquid glass for floating controls only: nearly clear, lit at the corners, and
 * bent at the edge by `--glass-lens` where Chromium can render it. The `render`
 * prop picks the element, so a capsule can be a link, a nav or an aside.
 */
export function GlassChrome({ children, className, render, ...props }: Props) {
	return renderElement(
		'div',
		{
			...props,
			children,
			className: cn(
				'border-0 bg-[var(--glass-fill-chrome)] shadow-[var(--glass-edge),var(--glass-shadow)] [backdrop-filter:blur(2.5px)_var(--glass-lens,)_var(--glass-chrome-tone)] [-webkit-backdrop-filter:blur(8px)_var(--glass-chrome-tone)]',
				// Mandatory fallbacks. Reduced transparency keeps the brighter fill.
				'no-backdrop-filter:bg-[var(--surface-opaque)] no-backdrop-filter:[backdrop-filter:none] no-backdrop-filter:[-webkit-backdrop-filter:none] reduced-transparency:bg-[var(--surface-opaque-strong)] reduced-transparency:[backdrop-filter:none] reduced-transparency:[-webkit-backdrop-filter:none] contrast-more:border contrast-more:border-[color-mix(in_srgb,var(--foreground)_32%,transparent)]',
				className
			)
		},
		render
	);
}
