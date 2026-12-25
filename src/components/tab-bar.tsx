import { Link } from '@tanstack/react-router';
import { primaryNav } from '#/components/nav-items';
import { glassLens } from '#/lib/glass-lens';

export function TabBar() {
	return (
		<nav aria-label="Primary" className="tab-bar md:hidden" ref={glassLens}>
			<ul className="tab-bar__list">
				{primaryNav.map((item) => (
					<li key={item.to} className="flex-1">
						<Link
							activeOptions={{ exact: item.to === '/dashboard' }}
							activeProps={{
								className: 'is-active',
								'aria-current': 'page'
							}}
							className="tab-bar__link"
							to={item.to}
						>
							<span className="tab-bar__icon">
								<item.icon className="size-[1.15rem]" aria-hidden="true" />
							</span>
							<span className="tab-bar__label">{item.label}</span>
						</Link>
					</li>
				))}
			</ul>
		</nav>
	);
}
