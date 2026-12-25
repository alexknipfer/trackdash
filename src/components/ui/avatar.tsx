import {
	Avatar as UIAvatar,
	AvatarFallback as UIAvatarFallback,
	AvatarImage as UIAvatarImage
} from '@ui-sdk/react/avatar';
import type { ComponentProps } from 'react';
import { cn } from '#/lib/utils';

type StringClassName<T> = Omit<T, 'className'> & { className?: string };

export function Avatar({
	className,
	...props
}: StringClassName<ComponentProps<typeof UIAvatar>>) {
	return (
		<UIAvatar
			className={cn(
				'relative flex size-10 shrink-0 overflow-hidden rounded-full',
				className
			)}
			{...props}
		/>
	);
}

export function AvatarImage({
	className,
	...props
}: StringClassName<ComponentProps<typeof UIAvatarImage>>) {
	return (
		<UIAvatarImage
			className={cn('size-full rounded-full object-cover', className)}
			{...props}
		/>
	);
}

export function AvatarFallback({
	className,
	...props
}: StringClassName<ComponentProps<typeof UIAvatarFallback>>) {
	return (
		<UIAvatarFallback
			className={cn(
				'flex size-full items-center justify-center rounded-full bg-[var(--avatar-fallback)] font-semibold text-[var(--avatar-fallback-foreground)] text-sm uppercase',
				className
			)}
			{...props}
		/>
	);
}
