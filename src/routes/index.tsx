import { createFileRoute, redirect } from '@tanstack/react-router';
import { LockKeyhole, ShieldCheck } from 'lucide-react';
import { z } from 'zod';
import { AmbientBackdrop } from '#/components/ambient-backdrop';
import { SpotifyMark } from '#/components/brand/spotify-mark';
import { TrackdashMark } from '#/components/brand/trackdash-mark';
import { GlassPanel } from '#/components/glass-panel';
import { Button } from '#/components/ui/button';
import { getSession } from '#/lib/auth/auth.functions';
import { authClient } from '#/lib/auth/auth-client';

const loginSearchSchema = z.object({
	redirect: z.string().optional(),
	error: z.string().optional()
});

function safeRedirect(value: string | undefined): string {
	if (value?.startsWith('/') && !value.startsWith('//')) {
		return value;
	}

	return '/dashboard';
}

export const Route = createFileRoute('/')({
	validateSearch: (search) => loginSearchSchema.parse(search),
	beforeLoad: async ({ search }) => {
		const session = await getSession();

		if (session) {
			throw redirect({ href: safeRedirect(search.redirect) });
		}
	},
	head: () => ({
		meta: [{ title: 'Sign in · trackdash' }]
	}),
	component: LoginPage
});

function LoginPage() {
	const { redirect: redirectTo, error } = Route.useSearch();
	const callbackURL = safeRedirect(redirectTo);

	return (
		<main className="relative grid min-h-svh place-items-center overflow-hidden px-4 py-10 sm:px-6">
			<AmbientBackdrop drift />

			<div className="relative w-full max-w-[430px]">
				<GlassPanel className="px-6 py-8 sm:px-8 sm:py-9" radius="hero">
					<div className="flex items-center justify-between gap-4">
						<TrackdashMark size="lg" />
						<span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--glass-stroke)] bg-[var(--glass-fill-soft)] px-2.5 py-1 font-semibold text-[0.65rem] text-[var(--muted-foreground)] uppercase tracking-[0.12em]">
							<LockKeyhole className="size-3" aria-hidden="true" />
							Private
						</span>
					</div>

					<h1 className="mt-8 font-semibold text-[clamp(2.1rem,9vw,2.8rem)] text-[var(--foreground)] leading-[0.98] tracking-[-0.045em]">
						Your Spotify,
						<br />
						in glass.
					</h1>
					<p className="mt-4 text-[0.95rem] text-[var(--muted-foreground)] leading-relaxed">
						A calm, native-feeling dashboard for the artists, tracks, and
						playlists you actually keep coming back to.
					</p>

					{error && (
						<div
							className="mt-5 rounded-[1.1rem] border border-[color-mix(in_srgb,var(--destructive)_34%,transparent)] bg-[color-mix(in_srgb,var(--destructive)_12%,transparent)] px-3.5 py-3 text-[0.82rem] text-[var(--foreground)]"
							role="alert"
						>
							{error === 'auth'
								? 'Spotify sign-in did not finish. Please try again.'
								: error}
						</div>
					)}

					<Button
						className="mt-6 w-full"
						onClick={() =>
							authClient.signIn.social({
								provider: 'spotify',
								callbackURL
							})
						}
						size="lg"
						variant="primary"
					>
						<SpotifyMark className="size-[1.15rem]" />
						Continue with Spotify
					</Button>

					<div className="mt-5 flex items-start gap-2 text-[0.72rem] text-[var(--muted-foreground)] leading-relaxed">
						<ShieldCheck
							className="mt-0.5 size-3.5 shrink-0"
							aria-hidden="true"
						/>
						<p>
							Read-only access to your profile, top listening, playlists, and
							recently played history. trackdash never changes your library.
						</p>
					</div>
				</GlassPanel>

				<p className="mt-5 text-center text-[0.7rem] text-[var(--muted-foreground)]">
					Your Spotify data stays between you and Spotify.
				</p>
			</div>
		</main>
	);
}
