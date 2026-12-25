import { ExternalLink } from 'lucide-react';
import {
	Tooltip,
	TooltipContent,
	TooltipTrigger
} from '#/components/ui/tooltip';
import { cn } from '#/lib/utils';

type Props = {
	href: string;
	label: string;
	className?: string;
};

export function ExternalLinkButton({ href, label, className }: Props) {
	return (
		<Tooltip type="label">
			<TooltipTrigger
				render={
					<a
						aria-label={label}
						className={cn(
							'ui-btn ui-btn--ghost ui-btn--icon-sm border border-[var(--glass-stroke)] bg-[var(--glass-fill)] text-[var(--foreground)] backdrop-blur-md',
							className
						)}
						href={href}
						rel="noopener noreferrer"
						target="_blank"
					/>
				}
			>
				<ExternalLink aria-hidden="true" />
			</TooltipTrigger>
			<TooltipContent>{label}</TooltipContent>
		</Tooltip>
	);
}
