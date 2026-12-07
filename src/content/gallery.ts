import type { Localized } from "./copy.ts";

export type GalleryType = "doc" | "cert" | "proj";

export interface GalleryItem {
	type: GalleryType;
	title: Localized;
	description: Localized;
	link?: string;
	placeholder: true;
}

export const GALLERY: GalleryItem[] = [
	{
		type: "doc",
		title: {
			id: "Kelas Industri Crocodic",
			en: "Crocodic Industry Class",
			ja: "Crocodic 産業クラス",
		},
		description: {
			id: "Dokumentasi kegiatan Kelas Industri dan magang di Crocodic Tembalang.",
			en: "Photos from the Industry Class and internship at Crocodic Tembalang.",
			ja: "Crocodic Tembalangでの産業クラスとインターンの記録写真。",
		},
		link: "https://crocodic.com",
		placeholder: true,
	},
	{
		type: "cert",
		title: {
			id: "Juara 3 LKS",
			en: "3rd Place, LKS",
			ja: "LKS 3位",
		},
		description: {
			id: "Sertifikat Juara 3 LKS yang diraih di SMKN 8 Semarang.",
			en: "Certificate for 3rd place at LKS, held at SMKN 8 Semarang.",
			ja: "SMKN 8 Semarangで開催されたLKS 3位の賞状。",
		},
		placeholder: true,
	},
	{
		type: "proj",
		title: {
			id: "andra-portfolio",
			en: "andra-portfolio",
			ja: "andra-portfolio",
		},
		description: {
			id: "Tangkapan layar situs portfolio ini, dibangun dengan TanStack Start dan Motion.",
			en: "Screenshot of this portfolio, built with TanStack Start and Motion.",
			ja: "TanStack StartとMotionで作ったこのポートフォリオのスクリーンショット。",
		},
		link: "https://andrazero121.vercel.app",
		placeholder: true,
	},
	{
		type: "cert",
		title: {
			id: "Bank Jateng Syariah",
			en: "Bank Jateng Syariah",
			ja: "Bank Jateng Syariah",
		},
		description: {
			id: "Piagam penghargaan dari Bank Jateng Syariah pada masa Kelas Industri.",
			en: "Certificate of appreciation from Bank Jateng Syariah during the Industry Class.",
			ja: "産業クラス期間中にBank Jateng Syariahから授与された表彰状。",
		},
		placeholder: true,
	},
	{
		type: "doc",
		title: {
			id: "Foto profil",
			en: "Profile photo",
			ja: "プロフィール写真",
		},
		description: {
			id: "Dokumentasi pribadi.",
			en: "Personal documentation.",
			ja: "個人の記録写真。",
		},
		placeholder: true,
	},
	{
		type: "proj",
		title: {
			id: "nova.js",
			en: "nova.js",
			ja: "nova.js",
		},
		description: {
			id: "Halaman dokumentasi dan landing page framework nova.js.",
			en: "Documentation and landing page for the nova.js framework.",
			ja: "nova.jsフレームワークのドキュメントとランディングページ。",
		},
		link: "https://untrustnova.github.io/novaweb",
		placeholder: true,
	},
	{
		type: "cert",
		title: {
			id: "Lulusan Terbaik",
			en: "Best Graduate",
			ja: "首席卒業",
		},
		description: {
			id: "Penghargaan lulusan terbaik SMK Palapa Semarang tahun 2026.",
			en: "Best Graduate award from SMK Palapa Semarang, 2026.",
			ja: "2026年、SMK Palapa Semarangの首席卒業の表彰。",
		},
		link: "https://smkpalapasemarang.sch.id",
		placeholder: true,
	},
	{
		type: "proj",
		title: {
			id: "zarman-creative",
			en: "zarman-creative",
			ja: "zarman-creative",
		},
		description: {
			id: "Showcase interaktif yang kubuat dengan React dan Motion.",
			en: "Interactive showcase I built with React and Motion.",
			ja: "ReactとMotionで制作したインタラクティブなショーケース。",
		},
		link: "https://zarman-creative.vercel.app",
		placeholder: true,
	},
];
