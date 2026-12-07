import { Link } from "@tanstack/react-router";
import type { Locale } from "#/content/copy.ts";
import { getLocale } from "#/paraglide/runtime";

const NOT_FOUND_COPY: Record<
	Locale,
	{
		code: string;
		title: string;
		description: string;
		action: string;
		actionJp: string;
	}
> = {
	id: {
		code: "404 · Tidak Ditemukan",
		title: "Halaman tidak tersedia.",
		description:
			"Alamat yang dibuka tidak memiliki rute aktif di portofolio ini.",
		action: "Kembali ke Beranda",
		actionJp: "/ ホームへ",
	},
	en: {
		code: "404 · Not Found",
		title: "Page not available.",
		description: "The requested path does not match an active route.",
		action: "Back to Home",
		actionJp: "/ ホームへ",
	},
	ja: {
		code: "404 · ページが見つかりません",
		title: "ページは存在しません。",
		description: "指定されたURLに対応するルートが見つかりませんでした。",
		action: "ホームへ戻る",
		actionJp: "/ Home",
	},
};

export default function NotFoundPage() {
	let locale: Locale = "id";
	try {
		const detected = getLocale() as Locale;
		if (detected in NOT_FOUND_COPY) locale = detected;
	} catch {}
	const copy = NOT_FOUND_COPY[locale];

	return (
		<section className="sec min-h-[75svh] flex items-center">
			<div className="wrap">
				<div className="ix">
					<i aria-hidden="true" />
					<span>{copy.code}</span>
				</div>
				<h1 className="mt-4 text-4xl sm:text-6xl font-extrabold tracking-tight text-ink">
					{copy.title}
				</h1>
				<p className="mt-4 max-w-md text-mute leading-relaxed">
					{copy.description}
				</p>
				<div className="mt-8">
					<Link to="/" className="btn p">
						<span>{copy.action}</span>
						<span className="jpl" lang="ja">
							{copy.actionJp}
						</span>
					</Link>
				</div>
			</div>
		</section>
	);
}
