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

/** Shared by `MenuItem` and `MenuRadioItem`, the only two item parts. */
const menuItem =
	'group relative flex items-center gap-[0.6rem] px-[0.7rem] py-[0.55rem] rounded-[0.85rem] text-[var(--foreground)] text-sm font-medium leading-[1.2] no-underline outline-none cursor-default select-none transition-colors duration-[140ms] data-[highlighted]:bg-[var(--menu-hover)] data-[disabled]:opacity-45 data-[destructive]:text-[var(--destructive)] data-[destructive]:data-[highlighted]:bg-[color-mix(in_srgb,var(--destructive)_14%,transparent)] data-[pending]:opacity-60 contrast-more:data-[highlighted]:bg-[color-mix(in_srgb,var(--foreground)_16%,transparent)]';

export function Menu(props: ComponentProps<typeof UIMenu>) {
	return <UIMenu {...props} />;
}

export function MenuTrigger({
	className,
	...props
}: StringClassName<ComponentProps<typeof UIMenuTrigger>>) {
	return (
		<UIMenuTrigger
			className={cn(
				'inline-flex size-10 items-center justify-center p-0 rounded-pill border-0 bg-transparent text-[var(--foreground)] cursor-pointer transition-[background-color,transform] duration-[180ms] hover:bg-[var(--button-hover)] active:scale-[0.96] motion-reduce:active:scale-100',
				className
			)}
			{...props}
		/>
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
			className={cn(
				'z-[80] min-w-56 max-w-[min(22rem,calc(100vw-24px))] p-[0.4rem] rounded-[1.35rem] border border-[var(--glass-stroke)] bg-[var(--glass-fill-strong)] text-[var(--foreground)] shadow-[var(--glass-edge),0_30px_84px_-26px_rgba(15,14,34,0.6),0_12px_30px_-14px_rgba(15,14,34,0.4)] outline-none origin-[var(--transform-origin)] [backdrop-filter:blur(30px)_saturate(190%)] [-webkit-backdrop-filter:blur(30px)_saturate(190%)] no-backdrop-filter:bg-[var(--surface-opaque)] no-backdrop-filter:[backdrop-filter:none] no-backdrop-filter:[-webkit-backdrop-filter:none] reduced-transparency:bg-[var(--surface-opaque)] reduced-transparency:[backdrop-filter:none] reduced-transparency:[-webkit-backdrop-filter:none] contrast-more:border-[color-mix(in_srgb,var(--foreground)_32%,transparent)] transition-[opacity,transform] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] data-[starting-style]:-translate-y-1 data-[starting-style]:scale-[0.96] data-[starting-style]:opacity-0 data-[ending-style]:-translate-y-1 data-[ending-style]:scale-[0.96] data-[ending-style]:opacity-0 motion-reduce:data-[starting-style]:translate-y-0 motion-reduce:data-[starting-style]:scale-100 motion-reduce:data-[ending-style]:translate-y-0 motion-reduce:data-[ending-style]:scale-100 data-[presentation=sheet]:origin-bottom',
				className
			)}
			{...props}
		/>
	);
}

export function MenuGroup({
	className,
	...props
}: StringClassName<ComponentProps<typeof UIMenuGroup>>) {
	return <UIMenuGroup className={className} {...props} />;
}

export function MenuGroupLabel({
	className,
	...props
}: StringClassName<ComponentProps<typeof UIMenuGroupLabel>>) {
	return (
		<UIMenuGroupLabel
			className={cn(
				'px-[0.7rem] pt-[0.42rem] pb-[0.18rem] text-[var(--muted-foreground)] text-[0.65rem] font-semibold tracking-[0.12em] uppercase',
				className
			)}
			{...props}
		/>
	);
}

export function MenuItem({
	className,
	...props
}: StringClassName<ComponentProps<typeof UIMenuItem>>) {
	return <UIMenuItem className={cn(menuItem, className)} {...props} />;
}

export function MenuItemIcon({
	className,
	...props
}: StringClassName<ComponentProps<typeof UIMenuItemIcon>>) {
	return (
		<UIMenuItemIcon
			className={cn(
				'inline-flex size-4 shrink-0 items-center justify-center text-[var(--muted-foreground)] [&_svg]:size-4 group-data-[destructive]:text-current',
				className
			)}
			{...props}
		/>
	);
}

export function MenuItemIndicator({
	className,
	...props
}: StringClassName<ComponentProps<typeof UIMenuItemIndicator>>) {
	return (
		<UIMenuItemIndicator
			className={cn(
				'inline-flex w-4 justify-center data-[unchecked]:opacity-0',
				className
			)}
			{...props}
		/>
	);
}

export function MenuRadioGroup({
	className,
	...props
}: StringClassName<ComponentProps<typeof UIMenuRadioGroup>>) {
	return <UIMenuRadioGroup className={className} {...props} />;
}

export function MenuRadioItem({
	className,
	...props
}: StringClassName<ComponentProps<typeof UIMenuRadioItem>>) {
	return (
		<UIMenuRadioItem
			className={cn(
				menuItem,
				'data-[checked]:bg-[var(--menu-hover)] data-[checked]:text-[var(--foreground)] data-[checked]:font-semibold',
				className
			)}
			{...props}
		/>
	);
}

export function MenuSeparator({
	className,
	...props
}: StringClassName<ComponentProps<typeof UIMenuSeparator>>) {
	return (
		<UIMenuSeparator
			className={cn(
				'mx-[0.45rem] my-[0.3rem] h-px bg-[var(--border)]',
				className
			)}
			{...props}
		/>
	);
}
