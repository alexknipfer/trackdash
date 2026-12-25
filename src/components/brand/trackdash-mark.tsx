import { AudioLines } from 'lucide-react';
import { cn } from '#/lib/utils';

type Props = {
	className?: string;
	iconOnly?: boolean;
	size?: 'sm' | 'md' | 'lg';
};

const sizes = {
	sm: { mark: 'size-7 rounded-[0.65rem]', icon: 'size-4', word: 'text-lg' },
	md: { mark: 'size-9 rounded-[0.8rem]', icon: 'size-5', word: 'text-xl' },
	lg: { mark: 'size-12 rounded-[1rem]', icon: 'size-6', word: 'text-3xl' }
} as const;

export function TrackdashMark({
	className,
	iconOnly = false,
	size = 'md'
}: Props) {
	const scale = sizes[size];

	return (
		<span
			className={cn(
				'inline-flex select-none items-center gap-2.5 text-[var(--foreground)]',
				className
			)}
		>
			<span
				aria-hidden="true"
				className={cn(
					'brand-mark grid shrink-0 place-items-center bg-[var(--brand-mark-fill)]',
					scale.mark
				)}
			>
				<AudioLines className={cn('text-[var(--accent)]', scale.icon)} />
			</span>
			{!iconOnly && (
				<span
					className={cn(
						'brand-word font-semibold lowercase tracking-[-0.045em]',
						scale.word
					)}
				>
					trackdash
				</span>
			)}
		</span>
	);
}
