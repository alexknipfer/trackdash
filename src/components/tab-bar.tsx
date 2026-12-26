import { Link } from '@tanstack/react-router';
import { GlassChrome } from '#/components/glass-chrome';
import { primaryNav } from '#/components/nav-items';
import { glassLens } from '#/lib/glass-lens';

export function TabBar() {
	return (
		<GlassChrome
			aria-label="Primary"
			className="fixed bottom-[calc(10px+env(safe-area-inset-bottom,0px))] left-1/2 z-[45] w-[min(calc(100%-22px),480px)] -translate-x-1/2 rounded-[2rem] md:hidden"
			ref={glassLens}
			render={<nav />}
		>
			<ul className="m-0 flex list-none items-center p-[0.32rem]">
				{primaryNav.map((item) => (
					<li key={item.to} className="flex-1">
						<Link
							activeOptions={{ exact: item.to === '/dashboard' }}
							activeProps={{
								'aria-current': 'page',
								'data-active': ''
							}}
							className="group flex flex-col items-center justify-center gap-[0.15rem] rounded-[1.6rem] px-[0.1rem] pt-[0.28rem] pb-[0.24rem] text-[var(--chrome-label)] text-[0.65rem] font-semibold leading-none no-underline transition-colors duration-[180ms] data-active:text-[var(--foreground)]"
							to={item.to}
						>
							<span className="grid h-[1.75rem] w-[2.35rem] place-items-center rounded-pill transition-[background-color,color,transform,box-shadow] duration-[220ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-active:scale-[0.92] motion-reduce:group-active:scale-100 group-data-[active]:bg-[linear-gradient(180deg,color-mix(in_srgb,var(--accent)_94%,white),color-mix(in_srgb,var(--accent)_82%,#07552a))] group-data-[active]:text-[var(--accent-foreground)] group-data-[active]:shadow-[inset_0_1px_0_color-mix(in_srgb,white_50%,transparent),0_8px_18px_-8px_color-mix(in_srgb,var(--accent)_70%,transparent)]">
								<item.icon className="size-[1.15rem]" aria-hidden="true" />
							</span>
							<span className="text-[0.62rem] tracking-[0.01em]">
								{item.label}
							</span>
						</Link>
					</li>
				))}
			</ul>
		</GlassChrome>
	);
}
