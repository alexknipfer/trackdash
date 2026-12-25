import { type CreateLinkProps, createLink } from '@tanstack/react-router';
import { ArrowUpRight } from 'lucide-react';
import type { ComponentProps, ReactNode } from 'react';
import { cn } from '#/lib/utils';

type Props = Omit<ComponentProps<'div'>, 'title'> & {
	title: ReactNode;
};

/**
 * A section title with room for an action on its trailing edge. The heading
 * lives here so its size and weight stay with the layout that spaces it.
 */
export function SectionHeading({
	children,
	className,
	title,
	...props
}: Props) {
	return (
		<div
			className={cn(
				'flex items-center justify-between gap-4 px-[1.15rem] pt-[1.1rem] pb-[0.4rem]',
				className
			)}
			{...props}
		>
			<h2 className="font-semibold text-[1rem]">{title}</h2>
			{children}
		</div>
	);
}

type AnchorProps = CreateLinkProps & {
	className?: string;
	children?: ReactNode;
};

function SectionLinkAnchor({ children, className, ...props }: AnchorProps) {
	return (
		<a
			className={cn(
				'text-[var(--muted-foreground)] text-[0.78rem] font-semibold no-underline',
				'transition-colors duration-[160ms] hover:text-[var(--foreground)]',
				className
			)}
			{...props}
		>
			{children}
			<ArrowUpRight aria-hidden="true" className="ml-1 inline size-3" />
		</a>
	);
}

/**
 * A quiet "see all" link with its arrow. Built with `createLink`, so it keeps
 * the router's `to` and `search` typing.
 */
export const SectionLink = createLink(SectionLinkAnchor);
