import handler from "@tanstack/react-start/server-entry";
import { paraglideMiddleware } from "#/paraglide/server.js";

const COUNTRY_HEADERS = [
	"x-vercel-ip-country",
	"cf-ipcountry",
	"cloudfront-viewer-country",
	"x-country-code",
	"x-geo-country",
] as const;

const IP_HEADERS = [
	"cf-connecting-ip",
	"x-vercel-forwarded-for",
	"x-forwarded-for",
	"x-real-ip",
] as const;

const VARY_HEADERS = [
	"x-vercel-ip-country",
	"cf-ipcountry",
	"cloudfront-viewer-country",
	"x-country-code",
	"x-geo-country",
	"x-forwarded-for",
	"Cookie",
];

const IP_CACHE_TTL_MS = 60 * 60 * 1000;
const IP_CACHE_MAX = 2000;
const ipCountryCache = new Map<
	string,
	{ country: string | null; expiresAt: number }
>();

function readCookieValue(
	cookieHeader: string | null,
	name: string,
): string | null {
	if (!cookieHeader) return null;
	for (const part of cookieHeader.split(";")) {
		const eqIdx = part.indexOf("=");
		if (eqIdx === -1) continue;
		const key = part.slice(0, eqIdx).trim();
		if (key === name) {
			return decodeURIComponent(part.slice(eqIdx + 1).trim());
		}
	}
	return null;
}

function isDocumentNavigation(request: Request): boolean {
	if (request.method !== "GET" && request.method !== "HEAD") return false;
	const dest = request.headers.get("sec-fetch-dest");
	if (dest !== null) return dest === "document";
	const accept = request.headers.get("accept") ?? "";
	return accept.includes("text/html");
}

function normalizeCountryCode(raw: string | null): string | null {
	if (!raw) return null;
	const code = raw.trim().toUpperCase();
	if (!/^[A-Z]{2}$/.test(code)) return null;
	if (code === "XX" || code === "T1") return null;
	return code;
}

function isPrivateOrLoopbackIp(ip: string): boolean {
	const cleaned = ip
		.trim()
		.replace(/^\[|\]$/g, "")
		.toLowerCase();
	if (!cleaned) return true;
	const ipv4 = cleaned.startsWith("::ffff:") ? cleaned.slice(7) : cleaned;

	if (ipv4 === "127.0.0.1" || ipv4.startsWith("127.")) return true;
	if (ipv4.startsWith("10.") || ipv4.startsWith("192.168.")) return true;
	if (ipv4.startsWith("169.254.") || ipv4 === "0.0.0.0") return true;
	if (ipv4.startsWith("172.")) {
		const second = Number.parseInt(ipv4.split(".")[1] ?? "", 10);
		if (second >= 16 && second <= 31) return true;
	}
	if (
		cleaned === "::1" ||
		cleaned === "::" ||
		cleaned.startsWith("fc") ||
		cleaned.startsWith("fd") ||
		cleaned.startsWith("fe80:")
	) {
		return true;
	}
	return false;
}

function extractClientIp(request: Request): string | null {
	for (const header of IP_HEADERS) {
		const raw = request.headers.get(header);
		if (!raw) continue;
		const first = raw.split(",")[0]?.trim();
		if (first && !isPrivateOrLoopbackIp(first)) {
			return first.replace(/^\[|\]$/g, "");
		}
	}
	return null;
}

async function resolveCountryByIp(request: Request): Promise<string | null> {
	for (const header of COUNTRY_HEADERS) {
		const country = normalizeCountryCode(request.headers.get(header));
		if (country) return country;
	}

	const ip = extractClientIp(request);
	if (!ip) return null;

	const now = Date.now();
	const cached = ipCountryCache.get(ip);
	if (cached && cached.expiresAt > now) {
		return cached.country;
	}

	try {
		const res = await fetch(
			`https://api.country.is/${encodeURIComponent(ip)}`,
			{
				signal: AbortSignal.timeout(800),
				headers: { accept: "application/json" },
			},
		);
		if (!res.ok) return null;
		const data = (await res.json()) as { country?: unknown };
		const country =
			typeof data.country === "string"
				? normalizeCountryCode(data.country)
				: null;

		if (ipCountryCache.size >= IP_CACHE_MAX) {
			const oldestKey = ipCountryCache.keys().next().value;
			if (oldestKey) ipCountryCache.delete(oldestKey);
		}
		ipCountryCache.set(ip, {
			country,
			expiresAt: now + (country ? IP_CACHE_TTL_MS : 5 * 60 * 1000),
		});
		return country;
	} catch {
		return null;
	}
}

function targetPathForLocale(locale: string | null): string | null {
	if (locale === "id") return "/id";
	if (locale === "ja") return "/ja";
	return null;
}

function targetPathForCountry(country: string | null): string | null {
	if (country === "ID") return "/id";
	if (country === "JP") return "/ja";
	return null;
}

function appendVaryHeaders(response: Response): Response {
	const existing = response.headers.get("Vary");
	const present = new Set(
		existing?.split(",").map((v) => v.trim().toLowerCase()) ?? [],
	);
	if (present.has("*")) return response;
	const additions = VARY_HEADERS.filter((h) => !present.has(h.toLowerCase()));
	if (additions.length === 0) return response;

	const merged = [existing, ...additions].filter(Boolean).join(", ");
	const headers = new Headers(response.headers);
	headers.set("Vary", merged);
	return new Response(response.body, {
		status: response.status,
		statusText: response.statusText,
		headers,
	});
}

async function resolveRootRedirect(request: Request): Promise<Response | null> {
	const url = new URL(request.url);
	if (url.pathname !== "/" || !isDocumentNavigation(request)) {
		return null;
	}

	const cookieLocale = readCookieValue(
		request.headers.get("cookie"),
		"PARAGLIDE_LOCALE",
	);
	if (cookieLocale === "en" || cookieLocale === "id" || cookieLocale === "ja") {
		const target = targetPathForLocale(cookieLocale);
		if (!target) return null;
		return new Response(null, {
			status: 307,
			headers: {
				Location: `${target}${url.search}`,
				"Cache-Control": "private, no-store",
				Vary: VARY_HEADERS.join(", "),
			},
		});
	}

	const country = await resolveCountryByIp(request);
	const target = targetPathForCountry(country);
	if (!target) return null;

	return new Response(null, {
		status: 307,
		headers: {
			Location: `${target}${url.search}`,
			"Cache-Control": "private, no-store",
			Vary: VARY_HEADERS.join(", "),
		},
	});
}

export default {
	async fetch(request: Request) {
		const redirectResponse = await resolveRootRedirect(request);
		if (redirectResponse) return redirectResponse;

		const response = await paraglideMiddleware(request, () =>
			handler.fetch(request),
		);
		const url = new URL(request.url);
		if (url.pathname === "/" && response instanceof Response) {
			return appendVaryHeaders(response);
		}
		return response;
	},
};
