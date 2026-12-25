import { z } from 'zod';

export const spotifyTimeRangeSchema = z.enum([
	'long_term',
	'medium_term',
	'short_term'
]);

export type SpotifyTimeRange = z.infer<typeof spotifyTimeRangeSchema>;

export const spotifyImageSchema = z.object({
	url: z.string(),
	height: z.number().nullable().optional(),
	width: z.number().nullable().optional()
});

export type SpotifyImage = z.infer<typeof spotifyImageSchema>;

export const externalUrlsSchema = z.object({
	spotify: z.string()
});

export type ExternalUrls = z.infer<typeof externalUrlsSchema>;

export const followersSchema = z.object({
	href: z.string().nullable().optional(),
	total: z.number()
});

export type Followers = z.infer<typeof followersSchema>;

export const spotifyArtistRefSchema = z.object({
	external_urls: externalUrlsSchema.optional(),
	href: z.string().optional(),
	id: z.string(),
	name: z.string(),
	type: z.string().optional(),
	uri: z.string().optional()
});

export type SpotifyArtistRef = z.infer<typeof spotifyArtistRefSchema>;

export const spotifyAlbumSchema = z.object({
	album_type: z.string().optional(),
	artists: z.array(spotifyArtistRefSchema).optional(),
	external_urls: externalUrlsSchema.optional(),
	href: z.string().optional(),
	id: z.string(),
	images: z.array(spotifyImageSchema).default([]),
	name: z.string(),
	release_date: z.string().optional(),
	release_date_precision: z.string().optional(),
	total_tracks: z.number().optional(),
	type: z.string().optional(),
	uri: z.string().optional()
});

export type SpotifyAlbum = z.infer<typeof spotifyAlbumSchema>;

export const spotifyTrackSchema = z.object({
	album: spotifyAlbumSchema,
	artists: z.array(spotifyArtistRefSchema).default([]),
	available_markets: z.array(z.string()).optional(),
	disc_number: z.number().optional(),
	duration_ms: z.number(),
	explicit: z.boolean().optional(),
	external_ids: z
		.object({
			isrc: z.string().optional()
		})
		.catchall(z.string())
		.optional(),
	external_urls: externalUrlsSchema,
	href: z.string().optional(),
	id: z.string().nullable(),
	is_local: z.boolean().default(false),
	name: z.string(),
	popularity: z.number().optional(),
	preview_url: z.string().nullable().optional(),
	track_number: z.number().optional(),
	type: z.string().optional(),
	uri: z.string().optional()
});

export type SpotifyTrack = z.infer<typeof spotifyTrackSchema>;

export const spotifyArtistSchema = z.object({
	external_urls: externalUrlsSchema,
	followers: followersSchema,
	genres: z.array(z.string()).default([]),
	href: z.string().optional(),
	id: z.string(),
	images: z.array(spotifyImageSchema).default([]),
	name: z.string(),
	popularity: z.number().default(0),
	type: z.string().optional(),
	uri: z.string().optional()
});

export type SpotifyArtist = z.infer<typeof spotifyArtistSchema>;

export const spotifyProfileSchema = z.object({
	display_name: z.string().nullable(),
	email: z.string(),
	external_urls: externalUrlsSchema.optional(),
	followers: followersSchema,
	href: z.string().optional(),
	id: z.string(),
	images: z.array(spotifyImageSchema).default([]),
	type: z.string().optional(),
	uri: z.string().optional()
});

export type SpotifyProfile = z.infer<typeof spotifyProfileSchema>;

export const spotifyPlaylistOwnerSchema = z.object({
	display_name: z.string().nullable().optional(),
	external_urls: externalUrlsSchema.optional(),
	id: z.string()
});

export type SpotifyPlaylistOwner = z.infer<typeof spotifyPlaylistOwnerSchema>;

export const spotifyPlaylistSchema = z.object({
	collaborative: z.boolean().optional(),
	description: z.string().nullable(),
	external_urls: externalUrlsSchema,
	followers: followersSchema.nullable().optional(),
	href: z.string().optional(),
	id: z.string(),
	images: z.array(spotifyImageSchema).default([]),
	name: z.string(),
	owner: spotifyPlaylistOwnerSchema,
	public: z.boolean().nullable(),
	snapshot_id: z.string().optional(),
	tracks: z.object({
		href: z.string().optional(),
		total: z.number()
	}),
	type: z.string().optional(),
	uri: z.string().optional()
});

export type SpotifyPlaylist = z.infer<typeof spotifyPlaylistSchema>;

export const playlistTrackSchema = z.object({
	added_at: z.string().nullable().optional(),
	added_by: spotifyPlaylistOwnerSchema.nullable().optional(),
	is_local: z.boolean().default(false),
	track: spotifyTrackSchema.nullable()
});

export type PlaylistTrack = z.infer<typeof playlistTrackSchema>;

export const spotifyContextSchema = z.object({
	external_urls: externalUrlsSchema.optional(),
	href: z.string().optional(),
	type: z.string(),
	uri: z.string()
});

export type SpotifyContext = z.infer<typeof spotifyContextSchema>;

export const recentlyPlayedItemSchema = z.object({
	context: spotifyContextSchema.nullable().optional(),
	played_at: z.string(),
	track: spotifyTrackSchema.nullable()
});

export type SpotifyRecentlyPlayed = z.infer<typeof recentlyPlayedItemSchema>;

export const spotifyAudioFeaturesSchema = z
	.object({
		acousticness: z.number(),
		danceability: z.number(),
		duration_ms: z.number().optional(),
		energy: z.number(),
		id: z.string().optional(),
		instrumentalness: z.number(),
		key: z.number(),
		liveness: z.number(),
		loudness: z.number(),
		mode: z.number(),
		speechiness: z.number(),
		tempo: z.number(),
		time_signature: z.number(),
		type: z.string().optional(),
		uri: z.string().optional(),
		valence: z.number()
	})
	.catchall(z.union([z.string(), z.number(), z.boolean(), z.null()]));

export type SpotifyAudioFeatures = z.infer<typeof spotifyAudioFeaturesSchema>;

export const spotifyCurrentlyPlayingSchema = z.object({
	actions: z
		.object({
			disallows: z.record(z.string(), z.boolean()).optional()
		})
		.nullable()
		.optional(),
	context: spotifyContextSchema.nullable().optional(),
	currently_playing_type: z.string().optional(),
	is_playing: z.boolean(),
	item: spotifyTrackSchema.nullable(),
	progress_ms: z.number().nullable(),
	timestamp: z.number().optional()
});

export type SpotifyCurrentlyPlaying = z.infer<
	typeof spotifyCurrentlyPlayingSchema
>;

export function spotifyPaginatedSchema<T extends z.ZodType>(item: T) {
	return z.object({
		href: z.string().optional(),
		items: z.array(item),
		limit: z.number(),
		next: z.string().nullable().optional(),
		offset: z.number().default(0),
		previous: z.string().nullable().optional(),
		total: z.number()
	});
}

export type SpotifyPaginatedResponse<T> = {
	href?: string;
	items: T[];
	limit: number;
	next?: string | null;
	offset: number;
	previous?: string | null;
	total: number;
};

export const userPlaylistsPageSchema = spotifyPaginatedSchema(
	spotifyPlaylistSchema
);
export type UserPlaylistsPage = z.infer<typeof userPlaylistsPageSchema>;

export const topArtistsPageSchema = spotifyPaginatedSchema(spotifyArtistSchema);
export type TopArtistsPage = z.infer<typeof topArtistsPageSchema>;

export const topTracksPageSchema = spotifyPaginatedSchema(spotifyTrackSchema);
export type TopTracksPage = z.infer<typeof topTracksPageSchema>;

export const playlistTracksPageSchema = z.object({
	href: z.string().optional(),
	items: z.array(z.unknown()).transform((items) =>
		items.flatMap((item) => {
			const parsed = playlistTrackSchema.safeParse(item);
			return parsed.success ? [parsed.data] : [];
		})
	),
	limit: z.number(),
	next: z.string().nullable().optional(),
	offset: z.number().default(0),
	previous: z.string().nullable().optional(),
	total: z.number()
});
export type PlaylistTracksPage = z.infer<typeof playlistTracksPageSchema>;

export const recentlyPlayedPageSchema = z.object({
	cursors: z
		.object({
			after: z.string().optional(),
			before: z.string().optional()
		})
		.optional(),
	href: z.string().optional(),
	items: z.array(z.unknown()).transform((items) =>
		items.flatMap((item) => {
			const parsed = recentlyPlayedItemSchema.safeParse(item);
			return parsed.success ? [parsed.data] : [];
		})
	),
	limit: z.number().optional(),
	next: z.string().nullable().optional()
});
export type RecentlyPlayedPage = z.infer<typeof recentlyPlayedPageSchema>;

export const artistTopTracksSchema = z.object({
	tracks: z.array(spotifyTrackSchema)
});
export type ArtistTopTracks = z.infer<typeof artistTopTracksSchema>;

export const followedArtistsSchema = z.object({
	artists: spotifyPaginatedSchema(spotifyArtistSchema)
});
export type FollowedArtists = z.infer<typeof followedArtistsSchema>;

export const spotifyTokenResponseSchema = z.object({
	access_token: z.string(),
	expires_in: z.number(),
	refresh_token: z.string().optional(),
	scope: z.string().optional(),
	token_type: z.string()
});

export type SpotifyTokenResponse = z.infer<typeof spotifyTokenResponseSchema>;

export const spotifyKeyNames = [
	'C',
	'C♯',
	'D',
	'D♯',
	'E',
	'F',
	'F♯',
	'G',
	'G♯',
	'A',
	'A♯',
	'B'
] as const;

export function describeKey(
	key: number | null | undefined,
	mode: number | null | undefined
): string {
	if (typeof key !== 'number' || key < 0 || key > 11) {
		return 'Unknown';
	}

	const note = spotifyKeyNames[key] ?? 'Unknown';
	const quality = mode === 1 ? 'major' : mode === 0 ? 'minor' : '';

	return quality ? `${note} ${quality}` : note;
}
