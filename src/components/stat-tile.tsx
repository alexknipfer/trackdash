import type { LucideIcon } from 'lucide-react';
import { GlassPanel } from '#/components/glass-panel';
import { cn } from '#/lib/utils';

type Props = {
	label: string;
	value: string | number;
	hint?: string;
	icon?: LucideIcon;
	className?: string;
};

export function StatTile({ label, value, hint, icon: Icon, className }: Props) {
	return (
		<GlassPanel
			className={cn('rounded-row px-4 py-3.5', className)}
			render={<div />}
			tone="subtle"
		>
			<div className="flex items-center gap-2 text-[var(--muted-foreground)]">
				{Icon && <Icon className="size-3.5" aria-hidden="true" />}
				<span className="font-semibold text-[0.66rem] uppercase tracking-[0.14em]">
					{label}
				</span>
			</div>
			<p className="mt-1.5 font-semibold text-[1.35rem] text-[var(--foreground)] leading-none tracking-[-0.02em]">
				{value}
			</p>
			{hint && (
				<p className="mt-1 text-[0.72rem] text-[var(--muted-foreground)]">
					{hint}
				</p>
			)}
		</GlassPanel>
	);
}
