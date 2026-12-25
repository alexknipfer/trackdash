import type { LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';
import { GlassPanel } from '#/components/glass-panel';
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
		<GlassPanel
			className={cn(
				'flex flex-col items-center justify-center px-6 py-14 text-center',
				className
			)}
			render={<div />}
			tone="subtle"
		>
			{Icon && (
				<span className="mb-4 grid size-14 place-items-center rounded-full bg-[var(--control-fill)] text-[var(--muted-foreground)]">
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
		</GlassPanel>
	);
}
