import {
	Menu as UIMenu,
	MenuContent as UIMenuContent,
	MenuGroup as UIMenuGroup,
	MenuGroupLabel as UIMenuGroupLabel,
	MenuItem as UIMenuItem,
	MenuItemIcon as UIMenuItemIcon,
	MenuItemIndicator as UIMenuItemIndicator,
	MenuRadioGroup as UIMenuRadioGroup,
	MenuRadioItem as UIMenuRadioItem,
	MenuSeparator as UIMenuSeparator,
	MenuTrigger as UIMenuTrigger
} from '@ui-sdk/react/menu';
import type { ComponentProps } from 'react';
import { cn } from '#/lib/utils';

type StringClassName<T> = Omit<T, 'className'> & { className?: string };

export function Menu(props: ComponentProps<typeof UIMenu>) {
	return <UIMenu {...props} />;
}

export function MenuTrigger({
	className,
	...props
}: StringClassName<ComponentProps<typeof UIMenuTrigger>>) {
	return (
		<UIMenuTrigger className={cn('ui-menu-trigger', className)} {...props} />
	);
}

export function MenuContent({
	className,
	align = 'end',
	sideOffset = 8,
	...props
}: StringClassName<ComponentProps<typeof UIMenuContent>>) {
	return (
		<UIMenuContent
			align={align}
			sideOffset={sideOffset}
			className={cn('ui-menu-content', className)}
			{...props}
		/>
	);
}

export function MenuGroup({
	className,
	...props
}: StringClassName<ComponentProps<typeof UIMenuGroup>>) {
	return <UIMenuGroup className={cn('ui-menu-group', className)} {...props} />;
}

export function MenuGroupLabel({
	className,
	...props
}: StringClassName<ComponentProps<typeof UIMenuGroupLabel>>) {
	return (
		<UIMenuGroupLabel className={cn('ui-menu-label', className)} {...props} />
	);
}

export function MenuItem({
	className,
	...props
}: StringClassName<ComponentProps<typeof UIMenuItem>>) {
	return <UIMenuItem className={cn('ui-menu-item', className)} {...props} />;
}

export function MenuItemIcon(props: ComponentProps<typeof UIMenuItemIcon>) {
	return <UIMenuItemIcon {...props} />;
}

export function MenuItemIndicator(
	props: ComponentProps<typeof UIMenuItemIndicator>
) {
	return <UIMenuItemIndicator {...props} />;
}

export function MenuRadioGroup({
	className,
	...props
}: StringClassName<ComponentProps<typeof UIMenuRadioGroup>>) {
	return (
		<UIMenuRadioGroup
			className={cn('ui-menu-radio-group', className)}
			{...props}
		/>
	);
}

export function MenuRadioItem({
	className,
	...props
}: StringClassName<ComponentProps<typeof UIMenuRadioItem>>) {
	return (
		<UIMenuRadioItem className={cn('ui-menu-item', className)} {...props} />
	);
}

export function MenuSeparator({
	className,
	...props
}: StringClassName<ComponentProps<typeof UIMenuSeparator>>) {
	return (
		<UIMenuSeparator
			className={cn('ui-menu-separator', className)}
			{...props}
		/>
	);
}
