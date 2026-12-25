import { Link } from '@tanstack/react-router';
import type { User } from 'better-auth';
import { TrackdashMark } from '#/components/brand/trackdash-mark';
import { primaryNav } from '#/components/nav-items';
import { ProfileMenu } from '#/components/profile-menu';
import { glassLens } from '#/lib/glass-lens';

type Props = {
	user: User;
};

export function AppHeader({ user }: Props) {
	return (
		<div className="sticky top-0 z-40 mx-auto w-full max-w-[1240px] px-4 pt-3 md:px-6 md:pt-5">
			<header className="grid grid-cols-[1fr_auto_1fr] items-center gap-3">
				<Link
					aria-label="trackdash home"
					className="glass-chrome flex h-12 items-center justify-self-start rounded-full pr-5 pl-2.5 no-underline outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] focus-visible:ring-offset-2"
					ref={glassLens}
					to="/dashboard"
				>
					<TrackdashMark size="sm" />
				</Link>

				<nav
					aria-label="Primary"
					className="glass-chrome hidden h-12 items-center gap-1 rounded-full px-1.5 md:flex"
					ref={glassLens}
				>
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

				<div
					className="glass-chrome col-start-3 grid size-12 place-items-center justify-self-end rounded-full"
					ref={glassLens}
				>
					<ProfileMenu user={user} />
				</div>
			</header>
		</div>
	);
}
