import { useRouter } from '@tanstack/react-router';
import { AlertTriangle, RotateCcw } from 'lucide-react';
import { GlassPanel } from '#/components/glass-panel';
import { Button } from '#/components/ui/button';
import { authClient } from '#/lib/auth/auth-client';
import { cn } from '#/lib/utils';

function getErrorMessage(error: unknown): string {
	if (error instanceof Error && error.message) {
		return error.message;
	}

	if (typeof error === 'string') {
		return error;
	}

	if (
		error &&
		typeof error === 'object' &&
		'message' in error &&
		typeof error.message === 'string' &&
		error.message
	) {
		return error.message;
	}

	return 'Something went wrong while loading your Spotify data.';
}

export function isReconnectError(error: unknown): boolean {
	const message = getErrorMessage(error).toLowerCase();
	return (
		message.includes('reconnect') ||
		message.includes('expired') ||
		message.includes('unauthorized') ||
		message.includes('401')
	);
}

type Props = {
	error: unknown;
	onRetry?: () => void;
	className?: string;
};

export function ErrorState({ error, onRetry, className }: Props) {
	const reconnect = isReconnectError(error);

	return (
		<GlassPanel
			className={cn(
				'flex flex-col items-center px-6 py-14 text-center',
				className
			)}
		>
			<span className="mb-4 grid size-14 place-items-center rounded-full border border-[color-mix(in_srgb,var(--destructive)_30%,transparent)] bg-[color-mix(in_srgb,var(--destructive)_12%,transparent)] text-[var(--destructive)]">
				<AlertTriangle className="size-6" aria-hidden="true" />
			</span>
			<h2 className="font-semibold text-lg tracking-[-0.02em]">
				{reconnect ? 'Reconnect Spotify' : 'That did not load'}
			</h2>
			<p className="mt-1.5 max-w-md text-[var(--muted-foreground)] text-sm">
				{reconnect
					? 'Your Spotify session has expired. Reconnect to keep tracking your listening.'
					: getErrorMessage(error)}
			</p>
			<div className="mt-5 flex flex-wrap items-center justify-center gap-2">
				{reconnect ? (
					<Button
						onClick={() =>
							authClient.signIn.social({
								provider: 'spotify',
								callbackURL: window.location.pathname + window.location.search
							})
						}
						variant="primary"
					>
						Reconnect Spotify
					</Button>
				) : (
					onRetry && (
						<Button onClick={onRetry} variant="secondary">
							<RotateCcw aria-hidden="true" />
							Try again
						</Button>
					)
				)}
			</div>
		</GlassPanel>
	);
}

type RouteErrorProps = {
	error: unknown;
	reset?: () => void;
};

export function RouteError({ error, reset }: RouteErrorProps) {
	const router = useRouter();

	return (
		<ErrorState
			error={error}
			onRetry={() => {
				reset?.();
				void router.invalidate();
			}}
		/>
	);
}
