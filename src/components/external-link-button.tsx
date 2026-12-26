import { ExternalLink } from 'lucide-react';
import {
	buttonBase,
	buttonSizes,
	buttonVariants
} from '#/components/ui/button';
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
							buttonBase,
							buttonVariants.ghost,
							buttonSizes['icon-sm'],
							'bg-[var(--glass-fill-strong)] text-[var(--foreground)] backdrop-blur-md',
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
