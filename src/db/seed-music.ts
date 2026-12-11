import { config } from "dotenv";

config({ path: [".env.local", ".env"] });

import { drizzle } from "drizzle-orm/node-postgres";
import { PLAYLIST } from "../content/playlist";
import * as schema from "./schema";
import { musicTracks } from "./schema";

const SEED_TRACKS = PLAYLIST.map((track, idx) => ({
	youtubeId: track.id,
	title: track.title,
	artist: track.artist,
	jp: track.jp ?? null,
	order: idx + 1,
}));

async function seed() {
	const dbUrl = process.env.DATABASE_URL;
	if (!dbUrl) {
		console.error(
			"DATABASE_URL tidak ditemukan. Atur DATABASE_URL di .env atau .env.local terlebih dahulu.",
		);
		process.exit(1);
	}

	console.log("Menyambung ke database PostgreSQL / Supabase...");
	const db = drizzle(dbUrl, { schema });

	console.log(`Memasukkan ${SEED_TRACKS.length} lagu ke tabel music_tracks...`);
	for (const track of SEED_TRACKS) {
		await db
			.insert(musicTracks)
			.values({
				youtubeId: track.youtubeId,
				title: track.title,
				artist: track.artist,
				jp: track.jp,
				order: track.order,
				isActive: true,
			})
			.onConflictDoNothing();
	}

	console.log("✅ Berhasil memasukkan data lagu ke database!");
	process.exit(0);
}

seed().catch((e) => {
	console.error("❌ Gagal melakukan seed database:", e);
	process.exit(1);
});
