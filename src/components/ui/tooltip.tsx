import {
	Tooltip as UITooltip,
	TooltipContent as UITooltipContent,
	TooltipTrigger as UITooltipTrigger
} from '@ui-sdk/react/tooltip';
import type { ComponentProps } from 'react';
import { cn } from '#/lib/utils';

type StringClassName<T> = Omit<T, 'className'> & { className?: string };

export function Tooltip(props: ComponentProps<typeof UITooltip>) {
	return <UITooltip {...props} />;
}

export function TooltipTrigger({
	className,
	...props
}: StringClassName<ComponentProps<typeof UITooltipTrigger>>) {
	return <UITooltipTrigger className={className} {...props} />;
}

export function TooltipContent({
	className,
	side = 'top',
	...props
}: StringClassName<ComponentProps<typeof UITooltipContent>>) {
	return (
		<UITooltipContent
			side={side}
			className={cn(
				'z-[90] max-w-72 px-[0.62rem] py-[0.42rem] rounded-[0.7rem] border border-[var(--glass-stroke)] bg-[var(--glass-fill-strong)] text-[var(--foreground)] shadow-[0_12px_30px_-14px_rgba(12,12,28,0.6)] font-[550] text-[0.75rem] leading-[1.25] [backdrop-filter:blur(18px)_saturate(170%)] [-webkit-backdrop-filter:blur(18px)_saturate(170%)] no-backdrop-filter:bg-[var(--surface-opaque)] no-backdrop-filter:[backdrop-filter:none] no-backdrop-filter:[-webkit-backdrop-filter:none] reduced-transparency:bg-[var(--surface-opaque)] reduced-transparency:[backdrop-filter:none] reduced-transparency:[-webkit-backdrop-filter:none] contrast-more:border-[color-mix(in_srgb,var(--foreground)_32%,transparent)] transition-[opacity,transform] duration-[160ms] data-[starting-style]:translate-y-0.5 data-[starting-style]:opacity-0 data-[ending-style]:translate-y-0.5 data-[ending-style]:opacity-0 motion-reduce:data-[starting-style]:translate-y-0 motion-reduce:data-[ending-style]:translate-y-0',
				className
			)}
			{...props}
		/>
	);
}
