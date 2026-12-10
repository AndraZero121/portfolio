import { createServerFn } from "@tanstack/react-start";

const STEAM_XML_URLS = [
	"https://steamcommunity.com/id/AndraZero121/?xml=1",
	"https://steamcommunity.com/profiles/76561199195403550/?xml=1",
] as const;
const STEAM_MINIPROFILE_URL =
	"https://steamcommunity.com/miniprofile/1235137822/json";
const STEAM_PROFILE_URL = "https://steamcommunity.com/id/AndraZero121/";
const DISCORD_GUILD_ID = "1243898758727467039";
const DISCORD_WIDGET_URL = `https://discord.com/api/guilds/${DISCORD_GUILD_ID}/widget.json`;
const DISCORD_INVITE_URL = "https://discord.gg/4JXkh8uJJD";

const BROWSER_UA =
	"Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36";

export interface SteamGame {
	name: string;
	url: string;
	iconUrl: string | null;
	hoursRecent: string | null;
	hoursTotal: string | null;
}

export interface SteamProfileData {
	personaName: string;
	profileUrl: string;
	avatarUrl: string | null;
	onlineState: "online" | "in-game" | "offline";
	stateMessage: string;
	memberSince: string | null;
	hoursPlayed2Wk: string | null;
	mostPlayedGames: SteamGame[];
}

export interface DiscordWidgetData {
	guildId: string;
	serverName: string;
	inviteUrl: string;
	presenceCount: number;
	user: {
		username: string;
		handle: string;
		status: string;
		avatarUrl: string | null;
		game: string | null;
	};
}

export interface AboutCommunityData {
	steam: SteamProfileData | null;
	discord: DiscordWidgetData | null;
}

const DEFAULT_STEAM_PROFILE: SteamProfileData = {
	personaName: "Manhattan Shiroko",
	profileUrl: STEAM_PROFILE_URL,
	avatarUrl:
		"https://avatars.fastly.steamstatic.com/d0651dcf44237e2c8f711c45e53dba1c95b4f441_full.jpg",
	onlineState: "offline",
	stateMessage: "AndraZero121",
	memberSince: "August 2, 2021",
	hoursPlayed2Wk: "12.8",
	mostPlayedGames: [
		{
			name: "Umamusume: Pretty Derby",
			url: "https://steamcommunity.com/app/3224770",
			iconUrl:
				"https://shared.fastly.steamstatic.com/community_assets/images/apps/3224770/e6ef0ead88a3ef46988b7aa75e83a8c97c5e48d1.jpg",
			hoursRecent: "8.0",
			hoursTotal: "202",
		},
		{
			name: "Blue Archive",
			url: "https://steamcommunity.com/app/3557620",
			iconUrl:
				"https://shared.fastly.steamstatic.com/community_assets/images/apps/3557620/60ec056fcf6bcd2f89f99cac6f28719a2e87ed6a.jpg",
			hoursRecent: "4.5",
			hoursTotal: "200",
		},
		{
			name: "TheoTown",
			url: "https://steamcommunity.com/app/1084020",
			iconUrl:
				"https://shared.fastly.steamstatic.com/community_assets/images/apps/1084020/d5702cf0402efb94240f69a505e7c6ee8abb3460.jpg",
			hoursRecent: "0.3",
			hoursTotal: "32",
		},
	],
};

const DEFAULT_DISCORD_WIDGET: DiscordWidgetData = {
	guildId: DISCORD_GUILD_ID,
	serverName: "Formanova",
	inviteUrl: DISCORD_INVITE_URL,
	presenceCount: 0,
	user: {
		username: "AndraZero121",
		handle: "@andrazero121",
		status: "offline",
		avatarUrl: null,
		game: null,
	},
};

function decodeXmlEntities(text: string): string {
	return text
		.replace(/&amp;/g, "&")
		.replace(/&lt;/g, "<")
		.replace(/&gt;/g, ">")
		.replace(/&quot;/g, '"')
		.replace(/&#39;/g, "'")
		.replace(/&apos;/g, "'");
}

function cleanXmlText(raw: string): string {
	const unwrapped = raw
		.replace(/^<!\[CDATA\[([\s\S]*)\]\]>$/i, "$1")
		.replace(/<br\s*\/?>/gi, " · ")
		.replace(/<[^>]+>/g, "");
	return decodeXmlEntities(unwrapped).replace(/\s+/g, " ").trim();
}

function extractXmlTag(xml: string, tag: string): string | null {
	const match = xml.match(new RegExp(`<${tag}>([\\s\\S]*?)</${tag}>`, "i"));
	if (!match?.[1]) return null;
	const value = cleanXmlText(match[1]);
	return value.length > 0 ? value : null;
}

function extractXmlBlocks(xml: string, tag: string): string[] {
	const regex = new RegExp(`<${tag}>([\\s\\S]*?)</${tag}>`, "gi");
	const blocks: string[] = [];
	for (const match of xml.matchAll(regex)) {
		if (match[1]) blocks.push(match[1]);
	}
	return blocks;
}

function safeHttpsUrl(raw: string | null | undefined): string | null {
	if (!raw) return null;
	try {
		const parsed = new URL(raw);
		return parsed.protocol === "https:" ? parsed.href : null;
	} catch {
		return null;
	}
}

function parseSteamXml(xml: string): SteamProfileData | null {
	const personaName = extractXmlTag(xml, "steamID");
	if (!personaName) return null;

	const rawOnline = (
		extractXmlTag(xml, "onlineState") ?? "offline"
	).toLowerCase();
	const onlineState: SteamProfileData["onlineState"] =
		rawOnline === "in-game"
			? "in-game"
			: rawOnline === "online"
				? "online"
				: "offline";

	const stateMessage = extractXmlTag(xml, "stateMessage") ?? onlineState;
	const avatarUrl =
		safeHttpsUrl(extractXmlTag(xml, "avatarFull")) ??
		safeHttpsUrl(extractXmlTag(xml, "avatarMedium"));
	const memberSince = extractXmlTag(xml, "memberSince");
	const hoursPlayed2Wk = extractXmlTag(xml, "hoursPlayed2Wk");

	const gameBlocks = extractXmlBlocks(xml, "mostPlayedGame").slice(0, 3);
	const mostPlayedGames: SteamGame[] = [];
	for (const block of gameBlocks) {
		const name = extractXmlTag(block, "gameName");
		if (!name) continue;
		const url =
			safeHttpsUrl(extractXmlTag(block, "gameLink")) ?? STEAM_PROFILE_URL;
		const iconUrl = safeHttpsUrl(extractXmlTag(block, "gameIcon"));
		const hoursRecent = extractXmlTag(block, "hoursPlayed");
		const hoursTotal = extractXmlTag(block, "hoursOnRecord");
		mostPlayedGames.push({
			name,
			url,
			iconUrl,
			hoursRecent,
			hoursTotal,
		});
	}

	return {
		personaName,
		profileUrl: STEAM_PROFILE_URL,
		avatarUrl,
		onlineState,
		stateMessage,
		memberSince,
		hoursPlayed2Wk,
		mostPlayedGames:
			mostPlayedGames.length > 0
				? mostPlayedGames
				: DEFAULT_STEAM_PROFILE.mostPlayedGames,
	};
}

interface SteamMiniProfile {
	persona_name?: string;
	avatar_url?: string;
}

async function fetchSteamMiniProfile(): Promise<SteamProfileData | null> {
	try {
		const res = await fetch(STEAM_MINIPROFILE_URL, {
			signal: AbortSignal.timeout(5000),
			headers: {
				"User-Agent": BROWSER_UA,
				Accept: "application/json",
				"Accept-Language": "en-US,en;q=0.9",
			},
		});
		if (!res.ok) return null;
		const data = (await res.json()) as SteamMiniProfile;
		if (!data?.persona_name) return null;
		return {
			...DEFAULT_STEAM_PROFILE,
			personaName: data.persona_name,
			avatarUrl:
				safeHttpsUrl(data.avatar_url) ?? DEFAULT_STEAM_PROFILE.avatarUrl,
		};
	} catch {
		return null;
	}
}

async function fetchSteamProfile(): Promise<SteamProfileData | null> {
	for (const url of STEAM_XML_URLS) {
		try {
			const res = await fetch(url, {
				signal: AbortSignal.timeout(6500),
				headers: {
					"User-Agent": BROWSER_UA,
					Accept: "application/xml,text/xml;q=0.9,*/*;q=0.8",
					"Accept-Language": "en-US,en;q=0.9",
				},
			});
			if (!res.ok) continue;
			const xml = await res.text();
			const parsed = parseSteamXml(xml);
			if (parsed) return parsed;
		} catch {}
	}

	return fetchSteamMiniProfile();
}

interface RawDiscordMember {
	username?: string;
	status?: string;
	avatar_url?: string;
	game?: { name?: string };
}

interface RawDiscordChannel {
	name?: string;
	position?: number;
}

interface RawDiscordWidget {
	name?: string;
	presence_count?: number;
	channels?: RawDiscordChannel[];
	members?: RawDiscordMember[];
}

async function fetchDiscordWidget(): Promise<DiscordWidgetData | null> {
	const res = await fetch(DISCORD_WIDGET_URL, {
		signal: AbortSignal.timeout(5000),
		headers: {
			"User-Agent": BROWSER_UA,
			Accept: "application/json",
		},
	});
	if (!res.ok) return null;
	const data = (await res.json()) as RawDiscordWidget;
	if (!data?.name) return null;

	const members = Array.isArray(data.members) ? data.members : [];
	const andraMember =
		members.find((m) =>
			typeof m.username === "string" ? /andra/i.test(m.username) : false,
		) ?? null;

	return {
		guildId: DISCORD_GUILD_ID,
		serverName: data.name,
		inviteUrl: DISCORD_INVITE_URL,
		presenceCount:
			typeof data.presence_count === "number" ? data.presence_count : 0,
		user: {
			username: "AndraZero121",
			handle: "@andrazero121",
			status: andraMember?.status ?? "offline",
			avatarUrl: safeHttpsUrl(andraMember?.avatar_url),
			game:
				typeof andraMember?.game?.name === "string"
					? andraMember.game.name
					: null,
		},
	};
}

let communityCache: { timestamp: number; data: AboutCommunityData } | null =
	null;
let lastLiveSteam: SteamProfileData | null = null;
let lastLiveDiscord: DiscordWidgetData | null = null;
const CACHE_TTL_MS = 2 * 60 * 1000;

export const getAboutCommunityFn = createServerFn({ method: "GET" }).handler(
	async (): Promise<AboutCommunityData> => {
		if (
			communityCache &&
			Date.now() - communityCache.timestamp < CACHE_TTL_MS
		) {
			return communityCache.data;
		}

		const [steamRes, discordRes] = await Promise.allSettled([
			fetchSteamProfile(),
			fetchDiscordWidget(),
		]);

		const liveSteam = steamRes.status === "fulfilled" ? steamRes.value : null;
		const liveDiscord =
			discordRes.status === "fulfilled" ? discordRes.value : null;

		if (liveSteam) lastLiveSteam = liveSteam;
		if (liveDiscord) lastLiveDiscord = liveDiscord;

		const data: AboutCommunityData = {
			steam: liveSteam ?? lastLiveSteam ?? DEFAULT_STEAM_PROFILE,
			discord: liveDiscord ?? lastLiveDiscord ?? DEFAULT_DISCORD_WIDGET,
		};

		if (liveSteam || liveDiscord) {
			communityCache = { timestamp: Date.now(), data };
		}
		return data;
	},
);
