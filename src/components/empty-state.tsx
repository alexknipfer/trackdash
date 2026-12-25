import type { LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';
import { cn } from '#/lib/utils';

type Props = {
	icon?: LucideIcon;
	title: string;
	description?: ReactNode;
	action?: ReactNode;
	className?: string;
};

export function EmptyState({
	icon: Icon,
	title,
	description,
	action,
	className
}: Props) {
	return (
		<div
			className={cn(
				'glass glass-subtle glass-specular flex flex-col items-center justify-center rounded-[var(--radius-glass)] px-6 py-14 text-center',
				className
			)}
		>
			{Icon && (
				<span className="mb-4 grid size-14 place-items-center rounded-full border border-[var(--glass-stroke)] bg-[var(--glass-fill)] text-[var(--muted-foreground)]">
					<Icon className="size-6" aria-hidden="true" />
				</span>
			)}
			<h2 className="font-semibold text-lg tracking-[-0.02em]">{title}</h2>
			{description && (
				<p className="mt-1.5 max-w-sm text-[var(--muted-foreground)] text-sm">
					{description}
				</p>
			)}
			{action && <div className="mt-5">{action}</div>}
		</div>
	);
}
