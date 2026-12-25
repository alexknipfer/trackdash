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
	return (
		<UITooltipContent
			side={side}
			className={cn('ui-tooltip', className)}
			{...props}
		/>
	);
}
