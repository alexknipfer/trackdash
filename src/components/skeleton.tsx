import type { ComponentProps } from 'react';
import { cn } from '#/lib/utils';

export function Skeleton({ className, ...props }: ComponentProps<'div'>) {
	return (
		<div
			aria-hidden="true"
			className={cn('ui-skeleton rounded-[0.9rem]', className)}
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
