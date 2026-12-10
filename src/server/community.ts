import { createServerFn } from "@tanstack/react-start";

const STEAM_XML_URL = "https://steamcommunity.com/id/AndraZero121/?xml=1";
const STEAM_PROFILE_URL = "https://steamcommunity.com/id/AndraZero121/";
const DISCORD_GUILD_ID = "1243898758727467039";
const DISCORD_WIDGET_URL = `https://discord.com/api/guilds/${DISCORD_GUILD_ID}/widget.json`;
const DISCORD_INVITE_URL = "https://discord.gg/4JXkh8uJJD";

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

async function fetchSteamProfile(): Promise<SteamProfileData | null> {
	const res = await fetch(STEAM_XML_URL, {
		signal: AbortSignal.timeout(4000),
		headers: { "User-Agent": "andra-portfolio-app" },
	});
	if (!res.ok) return null;
	const xml = await res.text();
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
		mostPlayedGames,
	};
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
		signal: AbortSignal.timeout(4000),
		headers: { Accept: "application/json" },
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

		const data: AboutCommunityData = {
			steam: steamRes.status === "fulfilled" ? steamRes.value : null,
			discord: discordRes.status === "fulfilled" ? discordRes.value : null,
		};

		if (data.steam || data.discord) {
			communityCache = { timestamp: Date.now(), data };
		}
		return data;
	},
);
