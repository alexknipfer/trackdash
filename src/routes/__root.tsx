import { TanStackDevtools } from '@tanstack/react-devtools';
import type { QueryClient } from '@tanstack/react-query';
import { ReactQueryDevtoolsPanel } from '@tanstack/react-query-devtools';
import {
	createRootRouteWithContext,
	HeadContent,
	Scripts,
	useRouteContext
} from '@tanstack/react-router';
import { TanStackRouterDevtoolsPanel } from '@tanstack/react-router-devtools';
import appCss from '../styles.css?url';

interface MyRouterContext {
	queryClient: QueryClient;
}

const THEME_INIT_SCRIPT = `(function(){try{var stored=window.localStorage.getItem('theme');var mode=(stored==='light'||stored==='dark'||stored==='auto')?stored:'auto';var prefersDark=window.matchMedia('(prefers-color-scheme: dark)').matches;var resolved=mode==='auto'?(prefersDark?'dark':'light'):mode;var root=document.documentElement;root.classList.remove('light','dark');root.classList.add(resolved);if(mode==='auto'){root.removeAttribute('data-theme')}else{root.setAttribute('data-theme',mode)}root.style.colorScheme=resolved;}catch(e){}})();`;

const title = 'trackdash — your Spotify listening, in glass';
const description =
	'A liquid-glass Spotify dashboard for your top artists, tracks, playlists, and listening history.';

export const Route = createRootRouteWithContext<MyRouterContext>()({
	head: () => ({
		meta: [
			{
				charSet: 'utf-8'
			},
			// Dark Reader rewrites the server HTML before hydration; trackdash has
			// its own dark theme, so opt out.
			{
				name: 'darkreader-lock',
				content: 'true'
			},
			{
				name: 'viewport',
				content: 'width=device-width, initial-scale=1, viewport-fit=cover'
			},
			{
				title
			},
			{
				name: 'description',
				content: description
			},
			{
				name: 'theme-color',
				media: '(prefers-color-scheme: light)',
				content: '#f4f2f8'
			},
			{
				name: 'theme-color',
				media: '(prefers-color-scheme: dark)',
				content: '#0a0a0b'
			},
			{
				property: 'og:type',
				content: 'website'
			},
			{
				property: 'og:title',
				content: title
			},
			{
				property: 'og:description',
				content: description
			},
			{
				property: 'og:site_name',
				content: 'trackdash'
			},
			{
				name: 'twitter:card',
				content: 'summary'
			},
			{
				name: 'twitter:title',
				content: title
			},
			{
				name: 'twitter:description',
				content: description
			}
		],
		links: [
			{
				rel: 'stylesheet',
				href: appCss
			},
			{
				rel: 'icon',
				type: 'image/svg+xml',
				href: '/favicon.svg'
			},
			{
				rel: 'apple-touch-icon',
				href: '/logo192.png'
			},
			{
				rel: 'manifest',
				href: '/manifest.json'
			}
		]
	}),
	shellComponent: RootDocument
});

function RootDocument({ children }: { children: React.ReactNode }) {
	const { queryClient } = useRouteContext({ from: '__root__' });

	return (
		<html lang="en" suppressHydrationWarning>
			<head>
				<script
					// biome-ignore lint/security/noDangerouslySetInnerHtml: theme bootstrap runs before paint
					dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }}
				/>
				<HeadContent />
			</head>
			<body className="font-sans antialiased [overflow-wrap:anywhere]">
				{children}
				{import.meta.env.DEV && (
					<TanStackDevtools
						config={{ position: 'bottom-right' }}
						plugins={[
							{
								name: 'TanStack Router',
								render: <TanStackRouterDevtoolsPanel />
							},
							{
								name: 'TanStack Query',
								render: <ReactQueryDevtoolsPanel client={queryClient} />
							}
						]}
					/>
				)}
				<Scripts />
			</body>
		</html>
	);
}
