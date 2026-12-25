import {
	Clock3,
	Disc3,
	LayoutDashboard,
	ListMusic,
	UsersRound
} from 'lucide-react';

export const primaryNav = [
	{ to: '/dashboard', label: 'Overview', icon: LayoutDashboard },
	{ to: '/dashboard/artists', label: 'Artists', icon: UsersRound },
	{ to: '/dashboard/tracks', label: 'Tracks', icon: Disc3 },
	{ to: '/dashboard/playlists', label: 'Playlists', icon: ListMusic },
	{ to: '/dashboard/recent', label: 'Recent', icon: Clock3 }
] as const;
