import { useQuery } from '@tanstack/react-query';
import { Link, useNavigate } from '@tanstack/react-router';
import type { User } from 'better-auth';
import {
	Check,
	ExternalLink,
	LogOut,
	Monitor,
	Moon,
	Sun,
	UserRound
} from 'lucide-react';
import { useState } from 'react';
import { Avatar, AvatarFallback, AvatarImage } from '#/components/ui/avatar';
import {
	Menu,
	MenuContent,
	MenuGroup,
	MenuGroupLabel,
	MenuItem,
	MenuItemIcon,
	MenuItemIndicator,
	MenuRadioGroup,
	MenuRadioItem,
	MenuSeparator,
	MenuTrigger
} from '#/components/ui/menu';
import { authClient } from '#/lib/auth/auth-client';
import { formatNumber, getInitials } from '#/lib/format';
import { accountSummaryQuery } from '#/lib/spotify/queries';
import { type ThemeMode, useTheme } from '#/lib/theme';
import { cn } from '#/lib/utils';

type Props = {
	user: User;
	className?: string;
};

const themeOptions = [
	{ value: 'light', label: 'Light', icon: Sun },
	{ value: 'auto', label: 'Auto', icon: Monitor },
	{ value: 'dark', label: 'Dark', icon: Moon }
] as const;

export function ProfileMenu({ user, className }: Props) {
	const navigate = useNavigate();
	const { mode, setTheme } = useTheme();
	const [open, setOpen] = useState(false);
	const { data: summary } = useQuery({
		...accountSummaryQuery(),
		enabled: open,
		staleTime: 60_000
	});

	const name = user.name?.trim() || 'Spotify listener';
	const email = user.email || '';

	const handleAction = (value: string) => {
		if (value === 'logout') {
			return authClient.signOut().then(() => navigate({ to: '/' }));
		}
	};

	return (
		<Menu
			open={open}
			onOpenChange={setOpen}
			onAction={handleAction}
			presentation="auto"
		>
			<MenuTrigger
				aria-label="Account menu"
				className={cn(
					'inline-flex items-center justify-center p-[0.15rem] rounded-pill border-0 bg-transparent cursor-pointer transition-transform duration-[220ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.04] active:scale-[0.96] motion-reduce:hover:scale-100 motion-reduce:active:scale-100',
					className
				)}
				title="Account menu"
			>
				<Avatar className="size-10">
					{user.image ? <AvatarImage src={user.image} alt="" /> : null}
					<AvatarFallback>{getInitials(name)}</AvatarFallback>
				</Avatar>
			</MenuTrigger>

			<MenuContent className="w-[17.5rem]">
				<div className="flex items-center gap-[0.65rem] px-[0.6rem] pt-[0.55rem] pb-[0.5rem]">
					<Avatar className="size-11">
						{user.image ? <AvatarImage src={user.image} alt="" /> : null}
						<AvatarFallback>{getInitials(name)}</AvatarFallback>
					</Avatar>
					<div className="min-w-0">
						<p className="truncate font-semibold text-[0.92rem] text-[var(--foreground)]">
							{name}
						</p>
						{email && (
							<p className="truncate text-[0.75rem] text-[var(--muted-foreground)]">
								{email}
							</p>
						)}
					</div>
				</div>

				<div className="flex gap-[0.4rem] px-[0.6rem] pb-[0.55rem]">
					<span className="inline-flex items-baseline gap-[0.25rem] rounded-pill border border-[var(--glass-stroke)] bg-[var(--control-fill)] px-[0.55rem] py-[0.28rem] text-[0.66rem] text-[var(--muted-foreground)]">
						<strong className="text-[0.72rem] text-[var(--foreground)] tabular-nums">
							{summary ? formatNumber(summary.profile.followers.total) : '—'}
						</strong>
						followers
					</span>
					<span className="inline-flex items-baseline gap-[0.25rem] rounded-pill border border-[var(--glass-stroke)] bg-[var(--control-fill)] px-[0.55rem] py-[0.28rem] text-[0.66rem] text-[var(--muted-foreground)]">
						<strong className="text-[0.72rem] text-[var(--foreground)] tabular-nums">
							{summary ? formatNumber(summary.followingCount) : '—'}
						</strong>
						following
					</span>
				</div>

				<MenuSeparator />

				<MenuItem
					render={
						<Link onClick={() => setOpen(false)} to="/dashboard/profile" />
					}
					value="profile"
				>
					<MenuItemIcon>
						<UserRound />
					</MenuItemIcon>
					Profile
				</MenuItem>
				<MenuItem
					render={
						<a
							href="https://open.spotify.com"
							onClick={() => setOpen(false)}
							rel="noopener noreferrer"
							target="_blank"
						/>
					}
					value="spotify"
				>
					<MenuItemIcon>
						<ExternalLink />
					</MenuItemIcon>
					Open Spotify
				</MenuItem>

				<MenuSeparator />

				<MenuGroup>
					<MenuGroupLabel>Appearance</MenuGroupLabel>
					<MenuRadioGroup
						value={mode}
						onValueChange={(value) => setTheme(value as ThemeMode)}
					>
						{themeOptions.map((option) => (
							<MenuRadioItem key={option.value} value={option.value}>
								<MenuItemIcon>
									<option.icon />
								</MenuItemIcon>
								{option.label}
								<MenuItemIndicator className="ms-auto">
									<Check
										aria-hidden="true"
										className="size-3.5 text-[var(--accent)]"
									/>
								</MenuItemIndicator>
							</MenuRadioItem>
						))}
					</MenuRadioGroup>
				</MenuGroup>

				<MenuSeparator />

				<MenuItem value="logout" destructive>
					<MenuItemIcon>
						<LogOut />
					</MenuItemIcon>
					Log out
				</MenuItem>
			</MenuContent>
		</Menu>
	);
}
