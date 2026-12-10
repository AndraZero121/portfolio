import { setLocale } from "#/paraglide/runtime";

type SupportedLocale = "en" | "id" | "ja";

/**
 * Persist explicit locale choice in PARAGLIDE_LOCALE cookie before navigating
 * so server IP geo-redirect respects the user's manual selection.
 */
export async function switchAppLocale(locale: SupportedLocale): Promise<void> {
	if (typeof window !== "undefined") {
		const isSecure = window.location.protocol === "https:";
		try {
			const cookieStore = (
				window as Window & {
					cookieStore?: {
						set: (options: {
							name: string;
							value: string;
							path?: string;
							expires?: number;
							sameSite?: "lax" | "strict" | "none";
							secure?: boolean;
						}) => Promise<void>;
					};
				}
			).cookieStore;
			if (cookieStore?.set) {
				await cookieStore.set({
					name: "PARAGLIDE_LOCALE",
					value: locale,
					path: "/",
					expires: Date.now() + 31536000 * 1000,
					sameSite: "lax",
					...(isSecure ? { secure: true } : {}),
				});
			} else if (typeof document !== "undefined") {
				const secureFlag = isSecure ? "; secure" : "";
				// biome-ignore lint/suspicious/noDocumentCookie: fallback when Cookie Store API is unavailable
				document.cookie = `PARAGLIDE_LOCALE=${locale}; path=/; max-age=31536000; samesite=lax${secureFlag}`;
			}
		} catch {}
	}
	try {
		await setLocale(locale);
	} catch {}
}
