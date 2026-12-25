import {
	infiniteQueryOptions,
	keepPreviousData,
	queryOptions
} from '@tanstack/react-query';
import {
	getAccountSummary,
	getArtistDetails,
	getCurrentlyPlaying,
	getDashboardData,
	getPlaylistDetails,
	getPlaylistTracksPage,
	getRecentlyPlayed,
	getTopArtistsByRange,
	getTopTracksByRange,
	getTrackDetails,
	getUserPlaylistsPage
} from '#/lib/spotify/spotify.functions';
import type { SpotifyTimeRange } from '#/types/spotify';

export const queryKeys = {
	accountSummary: ['account-summary'] as const,
	artist: (id: string) => ['artist', id] as const,
	dashboard: ['dashboard'] as const,
	nowPlaying: ['now-playing'] as const,
	playlist: (id: string) => ['playlist', id] as const,
	playlistTracks: (id: string) => ['playlist-tracks', id] as const,
	playlists: ['playlists'] as const,
	recent: ['recent'] as const,
	topArtists: (range: SpotifyTimeRange) => ['top-artists', range] as const,
	topTracks: (range: SpotifyTimeRange) => ['top-tracks', range] as const,
	track: (id: string) => ['track', id] as const
};

export const dashboardQuery = () =>
	queryOptions({
		queryKey: queryKeys.dashboard,
		queryFn: () => getDashboardData(),
		staleTime: 60_000
	});

export const accountSummaryQuery = () =>
	queryOptions({
		queryKey: queryKeys.accountSummary,
		queryFn: () => getAccountSummary(),
		staleTime: 60_000
	});

export const topArtistsQuery = (range: SpotifyTimeRange) =>
	queryOptions({
		queryKey: queryKeys.topArtists(range),
		queryFn: () => getTopArtistsByRange({ data: { range, limit: 50 } }),
		staleTime: 60_000,
		placeholderData: keepPreviousData
	});

export const topTracksQuery = (range: SpotifyTimeRange) =>
	queryOptions({
		queryKey: queryKeys.topTracks(range),
		queryFn: () => getTopTracksByRange({ data: { range, limit: 50 } }),
		staleTime: 60_000,
		placeholderData: keepPreviousData
	});

export const artistQuery = (id: string) =>
	queryOptions({
		queryKey: queryKeys.artist(id),
		queryFn: () => getArtistDetails({ data: { id } }),
		staleTime: 60_000
	});

export const trackQuery = (id: string) =>
	queryOptions({
		queryKey: queryKeys.track(id),
		queryFn: () => getTrackDetails({ data: { id } }),
		staleTime: 60_000
	});

export const playlistsFirstPageQuery = () =>
	queryOptions({
		queryKey: [...queryKeys.playlists, 'page', 0] as const,
		queryFn: () => getUserPlaylistsPage({ data: { limit: 24, offset: 0 } }),
		staleTime: 60_000
	});

export const playlistsInfiniteQuery = () =>
	infiniteQueryOptions({
		queryKey: [...queryKeys.playlists, 'infinite'] as const,
		queryFn: ({ pageParam }) =>
			getUserPlaylistsPage({ data: { limit: 24, offset: pageParam } }),
		initialPageParam: 0,
		getNextPageParam: (lastPage) => {
			const nextOffset = lastPage.offset + lastPage.limit;
			return nextOffset < lastPage.total ? nextOffset : undefined;
		},
		staleTime: 60_000
	});

export const playlistQuery = (id: string) =>
	queryOptions({
		queryKey: queryKeys.playlist(id),
		queryFn: () => getPlaylistDetails({ data: { id } }),
		staleTime: 60_000
	});

export const playlistTracksFirstPageQuery = (id: string) =>
	queryOptions({
		queryKey: [...queryKeys.playlistTracks(id), 'page', 0] as const,
		queryFn: () =>
			getPlaylistTracksPage({ data: { id, limit: 50, offset: 0 } }),
		staleTime: 60_000
	});

export const playlistTracksInfiniteQuery = (id: string) =>
	infiniteQueryOptions({
		queryKey: [...queryKeys.playlistTracks(id), 'infinite'] as const,
		queryFn: ({ pageParam }) =>
			getPlaylistTracksPage({ data: { id, limit: 50, offset: pageParam } }),
		initialPageParam: 0,
		getNextPageParam: (lastPage) => {
			const nextOffset = lastPage.offset + lastPage.limit;
			return nextOffset < lastPage.total ? nextOffset : undefined;
		},
		staleTime: 60_000
	});

export const recentlyPlayedQuery = () =>
	queryOptions({
		queryKey: queryKeys.recent,
		queryFn: () => getRecentlyPlayed({ data: { limit: 50 } }),
		staleTime: 60_000
	});

export const nowPlayingQuery = () =>
	queryOptions({
		queryKey: queryKeys.nowPlaying,
		queryFn: () => getCurrentlyPlaying(),
		staleTime: 30_000,
		refetchInterval: 30_000,
		refetchIntervalInBackground: false
	});
