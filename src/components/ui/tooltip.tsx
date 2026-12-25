import {
	Tooltip as UITooltip,
	TooltipContent as UITooltipContent,
	TooltipTrigger as UITooltipTrigger
} from '@ui-sdk/react/tooltip';
import type { ComponentProps } from 'react';
import { useHydrated } from '#/hooks/use-hydrated';
import { cn } from '#/lib/utils';

type StringClassName<T> = Omit<T, 'className'> & { className?: string };

export function Tooltip(props: ComponentProps<typeof UITooltip>) {
	return <UITooltip {...props} />;
}

export function TooltipTrigger({
	className,
	...props
}: StringClassName<ComponentProps<typeof UITooltipTrigger>>) {
	return (
		<UITooltipTrigger
			className={cn('ui-tooltip-trigger', className)}
			{...props}
		/>
	);
}

export function TooltipContent({
	className,
	side = 'top',
	...props
}: StringClassName<ComponentProps<typeof UITooltipContent>>) {
	const hydrated = useHydrated();

	// ui-sdk renders tooltip content in a portal, which React cannot render on
	// the server. The trigger stays server-rendered; content mounts after hydration.
	if (!hydrated) {
		return null;
	}

	return (
		<UITooltipContent
			side={side}
			className={cn('ui-tooltip', className)}
			{...props}
		/>
	);
}
