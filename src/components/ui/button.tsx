import { Button as UIButton } from '@ui-sdk/react/button';
import { LoaderCircle } from 'lucide-react';
import type { ComponentProps, ReactNode } from 'react';
import { cn } from '#/lib/utils';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'destructive';

export type ButtonSize = 'sm' | 'md' | 'lg' | 'icon' | 'icon-sm';

/*
 * Layout, type and motion shared by every button.
 */
export const buttonBase =
	'relative inline-flex items-center justify-center gap-2 rounded-pill border border-transparent font-sans font-semibold leading-none whitespace-nowrap no-underline select-none [-webkit-tap-highlight-color:transparent] transition-[transform,background-color,border-color,box-shadow,color] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.97] disabled:scale-100 aria-disabled:scale-100 motion-reduce:active:scale-100 disabled:cursor-not-allowed disabled:opacity-58 aria-disabled:cursor-not-allowed aria-disabled:opacity-58 aria-busy:cursor-progress [&_svg]:size-4 [&_svg]:shrink-0';

/** The surface. Selected by prop, so a caller's `className` can still win. */
export const buttonVariants = {
	primary:
		'border-[color-mix(in_srgb,var(--accent)_56%,white_22%)] bg-[linear-gradient(180deg,color-mix(in_srgb,var(--accent)_94%,white),color-mix(in_srgb,var(--accent)_84%,#06552a))] text-[var(--accent-foreground)] shadow-[inset_0_1px_0_color-mix(in_srgb,white_58%,transparent),inset_0_-1px_0_color-mix(in_srgb,#054d26_30%,transparent),0_12px_28px_-12px_color-mix(in_srgb,var(--accent)_70%,transparent)] hover:bg-[linear-gradient(180deg,color-mix(in_srgb,var(--accent)_100%,white_8%),color-mix(in_srgb,var(--accent)_88%,#06552a))] hover:shadow-[inset_0_1px_0_color-mix(in_srgb,white_62%,transparent),0_16px_34px_-12px_color-mix(in_srgb,var(--accent)_74%,transparent)]',
	secondary:
		'bg-[var(--control-fill)] text-[var(--foreground)] hover:bg-[color-mix(in_srgb,var(--control-fill)_86%,var(--foreground))]',
	ghost:
		'border-transparent bg-transparent text-[var(--foreground)] hover:bg-[var(--button-hover)]',
	destructive:
		'bg-[color-mix(in_srgb,var(--destructive)_14%,transparent)] text-[var(--destructive)] hover:bg-[color-mix(in_srgb,var(--destructive)_22%,transparent)]'
} as const satisfies Record<ButtonVariant, string>;

/** The box. Selected by prop, for the same reason as the variants. */
export const buttonSizes = {
	sm: 'min-h-[2.05rem] px-[0.8rem] py-[0.42rem] text-[0.8rem]',
	md: 'min-h-10 px-[1.05rem] py-[0.62rem] text-sm',
	lg: 'min-h-12 px-[1.35rem] py-[0.82rem] text-[0.98rem]',
	icon: 'size-10 min-h-10 p-0',
	'icon-sm': 'size-8 min-h-8 p-0 [&_svg]:size-[0.9rem]'
} as const satisfies Record<ButtonSize, string>;

type Props = Omit<ComponentProps<typeof UIButton>, 'className' | 'children'> & {
	variant?: ButtonVariant;
	size?: ButtonSize;
	className?: string;
	children?: ReactNode;
	/** Set to false for buttons that already render their own busy state. */
	showSpinner?: boolean;
};

export function Button({
	variant = 'secondary',
	size = 'md',
	className,
	children,
	showSpinner = true,
	...props
}: Props) {
	return (
		<UIButton
			data-size={size}
			data-variant={variant}
			className={cn(
				'group',
				buttonBase,
				buttonVariants[variant],
				buttonSizes[size],
				className
			)}
			{...props}
		>
			<span className="inline-flex items-center justify-center gap-2 transition-opacity duration-[140ms] group-data-[pending]:opacity-0">
				{children}
			</span>
			{showSpinner && (
				<LoaderCircle
					aria-hidden="true"
					className="absolute hidden animate-spin group-data-[pending]:block"
				/>
			)}
		</UIButton>
	);
}
