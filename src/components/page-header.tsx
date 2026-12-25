import type { ReactNode } from 'react';
import { cn } from '#/lib/utils';

type Props = {
	eyebrow?: string;
	title: string;
	description?: ReactNode;
	actions?: ReactNode;
	className?: string;
};

export function PageHeader({
	eyebrow,
	title,
	description,
	actions,
	className
}: Props) {
	return (
		<header
			className={cn(
				'flex flex-col gap-4 pb-6 sm:flex-row sm:items-end sm:justify-between',
				className
			)}
		>
			<div className="min-w-0">
				{eyebrow && (
					<p className="mb-1.5 font-semibold text-[0.68rem] text-[var(--muted-foreground)] uppercase tracking-[0.14em]">
						{eyebrow}
					</p>
				)}
				<h1 className="font-semibold text-[clamp(1.7rem,4vw,2.4rem)] text-[var(--foreground)] leading-[1.05] tracking-[-0.03em]">
					{title}
				</h1>
				{description && (
					<p className="mt-2 max-w-2xl text-[0.95rem] text-[var(--muted-foreground)] leading-relaxed">
						{description}
					</p>
				)}
			</div>
			{actions && (
				<div className="flex shrink-0 flex-wrap items-center gap-2">
					{actions}
				</div>
			)}
		</header>
	);
}
