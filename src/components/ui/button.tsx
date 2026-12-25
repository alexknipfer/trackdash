import { Button as UIButton } from '@ui-sdk/react/button';
import { LoaderCircle } from 'lucide-react';
import type { ComponentProps, ReactNode } from 'react';
import { cn } from '#/lib/utils';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'destructive';

export type ButtonSize = 'sm' | 'md' | 'lg' | 'icon' | 'icon-sm';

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
			data-variant={variant}
			data-size={size}
			className={cn(
				'ui-btn',
				`ui-btn--${variant}`,
				`ui-btn--${size}`,
				className
			)}
			{...props}
		>
			<span className="ui-btn__content">{children}</span>
			{showSpinner && (
				<LoaderCircle className="ui-btn__spinner" aria-hidden="true" />
			)}
		</UIButton>
	);
}
