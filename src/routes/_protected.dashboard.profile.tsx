import { useQuery } from '@tanstack/react-query';
import { createFileRoute, useNavigate } from '@tanstack/react-router';
import { LogOut, Monitor, Moon, Sun } from 'lucide-react';
import { AmbientBackdrop } from '#/components/ambient-backdrop';
import { SpotifyMark } from '#/components/brand/spotify-mark';
import { RouteError } from '#/components/error-state';
import { GlassPanel } from '#/components/glass-panel';
import { PageHeader } from '#/components/page-header';
import { DetailPageSkeleton } from '#/components/page-skeletons';
import { Avatar, AvatarFallback, AvatarImage } from '#/components/ui/avatar';
import { Button } from '#/components/ui/button';
import {
	SegmentedControl,
	SegmentedControlIndicator,
	SegmentedControlItem
} from '#/components/ui/segmented-control';
import { useHydrated } from '#/hooks/use-hydrated';
import { authClient } from '#/lib/auth/auth-client';
import { formatNumber, getImageBySize, getInitials } from '#/lib/format';
import { accountSummaryQuery } from '#/lib/spotify/queries';
import { type ThemeMode, useTheme } from '#/lib/theme';

export const Route = createFileRoute('/_protected/dashboard/profile')({
	pendingMs: 150,
	pendingMinMs: 300,
	loader: async ({ context }) => {
		await context.queryClient.ensureQueryData(accountSummaryQuery());
	},
	head: () => ({
		meta: [{ title: 'Profile · trackdash' }]
	}),
	pendingComponent: () => <DetailPageSkeleton circular />,
	errorComponent: ({ error }) => <RouteError error={error} />,
	component: ProfilePage
});

const themeOptions = [
	{ value: 'light', label: 'Light', icon: Sun },
	{ value: 'auto', label: 'Auto', icon: Monitor },
	{ value: 'dark', label: 'Dark', icon: Moon }
] as const;

function ProfilePage() {
	const hydrated = useHydrated();
	const navigate = useNavigate();
	const { data } = useQuery(accountSummaryQuery());
	const { mode, resolvedTheme, setTheme } = useTheme();

	if (!data) {
		return <DetailPageSkeleton circular />;
	}

	const { profile, followingCount, playlistCount, topGenres } = data;
	const name = profile.display_name?.trim() || 'Spotify listener';
	const avatar = getImageBySize(profile.images, 320);

	return (
		<>
			<AmbientBackdrop images={[profile.images.at(-1)]} />
			<div className="space-y-4">
				<PageHeader
					description="Your account, appearance, and the genres that define your listening."
					eyebrow="Account"
					title="Profile"
				/>

				<GlassPanel radius="hero">
					<div className="hero-panel">
						<Avatar className="size-28 border border-[var(--glass-stroke)] shadow-[0_24px_50px_-24px_rgba(0,0,0,0.6)] sm:size-32">
							{avatar ? <AvatarImage src={avatar} alt="" /> : null}
							<AvatarFallback className="text-2xl">
								{getInitials(name)}
							</AvatarFallback>
						</Avatar>

						<div className="min-w-0 flex-1">
							<p className="font-semibold text-[0.66rem] text-[var(--muted-foreground)] uppercase tracking-[0.14em]">
								Spotify profile
							</p>
							<h2 className="mt-1 font-semibold text-[clamp(1.8rem,6vw,3rem)] leading-[0.98] tracking-[-0.04em]">
								{name}
							</h2>
							<p className="mt-1.5 text-[0.9rem] text-[var(--muted-foreground)]">
								{profile.email}
							</p>

							<div className="mt-3 flex flex-wrap gap-2">
								<span className="chip">
									{formatNumber(profile.followers.total)} followers
								</span>
								<span className="chip">
									{formatNumber(followingCount)} following
								</span>
								<span className="chip">
									{formatNumber(playlistCount)} playlists
								</span>
							</div>

							<div className="mt-4">
								<Button
									render={
										<a
											href={profile.external_urls?.spotify}
											rel="noopener noreferrer"
											target="_blank"
										/>
									}
									size="sm"
									variant="secondary"
								>
									<SpotifyMark />
									Open Spotify
								</Button>
							</div>
						</div>
					</div>
				</GlassPanel>

				<div className="grid gap-4 lg:grid-cols-2">
					<GlassPanel className="p-5">
						<div className="flex items-start justify-between gap-3">
							<div>
								<h2 className="font-semibold text-[1rem] tracking-[-0.02em]">
									Appearance
								</h2>
								<p className="mt-1 text-[0.83rem] text-[var(--muted-foreground)]">
									{hydrated
										? `Auto follows your system setting. Currently ${resolvedTheme}.`
										: 'Auto follows your system setting.'}
								</p>
							</div>
						</div>

						<div className="mt-4">
							{hydrated ? (
								<SegmentedControl
									aria-label="Appearance"
									onValueChange={(value) => setTheme(value as ThemeMode)}
									value={mode}
								>
									<SegmentedControlIndicator />
									{themeOptions.map((option) => (
										<SegmentedControlItem
											key={option.value}
											value={option.value}
										>
											<option.icon aria-hidden="true" />
											{option.label}
										</SegmentedControlItem>
									))}
								</SegmentedControl>
							) : (
								<span className="ui-skeleton block h-9 w-full max-w-[18rem] rounded-full" />
							)}
						</div>
					</GlassPanel>

					<GlassPanel className="p-5">
						<h2 className="font-semibold text-[1rem] tracking-[-0.02em]">
							Account
						</h2>
						<p className="mt-1 text-[0.83rem] text-[var(--muted-foreground)]">
							Signing out clears your session on this device.
						</p>
						<div className="mt-4">
							<Button
								onClick={() =>
									authClient.signOut().then(() => navigate({ to: '/' }))
								}
								variant="destructive"
							>
								<LogOut aria-hidden="true" />
								Log out
							</Button>
						</div>
					</GlassPanel>
				</div>

				<GlassPanel className="p-5">
					<h2 className="font-semibold text-[1rem] tracking-[-0.02em]">
						Top genres
					</h2>
					<p className="mt-1 text-[0.83rem] text-[var(--muted-foreground)]">
						The genres your top artists share most often.
					</p>
					{topGenres.length > 0 ? (
						<div className="chip-row mt-3">
							{topGenres.map((genre) => (
								<span className="chip" key={genre}>
									{genre}
								</span>
							))}
						</div>
					) : (
						<p className="mt-3 text-[0.82rem] text-[var(--muted-foreground)]">
							No genres in your current top artists.
						</p>
					)}
				</GlassPanel>
			</div>
		</>
	);
}
