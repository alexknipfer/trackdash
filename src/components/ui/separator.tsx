import { Separator as UISeparator } from '@ui-sdk/react/separator';
import type { ComponentProps } from 'react';
import { cn } from '#/lib/utils';

type Props = Omit<ComponentProps<typeof UISeparator>, 'className'> & {
	className?: string;
};

export function Separator({ className, ...props }: Props) {
	return (
		<UISeparator
			className={cn(
				'ui-separator shrink-0 bg-[var(--border)] data-[orientation=horizontal]:h-px data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-full data-[orientation=vertical]:w-px',
				className
			)}
			{...props}
		/>
	);
}
