import { Link } from '@tanstack/react-router';
import type { User } from 'better-auth';
import { TrackdashMark } from '#/components/brand/trackdash-mark';
import { GlassChrome } from '#/components/glass-chrome';
import { primaryNav } from '#/components/nav-items';
import { ProfileMenu } from '#/components/profile-menu';
import { glassLens } from '#/lib/glass-lens';

type Props = {
	user: User;
};

export function AppHeader({ user }: Props) {
	return (
		<div className="sticky top-0 z-40 mx-auto w-full max-w-[1240px] px-4 pt-3 md:px-7 md:pt-5 lg:px-9">
			<header className="grid grid-cols-[1fr_auto_1fr] items-center gap-3">
				<GlassChrome
					aria-label="trackdash home"
					className="flex h-12 items-center justify-self-start rounded-full pr-5 pl-2.5 no-underline outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] focus-visible:ring-offset-2"
					ref={glassLens}
					render={<Link to="/dashboard" />}
				>
					<TrackdashMark size="sm" />
				</GlassChrome>

				<GlassChrome
					aria-label="Primary"
					className="hidden h-12 items-center gap-1 rounded-full px-1.5 md:flex"
					ref={glassLens}
					render={<nav />}
				>
					{primaryNav.map((item) => (
						<Link
							activeOptions={{ exact: item.to === '/dashboard' }}
							activeProps={{
								'aria-current': 'page',
								'data-active': ''
							}}
							className="inline-flex h-[2.35rem] items-center justify-center px-[0.85rem] rounded-pill border border-transparent text-[var(--chrome-label)] text-[0.84rem] font-semibold no-underline transition-[color,background-color,border-color,box-shadow] duration-[180ms] hover:bg-[var(--button-hover)] hover:text-[var(--foreground)] data-active:border-[var(--glass-stroke)] data-active:bg-[color-mix(in_srgb,white_60%,transparent)] data-active:text-[var(--foreground)] dark:data-active:bg-[color-mix(in_srgb,white_16%,transparent)]"
							key={item.to}
							to={item.to}
						>
							{item.label}
						</Link>
					))}
				</GlassChrome>

				<GlassChrome
					className="col-start-3 grid size-12 place-items-center justify-self-end rounded-full"
					ref={glassLens}
					render={<div />}
				>
					<ProfileMenu user={user} />
				</GlassChrome>
			</header>
		</div>
	);
}
