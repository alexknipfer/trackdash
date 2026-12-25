import type { ComponentProps } from 'react';
import { cn } from '#/lib/utils';

export function Skeleton({ className, ...props }: ComponentProps<'div'>) {
	return (
		<div
			aria-hidden="true"
			className={cn(
				'rounded-[0.9rem] [background-image:linear-gradient(100deg,color-mix(in_srgb,var(--foreground)_7%,transparent)_18%,color-mix(in_srgb,var(--foreground)_13%,transparent)_34%,color-mix(in_srgb,var(--foreground)_7%,transparent)_50%)] [background-size:220%_100%] animate-skeleton',
				className
			)}
			{...props}
		/>
	);
}

export function SkeletonText({
	className,
	lines = 1
}: {
	className?: string;
	lines?: number;
}) {
	return (
		<div className={cn('space-y-2', className)}>
			{Array.from({ length: lines }, (_, index) => (
				<Skeleton
					key={index}
					className={cn(
						'h-3.5',
						index === lines - 1 && lines > 1 ? 'w-2/3' : 'w-full'
					)}
				/>
			))}
		</div>
	);
}

export function SkeletonCircle({ className }: { className?: string }) {
	return <Skeleton className={cn('rounded-full', className)} />;
}
