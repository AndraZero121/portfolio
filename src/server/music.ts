import { createServerFn } from "@tanstack/react-start";
import { asc, eq } from "drizzle-orm";
import { PLAYLIST as DEFAULT_PLAYLIST, type Track } from "#/content/playlist";
import { getDb } from "#/db/index";
import { musicTracks } from "#/db/schema";

// Server function untuk mengambil daftar lagu dari PostgreSQL / Supabase melalui Drizzle
export const getMusicTracksFn = createServerFn({ method: "GET" }).handler(
	async (): Promise<Track[]> => {
		try {
			const db = getDb();
			if (!db) {
				return DEFAULT_PLAYLIST;
			}

			const rows = await db
				.select()
				.from(musicTracks)
				.where(eq(musicTracks.isActive, true))
				.orderBy(asc(musicTracks.order));

			if (!rows || rows.length === 0) {
				return DEFAULT_PLAYLIST;
			}

			const dbById = new Map<string, Track>();
			for (const row of rows) {
				dbById.set(row.youtubeId, {
					id: row.youtubeId,
					title: row.title,
					artist: row.artist,
					jp: row.jp || undefined,
				});
			}

			const defaultIds = new Set(DEFAULT_PLAYLIST.map((t) => t.id));
			const merged = DEFAULT_PLAYLIST.map(
				(track) => dbById.get(track.id) ?? track,
			);
			for (const row of rows) {
				if (!defaultIds.has(row.youtubeId)) {
					const extra = dbById.get(row.youtubeId);
					if (extra) merged.push(extra);
				}
			}

			return merged;
		} catch (err) {
			// Fallback graceful jika database belum dikonfigurasi atau offline
			console.warn("Database music tracks fallback to local playlist:", err);
			return DEFAULT_PLAYLIST;
		}
	},
);
