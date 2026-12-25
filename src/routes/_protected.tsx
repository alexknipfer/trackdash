import { createFileRoute, Outlet, redirect } from '@tanstack/react-router';
import { AmbientBackdrop } from '#/components/ambient-backdrop';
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
			<a className="skip-link" href="#main">
				Skip to content
			</a>
			<AmbientBackdrop drift />
			<AppHeader user={user} />
			<main className="app-main" id="main">
				<Outlet />
			</main>
			<NowPlaying />
			<TabBar />
		</div>
	);
}
