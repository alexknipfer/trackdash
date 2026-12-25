import { Link } from '@tanstack/react-router';
import type { User } from 'better-auth';
import { TrackdashMark } from '#/components/brand/trackdash-mark';
import { primaryNav } from '#/components/nav-items';
import { ProfileMenu } from '#/components/profile-menu';

type Props = {
	user: User;
};

export function AppHeader({ user }: Props) {
	return (
		<div className="sticky top-0 z-40 mx-auto w-full max-w-[1240px] px-4 pt-3 md:px-6 md:pt-5">
			<header className="glass glass-chrome glass-specular flex h-16 items-center justify-between gap-3 rounded-[1.35rem] px-3.5 md:px-4">
				<Link
					aria-label="trackdash home"
					className="rounded-full px-1 py-1 outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] focus-visible:ring-offset-2"
					to="/dashboard"
				>
					<TrackdashMark size="sm" />
				</Link>

				<nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
					{primaryNav.map((item) => (
						<Link
							activeOptions={{ exact: item.to === '/dashboard' }}
							activeProps={{
								'aria-current': 'page',
								className: 'is-active'
							}}
							className="app-nav-link"
							key={item.to}
							to={item.to}
						>
							{item.label}
						</Link>
					))}
				</nav>

				<div className="flex items-center gap-1.5">
					<ProfileMenu user={user} />
				</div>
			</header>
		</div>
	);
}
