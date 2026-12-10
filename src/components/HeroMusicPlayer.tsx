import {
	ChevronDown,
	ChevronUp,
	ExternalLink,
	ListMusic,
	Music,
	Pause,
	Play,
	Repeat,
	RotateCw,
	Shuffle,
	SkipBack,
	SkipForward,
	Volume2,
	VolumeX,
	X,
} from "lucide-react";
import {
	AnimatePresence,
	LayoutGroup,
	motion,
	useReducedMotion,
} from "motion/react";
import { memo, useCallback, useEffect, useId, useRef, useState } from "react";
import { TextLoop } from "#/components/ui/text-loop";
import type { Locale } from "#/content/copy.ts";
import { EASE } from "#/lib/motion";
import { getLocale } from "#/paraglide/runtime";
import { getMusicTracksFn } from "#/server/music";

interface MusicPlayerCopy {
	openPanel: string;
	closePanel: string;
	audioUnavailable: string;
	noTracks: string;
	loadingAudio: string;
	loadingShort: string;
	failedToPlay: string;
	playing: string;
	paused: string;
	prevTrack: string;
	prevTrackTitle: string;
	nextTrack: string;
	nextTrackTitle: string;
	playMusic: string;
	pauseMusic: string;
	retryAudio: string;
	showPlaylist: string;
	hidePlaylist: string;
	openOnYoutube: string;
	seekPosition: string;
	seekValueText: (current: string, total: string) => string;
	disableShuffle: string;
	enableShuffle: string;
	disableRepeat: string;
	repeatTrack: string;
	unmute: string;
	mute: string;
	volumeAudio: string;
	playlistTitle: (count: number) => string;
	scrollUp: string;
	scrollDown: string;
	idleLabel: string;
}

const MUSIC_COPY: Record<Locale, MusicPlayerCopy> = {
	id: {
		openPanel: "Buka panel musik",
		closePanel: "Tutup panel musik",
		audioUnavailable: "Audio tidak tersedia",
		noTracks: "Tidak ada lagu",
		loadingAudio: "Memuat audio...",
		loadingShort: "Memuat...",
		failedToPlay: "Gagal memutar lagu",
		playing: "Sedang diputar",
		paused: "Dijeda",
		prevTrack: "Lagu sebelumnya",
		prevTrackTitle: "Lagu sebelumnya (Shift + ←)",
		nextTrack: "Lagu berikutnya",
		nextTrackTitle: "Lagu berikutnya (Shift + →)",
		playMusic: "Putar musik",
		pauseMusic: "Jeda musik",
		retryAudio: "Coba muat ulang audio",
		showPlaylist: "Tampilkan daftar lagu",
		hidePlaylist: "Sembunyikan daftar lagu",
		openOnYoutube: "Buka lagu di YouTube",
		seekPosition: "Posisi pemutaran musik",
		seekValueText: (current, total) => `${current} dari ${total}`,
		disableShuffle: "Matikan acak lagu",
		enableShuffle: "Nyalakan acak lagu",
		disableRepeat: "Matikan ulang lagu",
		repeatTrack: "Ulangi lagu ini",
		unmute: "Nyalakan suara",
		mute: "Bisukan suara",
		volumeAudio: "Volume audio",
		playlistTitle: (count) => `DAFTAR PUTAR (${count})`,
		scrollUp: "Scroll daftar lagu ke atas",
		scrollDown: "Scroll daftar lagu ke bawah",
		idleLabel: "Putar",
	},
	en: {
		openPanel: "Open music panel",
		closePanel: "Close music panel",
		audioUnavailable: "Audio unavailable",
		noTracks: "No tracks",
		loadingAudio: "Loading audio...",
		loadingShort: "Loading...",
		failedToPlay: "Failed to play track",
		playing: "Now playing",
		paused: "Paused",
		prevTrack: "Previous track",
		prevTrackTitle: "Previous track (Shift + ←)",
		nextTrack: "Next track",
		nextTrackTitle: "Next track (Shift + →)",
		playMusic: "Play music",
		pauseMusic: "Pause music",
		retryAudio: "Retry loading audio",
		showPlaylist: "Show playlist",
		hidePlaylist: "Hide playlist",
		openOnYoutube: "Open song on YouTube",
		seekPosition: "Music playback position",
		seekValueText: (current, total) => `${current} of ${total}`,
		disableShuffle: "Disable shuffle",
		enableShuffle: "Enable shuffle",
		disableRepeat: "Disable repeat",
		repeatTrack: "Repeat this track",
		unmute: "Unmute audio",
		mute: "Mute audio",
		volumeAudio: "Audio volume",
		playlistTitle: (count) => `PLAYLIST (${count})`,
		scrollUp: "Scroll playlist up",
		scrollDown: "Scroll playlist down",
		idleLabel: "Music",
	},
	ja: {
		openPanel: "音楽パネルを開く",
		closePanel: "音楽パネルを閉じる",
		audioUnavailable: "音声を利用できません",
		noTracks: "曲がありません",
		loadingAudio: "音声を読み込み中...",
		loadingShort: "読み込み中...",
		failedToPlay: "再生に失敗しました",
		playing: "再生中",
		paused: "一時停止中",
		prevTrack: "前の曲",
		prevTrackTitle: "前の曲 (Shift + ←)",
		nextTrack: "次の曲",
		nextTrackTitle: "次の曲 (Shift + →)",
		playMusic: "再生",
		pauseMusic: "一時停止",
		retryAudio: "音声を再読み込み",
		showPlaylist: "プレイリストを表示",
		hidePlaylist: "プレイリストを隠す",
		openOnYoutube: "YouTubeで開く",
		seekPosition: "再生位置",
		seekValueText: (current, total) => `${current} / ${total}`,
		disableShuffle: "シャッフルをオフ",
		enableShuffle: "シャッフルをオン",
		disableRepeat: "リピートをオフ",
		repeatTrack: "この曲をリピート",
		unmute: "ミュート解除",
		mute: "ミュート",
		volumeAudio: "音量",
		playlistTitle: (count) => `プレイリスト (${count})`,
		scrollUp: "プレイリストを上にスクロール",
		scrollDown: "プレイリストを下にスクロール",
		idleLabel: "音楽",
	},
};

function getMusicCopy(): MusicPlayerCopy {
	try {
		const locale = getLocale() as Locale;
		return MUSIC_COPY[locale] ?? MUSIC_COPY.en;
	} catch {
		return MUSIC_COPY.en;
	}
}

const COMPACT_WAVE_BARS = [0, 1, 2, 3, 4] as const;
const HOVER_WAVE_BARS = [0, 1, 2, 3, 4, 5, 6, 7] as const;

function WaveBars({ count, playing }: { count: 5 | 8; playing: boolean }) {
	const bars = count === 8 ? HOVER_WAVE_BARS : COMPACT_WAVE_BARS;
	return (
		<span
			className={`island-bars${count === 8 ? " is-wide" : ""}${
				playing ? "" : " is-paused"
			}`}
			aria-hidden="true"
		>
			{bars.map((bar) => (
				<i key={bar} />
			))}
		</span>
	);
}

export interface Track {
	id: string;
	title: string;
	artist: string;
	jp?: string;
}

export const PLAYLIST: Track[] = [
	{
		id: "vd3IlOjSUGQ",
		title: "ハルカ (Haruka)",
		artist: "YOASOBI",
		jp: "YOASOBI",
	},
	{
		id: "F64yFFnZfkI",
		title: "言って。(Say It.)",
		artist: "ヨルシカ (Yorushika)",
		jp: "ヨルシカ",
	},
	{
		id: "RCltAg_iK0E",
		title: "Bunny Girl (バニーガール)",
		artist: "AKASAKI",
		jp: "AKASAKI",
	},
	{
		id: "Soy4jGPHr3g",
		title: "テトリス (Tetris)",
		artist: "柊マグネタイト feat. 重音テト",
		jp: "重音テト",
	},
	{
		id: "Cs70yKJmUvs",
		title: "ささやかな祈り",
		artist: "Rice Shower (CV: Manaka Iwami)",
		jp: "ライスシャワー",
	},
	{
		id: "QkSCy3r8N9M",
		title: "木漏れ日のエール",
		artist: "Tokai Teio & Mejiro McQueen",
		jp: "トウカイテイオー & メジロマックイーン",
	},
	{
		id: "YExL2ilCMLs",
		title: "BRIGHTEST HEART",
		artist: "Oguri Cap (CV: Tomoyo Takayanagi)",
		jp: "オグリキャップ",
	},
	{
		id: "VFOg6mHtZcA",
		title: "うまぴょい伝説",
		artist: "ウマ娘 (Uma Musume)",
		jp: "ウマ娘 プリティーダービー",
	},
	{
		id: "aOfbMnp37xY",
		title: "Make debut!",
		artist: "Spica (ウマ娘 / Uma Musume)",
		jp: "スピカ",
	},
	{
		id: "PCp2iXA1uLE",
		title: "オドループ (oddloop)",
		artist: "フレデリック (Frederic)",
		jp: "フレデリック",
	},
	{
		id: "n7VZxg9pxkg",
		title: "veil",
		artist: "須田景凪 (Keina Suda)",
		jp: "須田景凪",
	},
	{
		id: "J5Z7tIq7bco",
		title: "奏 (かなで / Kanade)",
		artist: "スキマスイッチ (Sukima Switch)",
		jp: "スキマスイッチ",
	},
	{
		id: "FocFked1TbQ",
		title: "Surat Cinta Untuk Starla",
		artist: "Virgoun",
		jp: "スターラへの手紙",
	},
	{
		id: "aeisMKwtDvU",
		title: "Klebus",
		artist: "Misono Mika (AI) • Vil Mi",
		jp: "聖園ミカ",
	},
	{
		id: "W6j7ntV7848",
		title: "KISINAN 2",
		artist: "Takanashi Hoshino (AI) • Vil Mi",
		jp: "小鳥遊ホシノ",
	},
];

type CoverPalette = readonly [string, string, string, string];

const COVER_PALETTES: Record<string, CoverPalette> = {
	vd3IlOjSUGQ: ["217, 119, 6", "190, 24, 93", "251, 146, 60", "146, 64, 14"],
	F64yFFnZfkI: ["37, 99, 235", "79, 70, 229", "96, 165, 250", "30, 58, 138"],
	RCltAg_iK0E: ["220, 38, 38", "147, 51, 234", "248, 113, 113", "136, 19, 55"],
	Soy4jGPHr3g: ["225, 29, 72", "192, 38, 211", "251, 113, 133", "112, 26, 117"],
	Cs70yKJmUvs: ["109, 40, 217", "67, 56, 202", "167, 139, 250", "49, 46, 129"],
	QkSCy3r8N9M: ["14, 116, 144", "37, 99, 235", "56, 189, 248", "15, 118, 110"],
	YExL2ilCMLs: ["29, 78, 216", "14, 165, 233", "96, 165, 250", "30, 64, 175"],
	VFOg6mHtZcA: ["219, 39, 119", "234, 88, 12", "244, 114, 182", "157, 23, 77"],
	aOfbMnp37xY: ["234, 88, 12", "225, 29, 72", "251, 146, 60", "154, 52, 18"],
	PCp2iXA1uLE: ["13, 148, 136", "5, 150, 105", "45, 212, 191", "17, 94, 89"],
	n7VZxg9pxkg: ["30, 64, 175", "185, 28, 28", "96, 165, 250", "127, 29, 29"],
	J5Z7tIq7bco: ["180, 83, 9", "124, 45, 18", "245, 158, 11", "120, 53, 15"],
	FocFked1TbQ: ["194, 65, 12", "159, 18, 57", "251, 146, 60", "136, 19, 55"],
	aeisMKwtDvU: ["236, 72, 153", "124, 58, 237", "244, 114, 182", "131, 24, 67"],
	W6j7ntV7848: ["6, 182, 212", "59, 130, 246", "103, 232, 249", "21, 94, 117"],
};

const FALLBACK_PALETTES: ReadonlyArray<CoverPalette> = [
	["217, 119, 6", "190, 24, 93", "251, 146, 60", "146, 64, 14"],
	["37, 99, 235", "79, 70, 229", "96, 165, 250", "30, 58, 138"],
	["225, 29, 72", "192, 38, 211", "251, 113, 133", "112, 26, 117"],
	["13, 148, 136", "5, 150, 105", "45, 212, 191", "17, 94, 89"],
];

const extractedPaletteCache = new Map<string, CoverPalette>();

function getCoverPalette(trackId: string): CoverPalette {
	if (extractedPaletteCache.has(trackId)) {
		return extractedPaletteCache.get(trackId) ?? FALLBACK_PALETTES[0];
	}
	if (trackId in COVER_PALETTES) return COVER_PALETTES[trackId];
	let hash = 0;
	for (let i = 0; i < trackId.length; i++) {
		hash = (hash * 31 + trackId.charCodeAt(i)) >>> 0;
	}
	return FALLBACK_PALETTES[hash % FALLBACK_PALETTES.length];
}

function sampleRegionRgb(
	data: Uint8ClampedArray,
	width: number,
	x0: number,
	y0: number,
	x1: number,
	y1: number,
	boost = 1.25,
): string {
	let rSum = 0;
	let gSum = 0;
	let bSum = 0;
	let count = 0;
	for (let y = y0; y < y1; y++) {
		for (let x = x0; x < x1; x++) {
			const idx = (y * width + x) * 4;
			const r = data[idx];
			const g = data[idx + 1];
			const b = data[idx + 2];
			const max = Math.max(r, g, b);
			const min = Math.min(r, g, b);
			if (max < 24 || min > 238) continue;
			rSum += r;
			gSum += g;
			bSum += b;
			count++;
		}
	}
	if (count === 0) return "96, 165, 250";
	const rAvg = rSum / count;
	const gAvg = gSum / count;
	const bAvg = bSum / count;
	const mid = (rAvg + gAvg + bAvg) / 3;
	const clamp = (v: number) => Math.max(24, Math.min(242, Math.round(v)));
	const rOut = clamp(mid + (rAvg - mid) * boost);
	const gOut = clamp(mid + (gAvg - mid) * boost);
	const bOut = clamp(mid + (bAvg - mid) * boost);
	return `${rOut}, ${gOut}, ${bOut}`;
}

const TRACK_SLIDE_LEFT_VARIANTS = {
	initial: { x: 26, opacity: 0 },
	animate: { x: 0, opacity: 1 },
	exit: { x: -26, opacity: 0 },
};

function formatTime(seconds: number): string {
	if (Number.isNaN(seconds) || seconds < 0) return "0:00";
	const mins = Math.floor(seconds / 60);
	const secs = Math.floor(seconds % 60);
	return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
}

const JA_SEGMENT_REGEX =
	/[\u3040-\u309F\u30A0-\u30FF\u4E00-\u9FAF\u3001-\u303F]+/g;

function renderTextWithJa(text: string): React.ReactNode {
	const nodes: React.ReactNode[] = [];
	let lastIndex = 0;
	for (const match of text.matchAll(JA_SEGMENT_REGEX)) {
		const idx = match.index ?? 0;
		if (idx > lastIndex) nodes.push(text.slice(lastIndex, idx));
		nodes.push(
			<span key={`${idx}-${match[0]}`} lang="ja" className="font-jp">
				{match[0]}
			</span>,
		);
		lastIndex = idx + match[0].length;
	}
	if (lastIndex === 0) return text;
	if (lastIndex < text.length) nodes.push(text.slice(lastIndex));
	return nodes;
}

interface YTPlayerInstance {
	destroy: () => void;
	setVolume: (volume: number) => void;
	getCurrentTime: () => number;
	getDuration: () => number;
	loadVideoById: (videoId: string) => void;
	cueVideoById: (videoId: string) => void;
	seekTo: (seconds: number, allowSeekAhead: boolean) => void;
	playVideo: () => void;
	pauseVideo: () => void;
	mute: () => void;
	unMute: () => void;
}

interface YTPlayerEvent {
	target: YTPlayerInstance;
	data: number;
}

interface YTPlayerOptions {
	height: string;
	width: string;
	host?: string;
	videoId: string;
	playerVars: Record<string, string | number>;
	events: {
		onReady: (e: YTPlayerEvent) => void;
		onStateChange: (e: YTPlayerEvent) => void;
		onError: () => void;
	};
}

declare global {
	interface Window {
		onYouTubeIframeAPIReady?: () => void;
		YT?: {
			ready?: (cb: () => void) => void;
			Player: new (
				elementOrId: string | HTMLElement,
				options: YTPlayerOptions,
			) => YTPlayerInstance;
		};
	}
}

export default function HeroMusicPlayer() {
	const [tracks, setTracks] = useState<Track[]>(PLAYLIST);
	const [currentIndex, setCurrentIndex] = useState(0);
	const [isPlaying, setIsPlaying] = useState(false);
	const [isBuffering, setIsBuffering] = useState(false);
	const [currentTime, setCurrentTime] = useState(0);
	const [duration, setDuration] = useState(0);
	const [volume, setVolume] = useState(80);
	const [isMuted, setIsMuted] = useState(false);
	const [isLoop, setIsLoop] = useState(false);
	const [isShuffle, setIsShuffle] = useState(false);
	const [apiRequested, setApiRequested] = useState(false);
	const [isApiReady, setIsApiReady] = useState(false);
	const [apiFailed, setApiFailed] = useState(false);
	const [apiAttempt, setApiAttempt] = useState(0);
	const [playerError, setPlayerError] = useState(false);
	const [expanded, setExpanded] = useState(false);
	const [isHovered, setIsHovered] = useState(false);
	const [isFocusVisible, setIsFocusVisible] = useState(false);
	const [showPlaylist, setShowPlaylist] = useState(false);
	const [failedThumbId, setFailedThumbId] = useState<string | null>(null);
	const [coverPalette, setCoverPalette] = useState<CoverPalette>(() =>
		getCoverPalette(PLAYLIST[0].id),
	);
	const [menuOpen, setMenuOpen] = useState(false);
	const copy = getMusicCopy();

	const islandRef = useRef<HTMLDivElement>(null);
	const pillRef = useRef<HTMLButtonElement>(null);
	const instanceId = useId();
	const playerHostRef = useRef<HTMLDivElement>(null);
	const playerRef = useRef<YTPlayerInstance | null>(null);
	const pendingPlayRef = useRef(false);
	const tracksFetchedRef = useRef(false);
	const isSeekingRef = useRef(false);
	const seekInputRef = useRef<HTMLInputElement>(null);
	const seekCleanupRef = useRef<(() => void) | null>(null);
	const playlistScrollRef = useRef<HTMLDivElement>(null);
	const reduce = useReducedMotion();

	const currentIndexRef = useRef(currentIndex);
	currentIndexRef.current = currentIndex;
	const tracksRef = useRef(tracks);
	tracksRef.current = tracks;
	const isLoopRef = useRef(isLoop);
	isLoopRef.current = isLoop;
	const isShuffleRef = useRef(isShuffle);
	isShuffleRef.current = isShuffle;
	const isPlayingRef = useRef(isPlaying);
	isPlayingRef.current = isPlaying;
	const volumeRef = useRef(volume);
	volumeRef.current = volume;
	const isMutedRef = useRef(isMuted);
	isMutedRef.current = isMuted;
	const handleAutoNextRef = useRef<() => void>(() => {});

	const currentTrack = tracks[currentIndex] || tracks[0] || PLAYLIST[0];
	const initialTrackIdRef = useRef(currentTrack.id);

	useEffect(() => {
		if (
			tracksFetchedRef.current ||
			(!expanded && !isHovered && !isFocusVisible && !apiRequested)
		) {
			return;
		}
		tracksFetchedRef.current = true;
		let isMounted = true;
		getMusicTracksFn()
			.then((dbTracks) => {
				if (isMounted && dbTracks) setTracks(dbTracks);
			})
			.catch(() => {});
		return () => {
			isMounted = false;
		};
	}, [expanded, isHovered, isFocusVisible, apiRequested]);

	useEffect(() => {
		void apiAttempt;
		if (!apiRequested || typeof window === "undefined") return;
		let isMounted = true;
		let settled = false;
		setApiFailed(false);

		let timeoutId: ReturnType<typeof setTimeout> | undefined;
		let pollId: ReturnType<typeof setInterval> | undefined;

		const clearTimers = () => {
			if (timeoutId !== undefined) {
				clearTimeout(timeoutId);
				timeoutId = undefined;
			}
			if (pollId !== undefined) {
				clearInterval(pollId);
				pollId = undefined;
			}
		};

		const markReady = () => {
			if (settled || !isMounted) return;
			settled = true;
			clearTimers();
			setApiFailed(false);
			setIsApiReady(true);
		};

		if (window.YT?.Player) {
			markReady();
			return;
		}

		const prevOnReady = window.onYouTubeIframeAPIReady;
		const handleApiReady = () => {
			if (prevOnReady) prevOnReady();
			markReady();
		};
		window.onYouTubeIframeAPIReady = handleApiReady;
		window.YT?.ready?.(markReady);

		let tag = document.getElementById(
			"youtube-iframe-api-script",
		) as HTMLScriptElement | null;
		if (!tag) {
			tag = document.createElement("script");
			tag.id = "youtube-iframe-api-script";
			tag.src = "https://www.youtube.com/iframe_api";
			tag.async = true;
			document.head.appendChild(tag);
		}

		const fail = () => {
			if (settled || !isMounted || window.YT?.Player) {
				if (window.YT?.Player) markReady();
				return;
			}
			settled = true;
			clearTimers();
			setApiFailed(true);
		};

		tag.addEventListener("error", fail);
		pollId = setInterval(() => {
			if (window.YT?.Player) {
				markReady();
			}
		}, 250);
		timeoutId = setTimeout(fail, 15000);

		return () => {
			isMounted = false;
			settled = true;
			clearTimers();
			tag?.removeEventListener("error", fail);
			if (window.onYouTubeIframeAPIReady === handleApiReady) {
				window.onYouTubeIframeAPIReady = prevOnReady;
			}
		};
	}, [apiAttempt, apiRequested]);

	const retryAudio = () => {
		setIsApiReady(false);
		setApiFailed(false);
		setPlayerError(false);
		setApiRequested(true);
		document.getElementById("youtube-iframe-api-script")?.remove();
		setApiAttempt((value) => value + 1);
	};

	useEffect(() => {
		if (!isApiReady || typeof window === "undefined" || !window.YT?.Player)
			return;
		const host = playerHostRef.current;
		if (!host) return;

		let isMounted = true;
		let ready = false;
		const mountEl = document.createElement("div");
		mountEl.id = "hero-youtube-audio-iframe";
		host.replaceChildren(mountEl);

		const player = new window.YT.Player(mountEl, {
			height: "200",
			width: "200",
			host: "https://www.youtube-nocookie.com",
			videoId: initialTrackIdRef.current,
			playerVars: {
				autoplay: 0,
				controls: 0,
				disablekb: 1,
				fs: 0,
				modestbranding: 1,
				rel: 0,
				playsinline: 1,
				origin: window.location.origin,
			},
			events: {
				onReady: (e) => {
					if (!isMounted) {
						try {
							e.target.destroy();
						} catch {}
						return;
					}
					ready = true;
					playerRef.current = e.target;
					setPlayerError(false);
					try {
						e.target.setVolume(volumeRef.current);
						if (isMutedRef.current) e.target.mute();
						const activeTrack =
							tracksRef.current[currentIndexRef.current] ??
							tracksRef.current[0];
						if (pendingPlayRef.current && activeTrack) {
							pendingPlayRef.current = false;
							if (activeTrack.id !== initialTrackIdRef.current) {
								e.target.loadVideoById(activeTrack.id);
							} else {
								e.target.playVideo();
							}
							setIsPlaying(true);
						} else if (
							activeTrack &&
							activeTrack.id !== initialTrackIdRef.current
						) {
							e.target.cueVideoById(activeTrack.id);
						}
					} catch {}
				},
				onStateChange: (e) => {
					if (!isMounted) return;
					if (e.data === 1) {
						setPlayerError(false);
						setIsPlaying(true);
						setIsBuffering(false);
					} else if (e.data === 2) {
						setIsPlaying(false);
						setIsBuffering(false);
					} else if (e.data === 3) {
						setIsBuffering(true);
					} else if (e.data === 0) {
						handleAutoNextRef.current();
					}
				},
				onError: () => {
					if (!isMounted) return;
					setIsBuffering(false);
					setIsPlaying(false);
					setPlayerError(true);
				},
			},
		});
		return () => {
			isMounted = false;
			if (ready) {
				try {
					player.destroy();
				} catch {}
			}
			host.replaceChildren();
			playerRef.current = null;
		};
	}, [isApiReady]);

	useEffect(() => {
		let interval: ReturnType<typeof setInterval> | undefined;
		if (isPlaying) {
			interval = setInterval(() => {
				if (playerRef.current && !isSeekingRef.current) {
					try {
						const curr = playerRef.current.getCurrentTime() || 0;
						const dur = playerRef.current.getDuration() || 0;
						setCurrentTime(curr);
						if (dur > 0) setDuration(dur);
					} catch {}
				}
			}, 750);
		}
		return () => {
			if (interval !== undefined) clearInterval(interval);
		};
	}, [isPlaying]);

	useEffect(() => {
		const burger =
			document.querySelector<HTMLButtonElement>(
				'button[data-nav-toggle="true"]',
			) ?? document.querySelector<HTMLButtonElement>("button[aria-expanded]");
		if (!burger) return;
		const sync = () =>
			setMenuOpen(burger.getAttribute("aria-expanded") === "true");
		const observer = new MutationObserver(sync);
		observer.observe(burger, {
			attributes: true,
			attributeFilter: ["aria-expanded"],
		});
		sync();
		return () => observer.disconnect();
	}, []);

	const closePreview = useCallback((restoreFocus = false) => {
		setExpanded(false);
		setShowPlaylist(false);
		setIsHovered(false);
		setIsFocusVisible(false);
		if (restoreFocus) {
			requestAnimationFrame(() => pillRef.current?.focus());
		}
	}, []);

	useEffect(() => {
		if (!expanded) return;
		const onPointerDown = (event: PointerEvent) => {
			if (!islandRef.current?.contains(event.target as Node)) closePreview();
		};
		const onKeyDown = (event: KeyboardEvent) => {
			if (event.key === "Escape") {
				closePreview(true);
			}
		};
		document.addEventListener("pointerdown", onPointerDown);
		window.addEventListener("keydown", onKeyDown);
		return () => {
			document.removeEventListener("pointerdown", onPointerDown);
			window.removeEventListener("keydown", onKeyDown);
		};
	}, [expanded, closePreview]);

	const loadTrackByIndex = useCallback((idx: number, playImmediate = true) => {
		currentIndexRef.current = idx;
		setCurrentIndex(idx);
		setCurrentTime(0);
		setDuration(0);
		setPlayerError(false);
		const list = tracksRef.current;
		if (playerRef.current && list[idx]) {
			try {
				if (playImmediate) {
					playerRef.current.loadVideoById(list[idx].id);
					setIsPlaying(true);
				} else {
					playerRef.current.cueVideoById(list[idx].id);
					setIsPlaying(false);
				}
			} catch {}
		} else if (playImmediate) {
			pendingPlayRef.current = true;
			setIsBuffering(true);
			setApiRequested(true);
		}
	}, []);

	const handleSelectTrack = useCallback(
		(idx: number) => loadTrackByIndex(idx, true),
		[loadTrackByIndex],
	);

	const handleAutoNext = () => {
		const curr = currentIndexRef.current;
		const list = tracksRef.current;
		if (isLoopRef.current) {
			if (playerRef.current) {
				try {
					playerRef.current.seekTo(0, true);
					playerRef.current.playVideo();
				} catch {}
			}
			return;
		}
		if (isShuffleRef.current) {
			let nextIdx = Math.floor(Math.random() * list.length);
			if (nextIdx === curr && list.length > 1)
				nextIdx = (nextIdx + 1) % list.length;
			loadTrackByIndex(nextIdx, true);
			return;
		}
		loadTrackByIndex((curr + 1) % list.length, true);
	};
	handleAutoNextRef.current = handleAutoNext;

	const handleNext = () => {
		const curr = currentIndexRef.current;
		const list = tracksRef.current;
		if (isShuffleRef.current) {
			let nextIdx = Math.floor(Math.random() * list.length);
			if (nextIdx === curr && list.length > 1)
				nextIdx = (nextIdx + 1) % list.length;
			loadTrackByIndex(nextIdx, isPlayingRef.current);
		} else {
			loadTrackByIndex((curr + 1) % list.length, isPlayingRef.current);
		}
	};

	const handlePrev = () => {
		const curr = currentIndexRef.current;
		const list = tracksRef.current;
		if (currentTime > 4) {
			if (playerRef.current) {
				try {
					playerRef.current.seekTo(0, true);
					setCurrentTime(0);
				} catch {}
			}
			return;
		}
		loadTrackByIndex(
			(curr - 1 + list.length) % list.length,
			isPlayingRef.current,
		);
	};

	const togglePlay = () => {
		if (!playerRef.current) {
			if (apiFailed) {
				pendingPlayRef.current = true;
				setIsBuffering(true);
				retryAudio();
			} else {
				pendingPlayRef.current = true;
				setIsBuffering(true);
				setApiRequested(true);
			}
			return;
		}
		try {
			if (isPlaying) {
				playerRef.current.pauseVideo();
				setIsPlaying(false);
			} else if (playerError) {
				setPlayerError(false);
				playerRef.current.loadVideoById(currentTrack.id);
				setIsPlaying(true);
			} else {
				playerRef.current.playVideo();
				setIsPlaying(true);
			}
		} catch {}
	};

	const cleanupSeekListeners = useCallback(() => {
		if (seekCleanupRef.current) {
			seekCleanupRef.current();
			seekCleanupRef.current = null;
		}
	}, []);

	const commitSeek = useCallback(
		(rawValue?: string) => {
			cleanupSeekListeners();
			if (!isSeekingRef.current) return;
			isSeekingRef.current = false;
			const valueStr = rawValue ?? seekInputRef.current?.value;
			if (valueStr === undefined) return;
			const targetTime = Number.parseFloat(valueStr);
			if (!Number.isNaN(targetTime) && playerRef.current) {
				try {
					playerRef.current.seekTo(targetTime, true);
				} catch {}
			}
		},
		[cleanupSeekListeners],
	);

	const startSeek = useCallback(() => {
		isSeekingRef.current = true;
		if (typeof window === "undefined") return;
		cleanupSeekListeners();
		const onEnd = () => commitSeek();
		window.addEventListener("pointerup", onEnd);
		window.addEventListener("pointercancel", onEnd);
		window.addEventListener("mouseup", onEnd);
		window.addEventListener("touchend", onEnd);
		seekCleanupRef.current = () => {
			window.removeEventListener("pointerup", onEnd);
			window.removeEventListener("pointercancel", onEnd);
			window.removeEventListener("mouseup", onEnd);
			window.removeEventListener("touchend", onEnd);
		};
	}, [cleanupSeekListeners, commitSeek]);

	useEffect(() => () => cleanupSeekListeners(), [cleanupSeekListeners]);

	const handleSeekChange = (event: React.ChangeEvent<HTMLInputElement>) => {
		const targetTime = Number.parseFloat(event.target.value);
		setCurrentTime(targetTime);
		if (!isSeekingRef.current && playerRef.current) {
			try {
				playerRef.current.seekTo(targetTime, true);
			} catch {}
		}
	};

	const handleVolumeChange = (event: React.ChangeEvent<HTMLInputElement>) => {
		const val = Number.parseInt(event.target.value, 10);
		setVolume(val);
		if (playerRef.current) {
			try {
				playerRef.current.setVolume(val);
				if (val > 0 && isMuted) {
					playerRef.current.unMute();
					setIsMuted(false);
				}
			} catch {}
		}
	};

	const toggleMute = () => {
		if (!playerRef.current) return;
		try {
			if (isMuted) {
				playerRef.current.unMute();
				setIsMuted(false);
			} else {
				playerRef.current.mute();
				setIsMuted(true);
			}
		} catch {}
	};

	const scrollPlaylist = useCallback((direction: "up" | "down") => {
		playlistScrollRef.current?.scrollBy({
			top: direction === "up" ? -90 : 90,
			behavior: "smooth",
		});
	}, []);

	const handleNextRef = useRef<() => void>(() => {});
	const handlePrevRef = useRef<() => void>(() => {});
	const unavailableRef = useRef(true);

	const progressPercent = duration > 0 ? (currentTime / duration) * 100 : 0;
	const clampedProgress = Math.min(100, Math.max(0, progressPercent));
	const thumbnailUrl = `https://i.ytimg.com/vi/${currentTrack.id}/hqdefault.jpg`;
	const showCoverImg = isPlaying && failedThumbId !== currentTrack.id;
	const palette = coverPalette;
	const apiUnavailable = apiFailed || tracks.length === 0;
	const playerNotReady = !isApiReady || apiUnavailable;
	const audioFailed = apiFailed || playerError;

	useEffect(() => {
		const fallback = getCoverPalette(currentTrack.id);
		setCoverPalette(fallback);
		if (
			typeof window === "undefined" ||
			failedThumbId === currentTrack.id ||
			(!expanded && !isHovered && !isFocusVisible && !apiRequested)
		) {
			return;
		}
		if (extractedPaletteCache.has(currentTrack.id)) {
			setCoverPalette(extractedPaletteCache.get(currentTrack.id) ?? fallback);
			return;
		}

		let cancelled = false;
		const img = new Image();
		img.crossOrigin = "anonymous";
		img.onload = () => {
			if (cancelled) return;
			try {
				const canvas = document.createElement("canvas");
				canvas.width = 16;
				canvas.height = 16;
				const ctx = canvas.getContext("2d", { willReadFrequently: true });
				if (!ctx) return;
				ctx.drawImage(img, 0, 0, 16, 16);
				const { data } = ctx.getImageData(0, 0, 16, 16);
				const nextPalette: CoverPalette = [
					sampleRegionRgb(data, 16, 0, 0, 8, 8, 1.35),
					sampleRegionRgb(data, 16, 8, 0, 16, 8, 1.35),
					sampleRegionRgb(data, 16, 8, 8, 16, 16, 1.4),
					sampleRegionRgb(data, 16, 0, 8, 8, 16, 1.3),
				];
				extractedPaletteCache.set(currentTrack.id, nextPalette);
				setCoverPalette(nextPalette);
			} catch {
				// Canvas tainted or CORS blocked: keep curated fallback palette
			}
		};
		img.src = `https://i.ytimg.com/vi/${currentTrack.id}/mqdefault.jpg`;
		return () => {
			cancelled = true;
		};
	}, [
		currentTrack.id,
		failedThumbId,
		expanded,
		isHovered,
		isFocusVisible,
		apiRequested,
	]);

	handleNextRef.current = handleNext;
	handlePrevRef.current = handlePrev;
	unavailableRef.current = apiUnavailable;

	useEffect(() => {
		const onShortcutKeyDown = (event: KeyboardEvent) => {
			if (unavailableRef.current) return;
			const target = event.target as HTMLElement | null;
			if (
				target instanceof HTMLInputElement ||
				target instanceof HTMLTextAreaElement ||
				target instanceof HTMLSelectElement ||
				target?.isContentEditable ||
				document.querySelector(".mdl")
			) {
				return;
			}
			if (
				event.key === "MediaTrackPrevious" ||
				(event.shiftKey && event.key === "ArrowLeft")
			) {
				event.preventDefault();
				handlePrevRef.current();
			} else if (
				event.key === "MediaTrackNext" ||
				(event.shiftKey && event.key === "ArrowRight")
			) {
				event.preventDefault();
				handleNextRef.current();
			}
		};
		window.addEventListener("keydown", onShortcutKeyDown);
		return () => window.removeEventListener("keydown", onShortcutKeyDown);
	}, []);

	const handleOpenClick = () => {
		if (!expanded) {
			setExpanded(true);
		} else {
			closePreview();
		}
	};

	const isBarExpanded = !expanded && (isHovered || isFocusVisible);
	const islandState = expanded
		? "expanded"
		: isBarExpanded
			? "bar"
			: isPlaying
				? "mini"
				: "compact";

	const handleIslandPointerEnter = (
		event: React.PointerEvent<HTMLDivElement>,
	) => {
		if (event.pointerType === "mouse" || event.pointerType === "pen") {
			setIsHovered(true);
		}
	};

	const handleIslandPointerLeave = (
		event: React.PointerEvent<HTMLDivElement>,
	) => {
		if (event.pointerType === "mouse" || event.pointerType === "pen") {
			setIsHovered(false);
		}
	};

	const handleIslandFocus = (event: React.FocusEvent<HTMLDivElement>) => {
		try {
			if (event.target.matches(":focus-visible")) {
				setIsFocusVisible(true);
			}
		} catch {}
	};

	const handleIslandBlur = (event: React.FocusEvent<HTMLDivElement>) => {
		if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
			setIsFocusVisible(false);
		}
	};

	const morphTransition = reduce
		? { duration: 0 }
		: ({
				type: "spring",
				stiffness: 360,
				damping: 32,
				mass: 0.85,
			} as const);

	const renderAvatar = (large = false) => (
		<motion.span
			layoutId={`${instanceId}-avatar`}
			transition={morphTransition}
			className={`island-avatar${large ? " is-large" : ""}${
				isPlaying ? " is-playing" : ""
			}`}
		>
			{showCoverImg ? (
				<img
					src={thumbnailUrl}
					alt=""
					width={large ? 42 : 28}
					height={large ? 42 : 28}
					loading="lazy"
					onError={() => setFailedThumbId(currentTrack.id)}
				/>
			) : (
				<Music size={large ? 18 : 14} aria-hidden="true" />
			)}
		</motion.span>
	);

	const barStatusLabel = apiFailed
		? copy.audioUnavailable
		: tracks.length === 0
			? copy.noTracks
			: apiRequested && !isApiReady
				? copy.loadingShort
				: copy.idleLabel;

	return (
		<div className="island-anchor" data-expanded={expanded} hidden={menuOpen}>
			<LayoutGroup id={instanceId}>
				<motion.div
					layout
					className="island"
					data-expanded={expanded}
					data-state={islandState}
					ref={islandRef}
					onPointerEnter={handleIslandPointerEnter}
					onPointerLeave={handleIslandPointerLeave}
					onFocus={handleIslandFocus}
					onBlur={handleIslandBlur}
					style={
						{
							"--island-c1": palette[0],
							"--island-c2": palette[1],
							"--island-glow": palette[2],
							"--island-stop-1": `rgba(${palette[0]}, 0.46)`,
							"--island-stop-2": `rgba(${palette[1]}, 0.42)`,
							"--island-stop-3": `rgba(${palette[2]}, 0.36)`,
							"--island-stop-4": `rgba(${palette[3]}, 0.38)`,
							"--progress": `${clampedProgress}%`,
							borderRadius: expanded ? 28 : 999,
						} as React.CSSProperties
					}
					initial={reduce ? false : { opacity: 0, y: -12 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{
						layout: morphTransition,
						opacity: { duration: 0.55, delay: 1.9, ease: EASE },
						y: { duration: 0.55, delay: 1.9, ease: EASE },
					}}
				>
					<div
						ref={playerHostRef}
						aria-hidden="true"
						className="island-audio"
					/>

					<AnimatePresence mode="popLayout" initial={false}>
						{!expanded ? (
							<motion.div
								key="bar"
								layout="position"
								className={`island-bar is-${islandState}`}
								initial={
									reduce
										? false
										: { opacity: 0, scale: 0.97, filter: "blur(4px)" }
								}
								animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
								exit={
									reduce
										? undefined
										: { opacity: 0, scale: 0.97, filter: "blur(4px)" }
								}
								transition={{ duration: reduce ? 0 : 0.2, ease: EASE }}
							>
								{isBarExpanded ? (
									<>
										<button
											type="button"
											className="island-open"
											ref={pillRef}
											aria-expanded={expanded}
											aria-label={copy.openPanel}
											onClick={handleOpenClick}
										>
											{renderAvatar(false)}
											<span className="island-title">
												{apiFailed ? (
													copy.audioUnavailable
												) : tracks.length === 0 ? (
													copy.noTracks
												) : apiRequested && !isApiReady ? (
													copy.loadingAudio
												) : (
													<TextLoop
														activeIndex={currentIndex}
														trigger={false}
														mode="popLayout"
														variants={TRACK_SLIDE_LEFT_VARIANTS}
														transition={{
															duration: reduce ? 0 : 0.32,
															ease: EASE,
														}}
														className="block w-full overflow-hidden"
													>
														{tracks.map((track) => (
															<span key={track.id} className="block truncate">
																{renderTextWithJa(track.title)}
															</span>
														))}
													</TextLoop>
												)}
											</span>
											<WaveBars count={8} playing={isPlaying} />
										</button>

										<div className="island-bar-actions">
											<button
												type="button"
												className="island-mini-btn"
												aria-label={copy.prevTrack}
												title={copy.prevTrackTitle}
												onClick={handlePrev}
												disabled={apiUnavailable}
											>
												<SkipBack size={13} fill="currentColor" />
											</button>
											<button
												type="button"
												className="island-play"
												aria-label={
													isPlaying ? copy.pauseMusic : copy.playMusic
												}
												onClick={togglePlay}
												disabled={apiUnavailable}
											>
												{isPlaying ? (
													<Pause size={15} fill="currentColor" />
												) : (
													<Play size={15} fill="currentColor" />
												)}
											</button>
											<button
												type="button"
												className="island-mini-btn"
												aria-label={copy.nextTrack}
												title={copy.nextTrackTitle}
												onClick={handleNext}
												disabled={apiUnavailable}
											>
												<SkipForward size={13} fill="currentColor" />
											</button>
										</div>
									</>
								) : isPlaying ? (
									<button
										type="button"
										className="island-open is-mini"
										ref={pillRef}
										aria-expanded={expanded}
										aria-label={copy.openPanel}
										onClick={handleOpenClick}
									>
										<WaveBars count={5} playing={true} />
									</button>
								) : (
									<button
										type="button"
										className="island-open is-compact"
										ref={pillRef}
										aria-expanded={expanded}
										aria-label={copy.openPanel}
										onClick={handleOpenClick}
									>
										<span className="island-compact-icon" aria-hidden="true">
											{audioFailed || (apiRequested && !isApiReady) ? (
												<Music size={12} />
											) : (
												<Play size={11} fill="currentColor" />
											)}
										</span>
										<span className="island-compact-label">
											{barStatusLabel}
										</span>
										<WaveBars count={5} playing={false} />
									</button>
								)}
							</motion.div>
						) : (
							<motion.div
								key="preview"
								layout="position"
								className="island-preview"
								data-lenis-prevent
								initial={
									reduce
										? false
										: { opacity: 0, scale: 0.97, filter: "blur(4px)" }
								}
								animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
								exit={
									reduce
										? undefined
										: { opacity: 0, scale: 0.97, filter: "blur(4px)" }
								}
								transition={{ duration: reduce ? 0 : 0.24, ease: EASE }}
							>
								<AnimatePresence mode="sync" initial={false}>
									{failedThumbId !== currentTrack.id && (
										<motion.img
											key={currentTrack.id}
											className="island-backdrop-img"
											src={thumbnailUrl}
											alt=""
											initial={reduce ? false : { opacity: 0 }}
											animate={{ opacity: 1 }}
											exit={reduce ? undefined : { opacity: 0 }}
											transition={{ duration: reduce ? 0 : 0.6, ease: EASE }}
											onError={() => setFailedThumbId(currentTrack.id)}
										/>
									)}
								</AnimatePresence>
								<div className="island-backdrop-scrim" aria-hidden="true" />

								<div className="island-preview-inner">
									<div className="island-preview-top">
										<div className="island-source">
											<span className="mono">
												{String(currentIndex + 1).padStart(2, "0")} /{" "}
												{String(tracks.length).padStart(2, "0")}
											</span>
											<span className="island-source-state">
												{apiFailed
													? copy.audioUnavailable
													: playerError
														? copy.failedToPlay
														: apiRequested && !isApiReady
															? copy.loadingShort
															: isPlaying
																? copy.playing
																: copy.paused}
											</span>
										</div>

										<div className="island-top-actions">
											{audioFailed && (
												<button
													className="island-top-btn"
													type="button"
													aria-label={copy.retryAudio}
													title={copy.retryAudio}
													onClick={retryAudio}
												>
													<RotateCw size={15} />
												</button>
											)}
											<button
												type="button"
												className="island-top-btn"
												aria-expanded={showPlaylist}
												aria-pressed={showPlaylist}
												aria-label={
													showPlaylist ? copy.hidePlaylist : copy.showPlaylist
												}
												onClick={() => setShowPlaylist((value) => !value)}
											>
												<ListMusic size={17} />
											</button>
											<button
												type="button"
												className="island-top-btn"
												aria-label={copy.closePanel}
												onClick={() => closePreview(true)}
											>
												<X size={16} />
											</button>
										</div>
									</div>

									<div className="island-preview-track">
										{renderAvatar(true)}
										<div className="island-track-meta">
											<div className="island-track-name">
												<TextLoop
													activeIndex={currentIndex}
													trigger={false}
													mode="popLayout"
													variants={TRACK_SLIDE_LEFT_VARIANTS}
													transition={{
														duration: reduce ? 0 : 0.34,
														ease: EASE,
													}}
													className="block w-full overflow-hidden"
												>
													{tracks.map((track) => (
														<span key={track.id} className="block truncate">
															{renderTextWithJa(track.title)}
														</span>
													))}
												</TextLoop>
											</div>
											<div className="island-track-author">
												<TextLoop
													activeIndex={currentIndex}
													trigger={false}
													mode="popLayout"
													variants={TRACK_SLIDE_LEFT_VARIANTS}
													transition={{
														duration: reduce ? 0 : 0.38,
														ease: EASE,
													}}
													className="block w-full overflow-hidden"
												>
													{tracks.map((track) => (
														<span key={track.id} className="block truncate">
															{renderTextWithJa(track.artist)}
														</span>
													))}
												</TextLoop>
											</div>
										</div>
										<a
											className="island-ext-link"
											href={`https://www.youtube.com/watch?v=${currentTrack.id}`}
											target="_blank"
											rel="noopener noreferrer"
											aria-label={copy.openOnYoutube}
										>
											<ExternalLink size={15} />
										</a>
									</div>

									<div className="island-scrub">
										<input
											ref={seekInputRef}
											type="range"
											min={0}
											max={duration || 100}
											step={0.1}
											value={currentTime}
											aria-label={copy.seekPosition}
											aria-valuetext={copy.seekValueText(
												formatTime(currentTime),
												formatTime(duration),
											)}
											disabled={playerNotReady}
											onPointerDown={startSeek}
											onMouseDown={startSeek}
											onTouchStart={startSeek}
											onChange={handleSeekChange}
											onPointerUp={(event) =>
												commitSeek(event.currentTarget.value)
											}
											onMouseUp={(event) =>
												commitSeek(event.currentTarget.value)
											}
											onTouchEnd={(event) =>
												commitSeek(event.currentTarget.value)
											}
											onPointerCancel={() => commitSeek()}
											onBlur={() => commitSeek()}
										/>
										<div className="island-wave-track" aria-hidden="true">
											<div className="island-wave-base" />
											<div className="island-wave-fill">
												<svg
													aria-hidden="true"
													viewBox="0 0 240 26"
													preserveAspectRatio="none"
													className="island-wave-svg"
												>
													<defs>
														<linearGradient
															id="island-wave-grad"
															x1="0%"
															y1="0%"
															x2="100%"
															y2="0%"
														>
															<stop
																offset="0%"
																stopColor={`rgb(${palette[0]})`}
																style={{ transition: "stop-color 800ms ease" }}
															/>
															<stop
																offset="55%"
																stopColor={`rgb(${palette[2]})`}
																style={{ transition: "stop-color 800ms ease" }}
															/>
															<stop
																offset="100%"
																stopColor={`rgb(${palette[1]})`}
																style={{ transition: "stop-color 800ms ease" }}
															/>
														</linearGradient>
													</defs>
													<path
														d="M0 24 C22 24, 34 11, 56 11 C78 11, 90 22, 114 14 C138 6, 152 2, 176 9 C198 16, 214 23, 240 23 L240 26 L0 26 Z"
														fill="url(#island-wave-grad)"
													/>
												</svg>
												<span className="island-wave-line" />
											</div>
											<span className="island-wave-thumb" />
										</div>
										<div className="mono island-times">
											<span>{formatTime(currentTime)}</span>
											<span>
												{isBuffering ? copy.loadingShort : formatTime(duration)}
											</span>
										</div>
									</div>

									<div className="island-controls">
										<button
											type="button"
											aria-label={
												isShuffle ? copy.disableShuffle : copy.enableShuffle
											}
											aria-pressed={isShuffle}
											disabled={apiUnavailable}
											onClick={() => setIsShuffle(!isShuffle)}
										>
											<Shuffle size={16} />
										</button>
										<button
											type="button"
											aria-label={copy.prevTrack}
											title={copy.prevTrackTitle}
											disabled={apiUnavailable}
											onClick={handlePrev}
										>
											<SkipBack size={18} fill="currentColor" />
										</button>
										<button
											type="button"
											className="island-control-main"
											aria-label={isPlaying ? copy.pauseMusic : copy.playMusic}
											onClick={togglePlay}
											disabled={apiUnavailable}
										>
											{isPlaying ? (
												<Pause size={19} fill="currentColor" />
											) : (
												<Play size={19} fill="currentColor" />
											)}
										</button>
										<button
											type="button"
											aria-label={copy.nextTrack}
											title={copy.nextTrackTitle}
											disabled={apiUnavailable}
											onClick={handleNext}
										>
											<SkipForward size={18} fill="currentColor" />
										</button>
										<button
											type="button"
											aria-label={
												isLoop ? copy.disableRepeat : copy.repeatTrack
											}
											aria-pressed={isLoop}
											disabled={apiUnavailable}
											onClick={() => setIsLoop(!isLoop)}
										>
											<Repeat size={16} />
										</button>
									</div>

									<AnimatePresence initial={false}>
										{showPlaylist && (
											<motion.div
												key="drawer"
												layout
												className="island-drawer"
												initial={
													reduce ? false : { opacity: 0, height: 0, y: -6 }
												}
												animate={{ opacity: 1, height: "auto", y: 0 }}
												exit={
													reduce ? undefined : { opacity: 0, height: 0, y: -6 }
												}
												transition={{
													duration: reduce ? 0 : 0.34,
													ease: EASE,
												}}
											>
												<div className="island-volume">
													<button
														type="button"
														aria-label={isMuted ? copy.unmute : copy.mute}
														disabled={playerNotReady}
														onClick={toggleMute}
													>
														{isMuted || volume === 0 ? (
															<VolumeX size={16} />
														) : (
															<Volume2 size={16} />
														)}
													</button>
													<input
														type="range"
														min={0}
														max={100}
														value={isMuted ? 0 : volume}
														onChange={handleVolumeChange}
														aria-label={copy.volumeAudio}
														aria-valuetext={`${isMuted ? 0 : volume}%`}
														disabled={playerNotReady}
													/>
													<span className="mono">{isMuted ? 0 : volume}%</span>
												</div>

												<PlaylistDrawer
													tracks={tracks}
													currentIndex={currentIndex}
													isPlaying={isPlaying}
													onSelectTrack={handleSelectTrack}
													playlistScrollRef={playlistScrollRef}
													scrollPlaylist={scrollPlaylist}
													disabled={apiUnavailable}
													copy={copy}
												/>
											</motion.div>
										)}
									</AnimatePresence>
								</div>
							</motion.div>
						)}
					</AnimatePresence>
				</motion.div>
			</LayoutGroup>
		</div>
	);
}

interface PlaylistDrawerProps {
	tracks: Track[];
	currentIndex: number;
	isPlaying: boolean;
	onSelectTrack: (idx: number) => void;
	playlistScrollRef: React.RefObject<HTMLDivElement | null>;
	scrollPlaylist: (dir: "up" | "down") => void;
	disabled: boolean;
	copy: MusicPlayerCopy;
}

const PlaylistDrawer = memo(function PlaylistDrawer({
	tracks,
	currentIndex,
	isPlaying,
	onSelectTrack,
	playlistScrollRef,
	scrollPlaylist,
	disabled,
	copy,
}: PlaylistDrawerProps) {
	const trackRef = useRef<HTMLDivElement>(null);
	const [scrollState, setScrollState] = useState({
		hasOverflow: false,
		thumbHeightPct: 100,
		thumbTopPct: 0,
	});

	const syncScrollbar = useCallback(() => {
		const el = playlistScrollRef.current;
		if (!el) return;
		const { scrollTop, scrollHeight, clientHeight } = el;
		if (scrollHeight <= clientHeight + 1) {
			setScrollState({
				hasOverflow: false,
				thumbHeightPct: 100,
				thumbTopPct: 0,
			});
			return;
		}
		const thumbHeightPct = Math.max(18, (clientHeight / scrollHeight) * 100);
		const maxScroll = scrollHeight - clientHeight;
		const ratio = maxScroll > 0 ? scrollTop / maxScroll : 0;
		const thumbTopPct = ratio * (100 - thumbHeightPct);
		setScrollState({
			hasOverflow: true,
			thumbHeightPct,
			thumbTopPct,
		});
	}, [playlistScrollRef]);

	useEffect(() => {
		const rafId = window.requestAnimationFrame(syncScrollbar);
		const el = playlistScrollRef.current;
		if (!el) return () => window.cancelAnimationFrame(rafId);
		const resizeObserver =
			typeof ResizeObserver !== "undefined"
				? new ResizeObserver(syncScrollbar)
				: null;
		resizeObserver?.observe(el);
		const mutationObserver =
			typeof MutationObserver !== "undefined"
				? new MutationObserver(syncScrollbar)
				: null;
		mutationObserver?.observe(el, { childList: true });
		return () => {
			window.cancelAnimationFrame(rafId);
			resizeObserver?.disconnect();
			mutationObserver?.disconnect();
		};
	}, [syncScrollbar, playlistScrollRef]);

	const handleRailPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
		const el = playlistScrollRef.current;
		const rail = trackRef.current;
		if (!el || !rail) return;
		event.preventDefault();
		const scrollToPointer = (clientY: number) => {
			const rect = rail.getBoundingClientRect();
			const ratio = Math.min(
				1,
				Math.max(0, (clientY - rect.top) / Math.max(1, rect.height)),
			);
			el.scrollTop = ratio * (el.scrollHeight - el.clientHeight);
		};
		scrollToPointer(event.clientY);
		const onMove = (moveEvent: PointerEvent) =>
			scrollToPointer(moveEvent.clientY);
		const onUp = () => {
			window.removeEventListener("pointermove", onMove);
			window.removeEventListener("pointerup", onUp);
			window.removeEventListener("pointercancel", onUp);
		};
		window.addEventListener("pointermove", onMove);
		window.addEventListener("pointerup", onUp);
		window.addEventListener("pointercancel", onUp);
	};

	return (
		<div className="island-playlist">
			<div className="island-playlist-head mono">
				<span>{copy.playlistTitle(tracks.length)}</span>
				<div>
					<button
						type="button"
						aria-label={copy.scrollUp}
						disabled={disabled}
						onClick={() => scrollPlaylist("up")}
					>
						<ChevronUp size={16} />
					</button>
					<button
						type="button"
						aria-label={copy.scrollDown}
						disabled={disabled}
						onClick={() => scrollPlaylist("down")}
					>
						<ChevronDown size={16} />
					</button>
				</div>
			</div>
			<div className="island-list-wrap">
				<div
					ref={playlistScrollRef}
					data-lenis-prevent
					className="island-list"
					onScroll={syncScrollbar}
				>
					{tracks.map((track, idx) => {
						const isCurrent = idx === currentIndex;
						return (
							<button
								type="button"
								key={track.id}
								disabled={disabled}
								onClick={() => onSelectTrack(idx)}
								aria-current={isCurrent ? "true" : undefined}
							>
								<span className="mono">{String(idx + 1).padStart(2, "0")}</span>
								<span className="island-list-text">
									<span>{renderTextWithJa(track.title)}</span>
									<span>{renderTextWithJa(track.artist)}</span>
								</span>
								{isCurrent && isPlaying && (
									<WaveBars count={5} playing={true} />
								)}
							</button>
						);
					})}
				</div>
				{scrollState.hasOverflow && (
					<div
						ref={trackRef}
						className="island-scrollbar"
						aria-hidden="true"
						onPointerDown={handleRailPointerDown}
					>
						<span
							className="island-scrollbar-thumb"
							style={{
								height: `${scrollState.thumbHeightPct}%`,
								top: `${scrollState.thumbTopPct}%`,
							}}
						/>
					</div>
				)}
			</div>
		</div>
	);
});
