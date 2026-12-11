import {
	ArrowDown,
	ArrowUpRight,
	BookOpen,
	ChevronLeft,
	ChevronRight,
	Gamepad2,
	Maximize2,
	Mic2,
	Music,
	RotateCw,
	Tv,
	X,
} from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useCallback, useEffect, useState } from "react";
import { siDiscord, siSteam } from "simple-icons";
import Reveal from "#/components/motion/Reveal";
import RichText from "#/components/RichText";
import SectionHeader from "#/components/sections/SectionHeader";
import {
	MorphingDialog,
	MorphingDialogClose,
	MorphingDialogContainer,
	MorphingDialogContent,
	MorphingDialogDescription,
	MorphingDialogSubtitle,
	MorphingDialogTitle,
	MorphingDialogTrigger,
} from "#/components/ui/morphing-dialog";
import { copyFor, type Locale, type Localized } from "#/content/copy.ts";
import { EASE } from "#/lib/motion";
import { getLocale } from "#/paraglide/runtime";
import {
	type DiscordWidgetData,
	getAboutCommunityFn,
	type SteamProfileData,
} from "#/server/community";

interface ShelfItem {
	id: string;
	kind: "Anime" | "Manga";
	title: Localized;
	description: Localized;
	image?: string | null;
}

const ANIME_MANGA_SHELF: ReadonlyArray<ShelfItem> = [
	{
		id: "blue-archive",
		kind: "Anime",
		title: {
			id: "Blue Archive The Animation",
			en: "Blue Archive The Animation",
			ja: "ブルーアーカイブ The Animation",
		},
		description: {
			id: "Adaptasi anime dari kisah Abydos Foreclosure Task Force di Kivotos, mengikuti Shiroko dan kawan-kawan bersama Sensei menyelamatkan akademi mereka dari ancaman pembubaran dan utang.",
			en: "Anime adaptation of the Abydos Foreclosure Task Force arc in Kivotos, following Shiroko and her teammates alongside Sensei as they work to save their academy from debt and closure.",
			ja: "キヴォトスのアビドス高等学校・対策委員会編を描いたアニメ。シロコたちが先生とともに、廃校の危機と巨額の借金から学園を守るため奮闘します。",
		},
		image: "/bluearchive.jpg",
	},
	{
		id: "arknights",
		kind: "Anime",
		title: {
			id: "Arknights: Rise from Ember",
			en: "Arknights: Rise from Ember",
			ja: "アークナイツ【焔燼曙明 / RISE FROM EMBER】",
		},
		description: {
			id: "Kelanjutan adaptasi anime Arknights yang menyoroti konflik memuncak antara Rhodes Island dan Reunion di Terra, memadukan aksi taktis, drama faksi, serta perjuangan Amiya dan Doctor.",
			en: "Continuation of the Arknights anime following the escalating clash between Rhodes Island and Reunion across Terra, blending tactical conflict, faction drama, and the resolve of Amiya and the Doctor.",
			ja: "ロドス・アイランドとレユニオン・ムーブメントの激突が頂点へと向かうアニメ続編。アーミヤとドクターの決断を、重厚な世界観と戦術描写で描きます。",
		},
		image: "/arknights.jpg",
	},
	{
		id: "fate-ubw",
		kind: "Anime",
		title: {
			id: "Fate/stay night [Unlimited Blade Works]",
			en: "Fate/stay night [Unlimited Blade Works]",
			ja: "Fate/stay night [Unlimited Blade Works]",
		},
		description: {
			id: "Rute Unlimited Blade Works garapan ufotable yang mengisahkan Shirou Emiya, Saber, Rin Tohsaka, dan Archer dalam Perang Cawan Suci Kelima di Fuyuki, penuh pertarungan memukau dan benturan idealisme.",
			en: "ufotable's adaptation of the Unlimited Blade Works route following Shirou Emiya, Saber, Rin Tohsaka, and Archer in Fuyuki's Fifth Holy Grail War, famed for its intense battles and clash of ideals.",
			ja: "ufotable制作による『Unlimited Blade Works』ルート。冬木市の第五次聖杯戦争を舞台に、衛宮士郎・セイバー・遠坂凛・アーチャーらの信念の衝突を描きます。",
		},
		image: "/fatestaynightubw.jpg",
	},
	{
		id: "uma-musume",
		kind: "Anime",
		title: {
			id: "Uma Musume: Pretty Derby",
			en: "Uma Musume: Pretty Derby",
			ja: "ウマ娘 プリティーダービー",
		},
		description: {
			id: "Kisah penuh semangat tentang para gadis pacu yang mewarisi nama dan jiwa kuda balap legendaris, mengikuti Special Week serta Team Spica mengejar mimpi di lintasan Twinkle Series.",
			en: "An energetic sports drama about horse girls carrying the names and spirits of legendary racehorses, following Special Week and Team Spica chasing victory in the Twinkle Series.",
			ja: "実在の名馬の魂を受け継ぐウマ娘たちが、トゥインクル・シリーズでの頂点を目指して駆け抜ける青春スポーツ作品。スペシャルウィークとチーム<スピカ>の挑戦を描きます。",
		},
		image: "/umamusume.jpg",
	},
	{
		id: "takou-no-koorihime",
		kind: "Manga",
		title: {
			id: "Takou no Koorihime wo Tasuketara, Otomodachi kara Hajimeru Koto ni Narimashita",
			en: 'After Helping the "Ice Princess" from Another School, I Decided to Start as a Friend',
			ja: "他校の氷姫を助けたら、お友達から始める事になりました",
		},
		description: {
			id: "Romansa komedi kehidupan sekolah tentang Souta Minoru yang menolong Nagi Shinonome, gadis berjuluk Putri Es dari sekolah lain, hingga keduanya mulai dekat sebagai teman.",
			en: "A wholesome school romance comedy about Souta Minoru helping Nagi Shinonome, the famous 'Ice Princess' from another school, leading the two to start growing close as friends.",
			ja: "他校で「氷姫」と呼ばれる東雲凪を助けたことから、普通の高校生・実ノ里颯太と彼女が友達として距離を縮めていく甘酸っぱい学園ラブコメ作品です。",
		},
		image: "/takounokoorihime.jpeg",
	},
	{
		id: "maigo-ni-natta",
		kind: "Manga",
		title: {
			id: "Maigo ni Natteita Youjo wo Tasuketara (Otonari Asobi)",
			en: "Otonari Asobi: After Helping a Lost Little Girl",
			ja: "迷子になっていた幼女を助けたら、お隣に住む美少女留学生が家に遊びに来るようになった件について",
		},
		description: {
			id: "Cerita hangat slice-of-life saat Akihito Aoyagi menolong gadis kecil tersesat bernama Emma, yang ternyata adik dari tetangga sekaligus siswi pindahan populer Charlotte Bennett.",
			en: "A heartwarming slice-of-life story triggered when Akihito Aoyagi helps a lost little girl named Emma, who turns out to be the younger sister of his popular transfer-student neighbor Charlotte Bennett.",
			ja: "迷子のエマを助けた主人公・青柳明人が、実はお隣に暮らす美少女留学生シャーロットと姉妹だったことをきっかけに始まる、温かな日常系ラブコメです。",
		},
		image: "/maigoninatta.jpg",
	},
	{
		id: "mijuku-na-futari",
		kind: "Manga",
		title: {
			id: "Mijuku na Futari de Gozaimasu ga",
			en: "We May Be an Inexperienced Couple, but...",
			ja: "未熟なふたりでございますが",
		},
		description: {
			id: "Komedi romansa hangat karya Ren Kawahara tentang Ikuma dan Sumika, sahabat masa kecil yang baru menikah namun masih sama-sama canggung menjalani kehidupan rumah tangga.",
			en: "A warm romantic comedy by Ren Kawahara following childhood friends Ikuma and Sumika as clumsy newlyweds learning to bridge the gap from best friends to husband and wife.",
			ja: "幼なじみ同士で結婚したイクマとスミカが、純粋で初々しい距離感のまま新婚生活に向き合っていくカワハラ恋によるハートフル・ラブコメ作品です。",
		},
		image: "/mijukunafutari.jpg",
	},
	{
		id: "umayome",
		kind: "Manga",
		title: {
			id: "Umayome (Uma × Tore Kekkon Seikatsu Goudou)",
			en: "UmaYome: Horse & Trainer Wedded Life Anthology",
			ja: "ウマ嫁 ウマ×トレ結婚生活合同",
		},
		description: {
			id: "Antologi manga doujin bertema slice-of-life pascamenikah antara para karakter Umamusume dan Trainer, menghadirkan cerita keseharian rumah tangga yang hangat dan ringan.",
			en: "A collaborative Umamusume fan anthology spotlighting warm, lighthearted slice-of-life married scenarios between Trainers and their Umamusume partners.",
			ja: "『ウマ娘 プリティーダービー』のウマ娘とトレーナーの結婚生活をテーマに、多彩な作家陣が描く日常・ほのぼのアンソロジー作品です。",
		},
		image: "/umayome.jpg",
	},
];

interface AboutExtraCopy {
	interestsTitle: string;
	interestsKanji: string;
	interestsLead: string;
	interests: ReadonlyArray<{
		key: "music" | "singing" | "anime" | "manga" | "games";
		label: string;
	}>;
	shelfTitle: string;
	shelfKanji: string;
	shelfPrev: string;
	shelfNext: string;
	shelfSlideLabel: (index: number) => string;
	lastEventLabel: string;
	rigTitle: string;
	rigKanji: string;
	rigPrinciple: string;
	rigItems: ReadonlyArray<{ label: string; value: string }>;
	liveTitle: string;
	liveKanji: string;
	steamTitle: string;
	steamLoading: string;
	steamError: string;
	steamRetry: string;
	steamButton: string;
	steamMemberSince: (since: string) => string;
	steamTopGames: string;
	steamHours: (hours: string) => string;
	discordTitle: string;
	discordLoading: string;
	discordError: string;
	discordRetry: string;
	discordPlaying: (game: string) => string;
	discordBioLabel: string;
	discordBioText: string;
	discordInviteNote: string;
	discordButton: string;
	statusLabels: {
		online: string;
		"in-game": string;
		dnd: string;
		idle: string;
		offline: string;
	};
}

const ABOUT_EXTRA: Record<Locale, AboutExtraCopy> = {
	id: {
		interestsTitle: "Di Luar Coding",
		interestsKanji: "趣味",
		interestsLead:
			"Saat tidak berkutat dengan server dan terminal, aku menyukai musik, menyanyi, menonton anime, membaca manga, serta bermain game.",
		interests: [
			{ key: "music", label: "Musik" },
			{ key: "singing", label: "Menyanyi" },
			{ key: "anime", label: "Anime" },
			{ key: "manga", label: "Manga" },
			{ key: "games", label: "Game" },
		],
		shelfTitle: "Anime Dan Manga Yang Kusukai",
		shelfKanji: "鑑賞記録",
		shelfPrev: "Cover sebelumnya",
		shelfNext: "Cover berikutnya",
		shelfSlideLabel: (index) => `Pilih slot cover ${index}`,
		lastEventLabel: "Last Event",
		rigTitle: "Setup & Prinsip Kerja",
		rigKanji: "環境と方針",
		rigPrinciple:
			"Prinsip kerja: arsitektur bersih, kontrak API yang konsisten, serta automasi CLI dan container yang terukur.",
		rigItems: [
			{
				label: "Sistem Harian",
				value: "Arch Linux · Hyprland (Caelestia Shell)",
			},
			{
				label: "Perangkat",
				value: "ThinkPad X270 (i5-7300U) & PC (i3-8100 / RX 550)",
			},
			{
				label: "Fokus Utama",
				value: "Backend APIs (Go, TS, Rust, Laravel) & Docker",
			},
		],
		liveTitle: "Aktivitas Steam & Discord",
		liveKanji: "外部連携",
		steamTitle: "Steam",
		steamLoading: "Memuat data Steam...",
		steamError: "Data profil Steam tidak tersedia saat ini.",
		steamRetry: "Muat ulang",
		steamButton: "Profil Steam",
		steamMemberSince: (since) => `Bergabung ${since}`,
		steamTopGames: "Paling sering dimainkan",
		steamHours: (hours) => `${hours} jam`,
		discordTitle: "Discord",
		discordLoading: "Memuat data Discord...",
		discordError: "Data Discord tidak tersedia saat ini.",
		discordRetry: "Muat ulang",
		discordPlaying: (game) => `Bermain ${game}`,
		discordBioLabel: "Bio Profil",
		discordBioText:
			'Backend Developer & DevOps di Novarsity Digital Indonesia. Menikmati musik, menyanyi, anime, manga, dan game. "I hope that I will become a better person next time :3"',
		discordInviteNote: "Gabung ke Discord saya lewat tombol di bawah!",
		discordButton: "Gabung Discord",
		statusLabels: {
			online: "Online",
			"in-game": "In-Game",
			dnd: "Jangan Ganggu",
			idle: "Idle",
			offline: "Offline",
		},
	},
	en: {
		interestsTitle: "Off the Clock",
		interestsKanji: "趣味",
		interestsLead:
			"Outside of backend work and terminals, I enjoy music, singing, watching anime, reading manga, and playing games.",
		interests: [
			{ key: "music", label: "Music" },
			{ key: "singing", label: "Singing" },
			{ key: "anime", label: "Anime" },
			{ key: "manga", label: "Manga" },
			{ key: "games", label: "Games" },
		],
		shelfTitle: "Anime & Manga I Enjoy",
		shelfKanji: "鑑賞記録",
		shelfPrev: "Previous cover",
		shelfNext: "Next cover",
		shelfSlideLabel: (index) => `Select cover slot ${index}`,
		lastEventLabel: "Last Event",
		rigTitle: "Daily Rig & Craft",
		rigKanji: "環境と方針",
		rigPrinciple:
			"Engineering principle: clean architecture, predictable API contracts, and measurable CLI and container automation.",
		rigItems: [
			{
				label: "Daily OS",
				value: "Arch Linux · Hyprland (Caelestia Shell)",
			},
			{
				label: "Hardware",
				value: "ThinkPad X270 (i5-7300U) & PC (i3-8100 / RX 550)",
			},
			{
				label: "Core Craft",
				value: "Backend APIs (Go, TS, Rust, Laravel) & Docker",
			},
		],
		liveTitle: "Steam & Discord Activity",
		liveKanji: "外部連携",
		steamTitle: "Steam",
		steamLoading: "Loading Steam profile...",
		steamError: "Steam profile data is currently unavailable.",
		steamRetry: "Retry",
		steamButton: "Steam Profile",
		steamMemberSince: (since) => `Member since ${since}`,
		steamTopGames: "Most played",
		steamHours: (hours) => `${hours}h`,
		discordTitle: "Discord",
		discordLoading: "Loading Discord data...",
		discordError: "Discord data is currently unavailable.",
		discordRetry: "Retry",
		discordPlaying: (game) => `Playing ${game}`,
		discordBioLabel: "Profile Bio",
		discordBioText:
			'Backend Developer & DevOps at Novarsity Digital Indonesia. Into music, singing, anime, manga, and games. "I hope that I will become a better person next time :3"',
		discordInviteNote: "Join my discord using that button!",
		discordButton: "Join Discord",
		statusLabels: {
			online: "Online",
			"in-game": "In-Game",
			dnd: "Do Not Disturb",
			idle: "Idle",
			offline: "Offline",
		},
	},
	ja: {
		interestsTitle: "趣味・関心",
		interestsKanji: "趣味",
		interestsLead:
			"開発やサーバー作業の合間には、音楽や歌うこと、アニメ鑑賞、マンガ、ゲームを楽しんでいます。",
		interests: [
			{ key: "music", label: "音楽" },
			{ key: "singing", label: "歌うこと" },
			{ key: "anime", label: "アニメ" },
			{ key: "manga", label: "マンガ" },
			{ key: "games", label: "ゲーム" },
		],
		shelfTitle: "好きなアニメとマンガ",
		shelfKanji: "鑑賞記録",
		shelfPrev: "前のカバー",
		shelfNext: "次のカバー",
		shelfSlideLabel: (index) => `カバー枠 ${index} を選択`,
		lastEventLabel: "Last Event",
		rigTitle: "作業環境と設計方針",
		rigKanji: "環境と方針",
		rigPrinciple:
			"制作方針：簡潔なシステム構造、明快なAPI契約、再現性の高いCLI・コンテナ自動化を重視しています。",
		rigItems: [
			{
				label: "メインOS",
				value: "Arch Linux · Hyprland (Caelestia Shell)",
			},
			{
				label: "使用機材",
				value: "ThinkPad X270 (i5-7300U) & PC (i3-8100 / RX 550)",
			},
			{
				label: "専門領域",
				value: "Backend API (Go・TS・Rust・Laravel) & Docker",
			},
		],
		liveTitle: "Steam・Discord ステータス",
		liveKanji: "外部連携",
		steamTitle: "Steam",
		steamLoading: "Steamデータを読み込み中...",
		steamError: "Steamプロフィールを取得できませんでした。",
		steamRetry: "再読み込み",
		steamButton: "Steamプロフィール",
		steamMemberSince: (since) => `登録日 ${since}`,
		steamTopGames: "よく遊ぶゲーム",
		steamHours: (hours) => `${hours}時間`,
		discordTitle: "Discord",
		discordLoading: "Discordデータを読み込み中...",
		discordError: "Discordデータを取得できませんでした。",
		discordRetry: "再読み込み",
		discordPlaying: (game) => `${game} をプレイ中`,
		discordBioLabel: "プロフィール紹介",
		discordBioText:
			'Novarsity Digital Indonesiaのバックエンド開発者・DevOpsエンジニア。音楽・歌・アニメ・マンガ・ゲームが好きです。"I hope that I will become a better person next time :3"',
		discordInviteNote: "下のボタンからDiscordに参加してください！",
		discordButton: "Discordに参加",
		statusLabels: {
			online: "オンライン",
			"in-game": "ゲーム中",
			dnd: "取り込み中",
			idle: "退席中",
			offline: "オフライン",
		},
	},
};

const pad = (value: number) => String(value).padStart(2, "0");

function BrandIcon({ path, className }: { path: string; className?: string }) {
	return (
		<svg viewBox="0 0 24 24" className={className} aria-hidden="true">
			<path d={path} fill="currentColor" />
		</svg>
	);
}

function InterestIcon({
	kind,
}: {
	kind: "music" | "singing" | "anime" | "manga" | "games";
}) {
	switch (kind) {
		case "music":
			return <Music size={14} aria-hidden="true" />;
		case "singing":
			return <Mic2 size={14} aria-hidden="true" />;
		case "anime":
			return <Tv size={14} aria-hidden="true" />;
		case "manga":
			return <BookOpen size={14} aria-hidden="true" />;
		case "games":
			return <Gamepad2 size={14} aria-hidden="true" />;
	}
}

function CoverPlaceholder() {
	return (
		<div className="ab-cover-placeholder">
			<svg
				viewBox="0 0 240 320"
				preserveAspectRatio="xMidYMid slice"
				aria-hidden="true"
			>
				<rect
					x="16"
					y="16"
					width="208"
					height="288"
					fill="var(--paper)"
					fillOpacity="0.86"
					stroke="currentColor"
					strokeOpacity="0.34"
				/>
				<path
					d="M16 16l208 288M224 16L16 304"
					fill="none"
					stroke="currentColor"
					strokeOpacity="0.09"
				/>
				<rect
					x="34"
					y="38"
					width="68"
					height="18"
					fill="none"
					stroke="currentColor"
					strokeOpacity="0.36"
				/>
				<rect
					x="34"
					y="208"
					width="140"
					height="14"
					fill="currentColor"
					fillOpacity="0.6"
				/>
				<rect
					x="34"
					y="232"
					width="104"
					height="8"
					fill="currentColor"
					fillOpacity="0.2"
				/>
				<circle cx="192" cy="48" r="10" fill="var(--hanko)" />
			</svg>
		</div>
	);
}

export default function About() {
	const locale = getLocale() as Locale;
	const copy = copyFor(locale);
	const extra = ABOUT_EXTRA[locale] ?? ABOUT_EXTRA.en;
	const reduce = useReducedMotion();

	const [steam, setSteam] = useState<SteamProfileData | null>(null);
	const [discord, setDiscord] = useState<DiscordWidgetData | null>(null);
	const [loading, setLoading] = useState(true);
	const [fetchFailed, setFetchFailed] = useState(false);
	const [attempt, setAttempt] = useState(0);
	const [shelfIndex, setShelfIndex] = useState(0);

	const loadCommunity = useCallback(() => {
		setAttempt((n) => n + 1);
	}, []);

	useEffect(() => {
		void attempt;
		let active = true;
		setLoading(true);
		setFetchFailed(false);

		getAboutCommunityFn()
			.then((res) => {
				if (!active) return;
				setSteam(res.steam);
				setDiscord(res.discord);
				setLoading(false);
			})
			.catch(() => {
				if (!active) return;
				setFetchFailed(true);
				setLoading(false);
			});

		return () => {
			active = false;
		};
	}, [attempt]);

	const facts: ReadonlyArray<{
		label: string;
		value: string;
		href?: string;
	}> = [
		{ label: copy.f1, value: "Diandra Anursa Syabandira" },
		{ label: copy.f2, value: "AndraZero121" },
		{ label: copy.f3, value: "Backend Developer · Infra & DevOps" },
		{ label: copy.f4, value: "SMK Palapa Semarang, RPL (2024-2026)" },
		{ label: copy.f5, value: "Novarsity Digital Indonesia" },
		{
			label: extra.lastEventLabel,
			value: "Hackathon 303 IMPHNEN",
			href: "https://imphnen.dev/hackathon-anti-judol",
		},
	];

	const steamStatusLabel = steam
		? extra.statusLabels[steam.onlineState]
		: extra.statusLabels.offline;

	const discordStatusKey = (discord?.user?.status ??
		"offline") as keyof AboutExtraCopy["statusLabels"];
	const discordStatusLabel =
		extra.statusLabels[discordStatusKey] ?? extra.statusLabels.offline;
	const isDiscordOnline =
		discord?.user?.status === "online" ||
		discord?.user?.status === "dnd" ||
		discord?.user?.status === "idle";

	const currentShelfItem = ANIME_MANGA_SHELF[shelfIndex];

	const dialogTransition = reduce
		? { duration: 0 }
		: ({
				type: "spring",
				bounce: 0.08,
				duration: 0.42,
			} as const);

	const stepShelf = (delta: number) => {
		setShelfIndex(
			(prev) =>
				(prev + delta + ANIME_MANGA_SHELF.length) % ANIME_MANGA_SHELF.length,
		);
	};

	return (
		<section className="sec sec-ab" id="about">
			<div className="wrap">
				<SectionHeader index={copy.ab_ix} title={copy.ab_h} kanji="概要" />

				<div className="ab">
					<Reveal className="ab-aside">
						<figure className="ph">
							<img
								src="/aznew.jpg"
								alt="Diandra Anursa Syabandira"
								width={330}
								height={412}
							/>
							<figcaption>
								<span>AndraZero121</span>
								<span lang="ja">裏方</span>
							</figcaption>
						</figure>

						<div className="ab-interests">
							<div className="ab-box-head mono">
								<span>{extra.interestsTitle}</span>
								<span className="ab-box-jp" lang="ja" aria-hidden="true">
									{extra.interestsKanji}
								</span>
							</div>
							<p className="ab-interests-lead">{extra.interestsLead}</p>
							<ul className="ab-hobby-list">
								{extra.interests.map((item) => (
									<li key={item.key} className="ab-hobby-chip">
										<InterestIcon kind={item.key} />
										<span>{item.label}</span>
									</li>
								))}
							</ul>
						</div>

						<div className="ab-shelf-card">
							<div className="ab-shelf-head">
								<div className="ab-box-head mono">
									<span>
										{extra.shelfTitle}{" "}
										<span className="ab-box-jp" lang="ja" aria-hidden="true">
											· {extra.shelfKanji}
										</span>
									</span>
									<span>
										{pad(shelfIndex + 1)} / {pad(ANIME_MANGA_SHELF.length)}
									</span>
								</div>
							</div>

							<div className="ab-carousel-stage">
								<AnimatePresence mode="wait" initial={false}>
									<motion.div
										key={currentShelfItem.id}
										className="ab-carousel-slide"
										initial={reduce ? false : { opacity: 0, x: 16 }}
										animate={{ opacity: 1, x: 0 }}
										exit={reduce ? undefined : { opacity: 0, x: -16 }}
										transition={{ duration: reduce ? 0 : 0.28, ease: EASE }}
									>
										<MorphingDialog transition={dialogTransition}>
											<MorphingDialogTrigger
												className="tile-button ab-cover-trigger group"
												ariaLabel={`${currentShelfItem.title[locale]} (${currentShelfItem.kind})`}
											>
												{currentShelfItem.image ? (
													<img
														src={currentShelfItem.image}
														alt={currentShelfItem.title[locale]}
														width={240}
														height={320}
														loading="lazy"
													/>
												) : (
													<CoverPlaceholder />
												)}

												<div className="tile-hover-overlay">
													<div className="tile-hover-meta">
														<span className="tile-hover-kicker">
															{currentShelfItem.kind} · {pad(shelfIndex + 1)}
														</span>
														<MorphingDialogTitle className="tile-hover-title">
															{currentShelfItem.title[locale]}
														</MorphingDialogTitle>
													</div>
													<span className="tile-expand-ico" aria-hidden="true">
														<Maximize2 size={14} />
													</span>
												</div>
											</MorphingDialogTrigger>

											<MorphingDialogContainer>
												<MorphingDialogContent className="mcard">
													<MorphingDialogClose
														ariaLabel={copy.cl}
														className="mx"
													>
														<X size={16} aria-hidden="true" />
													</MorphingDialogClose>

													<div className="mimg">
														{currentShelfItem.image ? (
															<img
																src={currentShelfItem.image}
																alt={currentShelfItem.title[locale]}
																width={480}
																height={640}
																loading="lazy"
															/>
														) : (
															<CoverPlaceholder />
														)}
													</div>

													<div className="mbody">
														<MorphingDialogSubtitle className="mtag">
															<span>{currentShelfItem.kind}</span>
															<span>
																{pad(shelfIndex + 1)} /{" "}
																{pad(ANIME_MANGA_SHELF.length)}
															</span>
														</MorphingDialogSubtitle>

														<MorphingDialogTitle className="mcard-title-wrap">
															<h3>{currentShelfItem.title[locale]}</h3>
														</MorphingDialogTitle>

														<MorphingDialogDescription
															disableLayoutAnimation
															variants={{
																initial: reduce
																	? { opacity: 1, y: 0 }
																	: { opacity: 0, y: 10 },
																animate: {
																	opacity: 1,
																	y: 0,
																	transition: {
																		duration: reduce ? 0 : 0.28,
																		ease: EASE,
																	},
																},
																exit: reduce
																	? { opacity: 1, y: 0 }
																	: {
																			opacity: 0,
																			y: 6,
																			transition: { duration: 0.18 },
																		},
															}}
														>
															<p className="md">
																{currentShelfItem.description[locale]}
															</p>
														</MorphingDialogDescription>
													</div>
												</MorphingDialogContent>
											</MorphingDialogContainer>
										</MorphingDialog>
									</motion.div>
								</AnimatePresence>
							</div>

							<div className="ab-shelf-foot">
								<div className="ab-shelf-controls">
									<div className="ab-shelf-dots">
										{ANIME_MANGA_SHELF.map((slot, idx) => (
											<button
												key={slot.id}
												type="button"
												className="ab-shelf-dot"
												aria-label={extra.shelfSlideLabel(idx + 1)}
												aria-pressed={idx === shelfIndex}
												onClick={() => setShelfIndex(idx)}
											/>
										))}
									</div>

									<div className="ab-shelf-arrows">
										<button
											type="button"
											className="ab-shelf-btn"
											aria-label={extra.shelfPrev}
											onClick={() => stepShelf(-1)}
										>
											<ChevronLeft size={16} aria-hidden="true" />
										</button>
										<button
											type="button"
											className="ab-shelf-btn"
											aria-label={extra.shelfNext}
											onClick={() => stepShelf(1)}
										>
											<ChevronRight size={16} aria-hidden="true" />
										</button>
									</div>
								</div>
							</div>
						</div>
					</Reveal>

					<Reveal className="ab-main">
						<h3>
							<RichText html={copy.ab_h3} />
						</h3>
						<p>
							<RichText html={copy.ab_p1} />
						</p>
						<p>
							<RichText html={copy.ab_p2} />
						</p>
						<p>
							<RichText html={copy.ab_p3} />
						</p>

						<dl className="fx">
							{facts.map((fact) => (
								<div key={fact.label}>
									<dt>{fact.label}</dt>
									<dd>
										{fact.href ? (
											<a
												href={fact.href}
												target="_blank"
												rel="noopener noreferrer"
												className="fx-link"
											>
												<span>{fact.value}</span>
												<ArrowUpRight size={14} aria-hidden="true" />
											</a>
										) : (
											fact.value
										)}
									</dd>
								</div>
							))}
						</dl>

						<div className="cr">
							<a className="btn" href="#experience">
								<ArrowDown size={16} strokeWidth={2} aria-hidden="true" />
								<span>{copy.ab_btn}</span>
								<span className="jpl" lang="ja">
									{copy.ab_btnj}
								</span>
							</a>
						</div>

						<div className="ab-rig">
							<div className="ab-box-head mono">
								<span>{extra.rigTitle}</span>
								<span className="ab-box-jp" lang="ja" aria-hidden="true">
									{extra.rigKanji}
								</span>
							</div>
							<p className="ab-rig-principle">{extra.rigPrinciple}</p>
							<dl className="ab-rig-grid">
								{extra.rigItems.map((item) => (
									<div key={item.label} className="ab-rig-cell">
										<dt className="mono">{item.label}</dt>
										<dd>{item.value}</dd>
									</div>
								))}
							</dl>
						</div>

						<div className="ab-live-wrap">
							<div className="ab-box-head mono">
								<span>{extra.liveTitle}</span>
								<span className="ab-box-jp" lang="ja" aria-hidden="true">
									{extra.liveKanji}
								</span>
							</div>

							<div className="ab-live">
								<article className="ab-card">
									<div className="ab-card-top">
										<div className="ab-card-brand mono">
											<BrandIcon path={siSteam.path} className="ab-brand-ico" />
											<span>{extra.steamTitle}</span>
										</div>
										{steam && (
											<span
												className={`ab-status mono${
													steam.onlineState === "online" ||
													steam.onlineState === "in-game"
														? " is-live"
														: ""
												}`}
											>
												{(steam.onlineState === "online" ||
													steam.onlineState === "in-game") && (
													<i className="ab-status-dot" aria-hidden="true" />
												)}
												<span>{steamStatusLabel}</span>
											</span>
										)}
									</div>

									{loading ? (
										<p className="ab-card-state mono">{extra.steamLoading}</p>
									) : fetchFailed || !steam ? (
										<div className="ab-card-error">
											<p className="ab-card-state mono">{extra.steamError}</p>
											<button
												type="button"
												className="ab-retry-btn mono"
												onClick={loadCommunity}
											>
												<RotateCw size={13} aria-hidden="true" />
												<span>{extra.steamRetry}</span>
											</button>
										</div>
									) : (
										<div className="ab-card-body">
											<div className="ab-profile-row">
												{steam.avatarUrl && (
													<img
														src={steam.avatarUrl}
														alt={steam.personaName}
														width={42}
														height={42}
														className="ab-avatar"
														loading="lazy"
													/>
												)}
												<div className="ab-profile-meta">
													<div className="ab-profile-name">
														{steam.personaName}
													</div>
													<div className="ab-profile-sub mono">
														{steam.stateMessage}
														{steam.memberSince
															? ` · ${extra.steamMemberSince(steam.memberSince)}`
															: ""}
													</div>
												</div>
											</div>

											{steam.mostPlayedGames.length > 0 && (
												<div className="ab-games">
													<div className="ab-sub-label mono">
														{extra.steamTopGames}
													</div>
													<ul className="ab-game-list">
														{steam.mostPlayedGames.map((game) => (
															<li key={game.name}>
																<a
																	href={game.url}
																	target="_blank"
																	rel="noopener noreferrer"
																	className="ab-game-row"
																>
																	{game.iconUrl && (
																		<img
																			src={game.iconUrl}
																			alt=""
																			width={28}
																			height={28}
																			className="ab-game-ico"
																			loading="lazy"
																		/>
																	)}
																	<span className="ab-game-name">
																		{game.name}
																	</span>
																	{game.hoursTotal && (
																		<span className="ab-game-hrs mono">
																			{extra.steamHours(game.hoursTotal)}
																		</span>
																	)}
																</a>
															</li>
														))}
													</ul>
												</div>
											)}
										</div>
									)}

									<div className="ab-card-foot">
										<a
											className="btn ab-social-btn"
											href="https://steamcommunity.com/id/AndraZero121/"
											target="_blank"
											rel="noopener noreferrer"
										>
											<BrandIcon path={siSteam.path} className="ab-brand-ico" />
											<span>{extra.steamButton}</span>
											<ArrowUpRight size={15} aria-hidden="true" />
										</a>
									</div>
								</article>

								<article className="ab-card">
									<div className="ab-card-top">
										<div className="ab-card-brand mono">
											<BrandIcon
												path={siDiscord.path}
												className="ab-brand-ico"
											/>
											<span>{extra.discordTitle}</span>
										</div>
										{discord && (
											<span
												className={`ab-status mono${isDiscordOnline ? " is-live" : ""}`}
											>
												{isDiscordOnline && (
													<i className="ab-status-dot" aria-hidden="true" />
												)}
												<span>{discordStatusLabel}</span>
											</span>
										)}
									</div>

									{loading ? (
										<p className="ab-card-state mono">{extra.discordLoading}</p>
									) : fetchFailed || !discord ? (
										<div className="ab-card-error">
											<p className="ab-card-state mono">{extra.discordError}</p>
											<button
												type="button"
												className="ab-retry-btn mono"
												onClick={loadCommunity}
											>
												<RotateCw size={13} aria-hidden="true" />
												<span>{extra.discordRetry}</span>
											</button>
										</div>
									) : (
										<div className="ab-card-body">
											<div className="ab-profile-row">
												{discord.user.avatarUrl && (
													<img
														src={discord.user.avatarUrl}
														alt={discord.user.username}
														width={42}
														height={42}
														className="ab-avatar"
														loading="lazy"
													/>
												)}
												<div className="ab-profile-meta">
													<div className="ab-profile-name">
														{discord.user.username}
													</div>
													<div className="ab-profile-sub mono">
														{discord.user.handle} · {discordStatusLabel}
														{discord.user.game
															? ` · ${extra.discordPlaying(discord.user.game)}`
															: ""}
													</div>
												</div>
											</div>

											<div className="ab-discord-bio">
												<div className="ab-sub-label mono">
													{extra.discordBioLabel}
												</div>
												<p className="ab-bio-text">{extra.discordBioText}</p>
											</div>
										</div>
									)}

									<div className="ab-card-foot">
										<p className="ab-discord-invite-note mono">
											{extra.discordInviteNote}
										</p>

										<a
											className="btn ab-social-btn"
											href="https://discord.gg/4JXkh8uJJD"
											target="_blank"
											rel="noopener noreferrer"
										>
											<BrandIcon
												path={siDiscord.path}
												className="ab-brand-ico"
											/>
											<span>{extra.discordButton}</span>
											<ArrowUpRight size={15} aria-hidden="true" />
										</a>
									</div>
								</article>
							</div>
						</div>
					</Reveal>
				</div>
			</div>
		</section>
	);
}
