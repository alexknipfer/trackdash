import { createServerFn } from '@tanstack/react-start';
import { z } from 'zod';
import { titlecase } from '#/lib/format';
import {
	getCurrentlyPlaying as fetchCurrentlyPlaying,
	getRecentlyPlayed as fetchRecentlyPlayed,
	getArtist,
	getArtistTopTracks,
	getAudioFeatures,
	getFollowingCount,
	getPlaylist,
	getPlaylistTracks,
	getProfile,
	getTopArtists,
	getTopTracks,
	getTrack,
	getUserPlaylists
} from '#/lib/spotify/spotify.server';
import { type SpotifyArtist, spotifyTimeRangeSchema } from '#/types/spotify';

const noInput = z.object({}).optional();

const rangeInput = z.object({
	range: spotifyTimeRangeSchema,
	limit: z.number().int().min(1).max(50).default(50)
});

const idInput = z.object({
	id: z.string().min(1)
});

const playlistsInput = z.object({
	limit: z.number().int().min(1).max(50).default(24),
	offset: z.number().int().min(0).default(0)
});

const playlistTracksInput = z.object({
	id: z.string().min(1),
	limit: z.number().int().min(1).max(100).default(50),
	offset: z.number().int().min(0).default(0)
});

const recentlyPlayedInput = z.object({
	limit: z.number().int().min(1).max(50).default(50)
});

function getTopGenres(artists: SpotifyArtist[], limit = 5): string[] {
	const counts = new Map<string, number>();

	for (const artist of artists) {
		for (const genre of artist.genres) {
			const normalized = genre.trim().toLowerCase();
			if (!normalized) {
				continue;
			}
			counts.set(normalized, (counts.get(normalized) ?? 0) + 1);
		}
	}

	return Array.from(counts.entries())
		.sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
		.slice(0, limit)
		.map(([genre]) => titlecase(genre));
}

export const getDashboardData = createServerFn({ method: 'GET' })
	.validator(noInput)
	.handler(async () => {
		const [profile, followingCount, playlists, topArtists, topTracks] =
			await Promise.all([
				getProfile(),
				getFollowingCount(),
				getUserPlaylists({ limit: 1, offset: 0 }),
				getTopArtists({ limit: 10, range: 'long_term' }),
				getTopTracks({ limit: 10, range: 'long_term' })
			]);

		return {
			profile,
			followingCount,
			playlistCount: playlists.total,
			topArtists: topArtists.items,
			topTracks: topTracks.items,
			topGenres: getTopGenres(topArtists.items)
		};
	});

export const getAccountSummary = createServerFn({ method: 'GET' })
	.validator(noInput)
	.handler(async () => {
		const [profile, followingCount, playlists, topArtists] = await Promise.all([
			getProfile(),
			getFollowingCount(),
			getUserPlaylists({ limit: 1, offset: 0 }),
			getTopArtists({ limit: 10, range: 'long_term' })
		]);

		return {
			profile,
			followingCount,
			playlistCount: playlists.total,
			topGenres: getTopGenres(topArtists.items)
		};
	});

export const getTopArtistsByRange = createServerFn({ method: 'GET' })
	.validator(rangeInput)
	.handler(async ({ data }) => {
		return getTopArtists({ limit: data.limit, range: data.range });
	});

export const getTopTracksByRange = createServerFn({ method: 'GET' })
	.validator(rangeInput)
	.handler(async ({ data }) => {
		return getTopTracks({ limit: data.limit, range: data.range });
	});

export const getArtistDetails = createServerFn({ method: 'GET' })
	.validator(idInput)
	.handler(async ({ data }) => {
		const [artist, topTracks] = await Promise.all([
			getArtist(data.id),
			getArtistTopTracks(data.id)
		]);

		return {
			artist,
			topTracks: topTracks.tracks
		};
	});

export const getTrackDetails = createServerFn({ method: 'GET' })
	.validator(idInput)
	.handler(async ({ data }) => {
		const [track, audioFeatures] = await Promise.all([
			getTrack(data.id),
			getAudioFeatures(data.id)
		]);

		return {
			track,
			audioFeatures
		};
	});

export const getUserPlaylistsPage = createServerFn({ method: 'GET' })
	.validator(playlistsInput)
	.handler(async ({ data }) => {
		return getUserPlaylists({ limit: data.limit, offset: data.offset });
	});

export const getPlaylistDetails = createServerFn({ method: 'GET' })
	.validator(idInput)
	.handler(async ({ data }) => {
		return getPlaylist(data.id);
	});

export const getPlaylistTracksPage = createServerFn({ method: 'GET' })
	.validator(playlistTracksInput)
	.handler(async ({ data }) => {
		return getPlaylistTracks(data.id, {
			limit: data.limit,
			offset: data.offset
		});
	});

export const getRecentlyPlayed = createServerFn({ method: 'GET' })
	.validator(recentlyPlayedInput)
	.handler(async ({ data }) => {
		return fetchRecentlyPlayed({ limit: data.limit });
	});

export const getCurrentlyPlaying = createServerFn({ method: 'GET' })
	.validator(noInput)
	.handler(async () => {
		return fetchCurrentlyPlaying();
	});
