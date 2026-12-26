import { createFileRoute, Outlet, redirect } from '@tanstack/react-router';
import { AppHeader } from '#/components/app-header';
import { NowPlaying } from '#/components/now-playing';
import { TabBar } from '#/components/tab-bar';
import { getSession } from '#/lib/auth/auth.functions';

export const Route = createFileRoute('/_protected')({
	beforeLoad: async ({ location }) => {
		const session = await getSession();

		if (!session) {
			throw redirect({
				to: '/',
				search: { redirect: location.href }
			});
		}

		return { user: session.user };
	},
	component: ProtectedLayout
});

function ProtectedLayout() {
	const { user } = Route.useRouteContext();

	return (
		<div className="relative min-h-svh">
			<a
				className="fixed top-[-120px] left-3.5 z-[100] rounded-pill border border-[var(--glass-stroke)] bg-[var(--surface-opaque-strong)] px-4 py-[0.7rem] text-[var(--foreground)] text-[0.85rem] font-semibold no-underline shadow-[var(--glass-shadow)] transition-[top] duration-[180ms] focus:top-3.5"
				href="#main"
			>
				Skip to content
			</a>
			<AppHeader user={user} />
			<main
				className="mx-auto w-full max-w-[1240px] px-4 pt-[1.35rem] pb-[calc(13rem+env(safe-area-inset-bottom,0px))] md:px-7 md:pt-8 md:pb-32 lg:px-9 lg:pt-[2.4rem]"
				id="main"
			>
				<Outlet />
			</main>
			<NowPlaying />
			<TabBar />
		</div>
	);
}
