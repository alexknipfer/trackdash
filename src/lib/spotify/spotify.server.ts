import { getRequestHeaders } from '@tanstack/react-start/server';
import ky, { HTTPError } from 'ky';
import type { z } from 'zod';
import { auth } from '#/lib/auth/auth.server';
import {
	artistTopTracksSchema,
	followedArtistsSchema,
	playlistTracksPageSchema,
	recentlyPlayedPageSchema,
	spotifyArtistSchema,
	spotifyAudioFeaturesSchema,
	spotifyCurrentlyPlayingSchema,
	spotifyPlaylistSchema,
	spotifyProfileSchema,
	type spotifyTimeRangeSchema,
	spotifyTrackSchema,
	topArtistsPageSchema,
	topTracksPageSchema,
	userPlaylistsPageSchema
} from '#/types/spotify';

export class SpotifyApiError extends Error {
	readonly status: number;
	readonly code?: string;

	constructor(message: string, status = 500, code?: string) {
		super(message);
		this.name = 'SpotifyApiError';
		this.status = status;
		this.code = code;
	}
}

export const authorizeMiddleware = async (state: { request: Request }) => {
	const { request } = state;

	try {
		const response = await auth.api.getAccessToken({
			body: {
				useAccountCookie: true
			},
			headers: getRequestHeaders()
		});

		request.headers.set('Authorization', `Bearer ${response.accessToken}`);
	} catch {
		throw new SpotifyApiError(
			'Your Spotify session expired. Reconnect Spotify to continue.',
			401,
			'reconnect_required'
		);
	}
};

const spotifyClientMiddleware = {
	beforeRequest: [authorizeMiddleware]
};

export function createSpotifyApiClient() {
	return ky.create({
		prefix: 'https://api.spotify.com/v1',
		timeout: 15_000,
		retry: {
			limit: 1,
			methods: ['get'],
			statusCodes: [429, 500, 502, 503, 504],
			afterStatusCodes: [429, 500, 502, 503, 504],
			maxRetryAfter: 10_000,
			backoffLimit: 1_500
		},
		hooks: spotifyClientMiddleware
	});
}

const spotifyApi = createSpotifyApiClient();

async function normalizeError(error: unknown): Promise<SpotifyApiError> {
	if (error instanceof SpotifyApiError) {
		return error;
	}

	if (error instanceof HTTPError) {
		const status = error.response.status;
		let message = error.response.statusText || 'Spotify request failed.';
		let code: string | undefined;

		try {
			const body = (await error.response.clone().json()) as {
				error?: { message?: string; reason?: string };
			};
			message = body?.error?.message || message;
			code = body?.error?.reason;
		} catch {
			// Spotify does not always return JSON; the status text is enough.
		}

		if (status === 401) {
			message = 'Your Spotify session expired. Reconnect Spotify to continue.';
			code = 'reconnect_required';
		}

		return new SpotifyApiError(message, status, code);
	}

	const message =
		error instanceof Error ? error.message : 'Spotify request failed.';

	if (/reconnect|expired|unauthorized/i.test(message)) {
		return new SpotifyApiError(
			'Your Spotify session expired. Reconnect Spotify to continue.',
			401,
			'reconnect_required'
		);
	}

	return new SpotifyApiError(message, 500);
}

async function parseJson<T>(
	response: Response,
	schema: z.ZodType<T>
): Promise<T> {
	const text = await response.text();

	if (!text.trim()) {
		throw new SpotifyApiError('Spotify returned an empty response.', 502);
	}

	let payload: unknown;

	try {
		payload = JSON.parse(text);
	} catch {
		throw new SpotifyApiError('Spotify returned invalid JSON.', 502);
	}

	const parsed = schema.safeParse(payload);

	if (!parsed.success) {
		throw new SpotifyApiError(
			'Spotify returned an unexpected response shape.',
			502,
			'invalid_response'
		);
	}

	return parsed.data;
}

type SearchParams = Record<string, string | number | undefined>;

async function getJson<T>(
	path: string,
	schema: z.ZodType<T>,
	searchParams?: SearchParams
): Promise<T> {
	try {
		const response = await spotifyApi.get(path, {
			searchParams
		});

		return await parseJson(response, schema);
	} catch (error) {
		throw await normalizeError(error);
	}
}

export function getProfile() {
	return getJson('me', spotifyProfileSchema);
}

export async function getFollowingCount(): Promise<number> {
	const data = await getJson('me/following', followedArtistsSchema, {
		type: 'artist',
		limit: 1
	});

	return data.artists.total;
}

type TopOptions = {
	limit?: number;
	range?: z.infer<typeof spotifyTimeRangeSchema>;
};

export function getTopArtists({
	limit = 50,
	range = 'medium_term'
}: TopOptions = {}) {
	return getJson('me/top/artists', topArtistsPageSchema, {
		limit,
		time_range: range
	});
}

export function getTopTracks({
	limit = 50,
	range = 'medium_term'
}: TopOptions = {}) {
	return getJson('me/top/tracks', topTracksPageSchema, {
		limit,
		time_range: range
	});
}

export function getArtist(id: string) {
	return getJson(`artists/${encodeURIComponent(id)}`, spotifyArtistSchema);
}

export function getArtistTopTracks(id: string) {
	return getJson(
		`artists/${encodeURIComponent(id)}/top-tracks`,
		artistTopTracksSchema
	);
}

export function getTrack(id: string) {
	return getJson(`tracks/${encodeURIComponent(id)}`, spotifyTrackSchema);
}

export async function getAudioFeatures(id: string) {
	try {
		return await getJson(
			`audio-features/${encodeURIComponent(id)}`,
			spotifyAudioFeaturesSchema
		);
	} catch (error) {
		if (
			error instanceof SpotifyApiError &&
			(error.status === 403 || error.status === 404)
		) {
			return null;
		}

		throw error;
	}
}

export function getUserPlaylists({
	limit = 24,
	offset = 0
}: {
	limit?: number;
	offset?: number;
} = {}) {
	return getJson('me/playlists', userPlaylistsPageSchema, { limit, offset });
}

export function getPlaylist(id: string) {
	return getJson(`playlists/${encodeURIComponent(id)}`, spotifyPlaylistSchema);
}

export function getPlaylistTracks(
	id: string,
	{ limit = 50, offset = 0 }: { limit?: number; offset?: number } = {}
) {
	return getJson(
		`playlists/${encodeURIComponent(id)}/tracks`,
		playlistTracksPageSchema,
		{ limit, offset }
	);
}

export function getRecentlyPlayed({ limit = 50 }: { limit?: number } = {}) {
	return getJson('me/player/recently-played', recentlyPlayedPageSchema, {
		limit
	});
}

export async function getCurrentlyPlaying() {
	try {
		const response = await spotifyApi.get('me/player/currently-playing');

		if (response.status === 204) {
			return null;
		}

		const text = await response.text();

		if (!text.trim()) {
			return null;
		}

		let payload: unknown;

		try {
			payload = JSON.parse(text);
		} catch {
			return null;
		}

		const parsed = spotifyCurrentlyPlayingSchema.safeParse(payload);

		return parsed.success ? parsed.data : null;
	} catch (error) {
		throw await normalizeError(error);
	}
}
