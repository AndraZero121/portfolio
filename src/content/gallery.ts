import type { Localized } from "./copy.ts";

export type GalleryType = "doc" | "cert" | "proj";

export interface GalleryImage {
	src: string;
	width: number;
	height: number;
}

export interface GalleryItem {
	type: GalleryType;
	year: number;
	title: Localized;
	description: Localized;
	link?: string;
	image?: GalleryImage;
	placeholder: true;
}

export const GALLERY: GalleryItem[] = [
	{
		type: "doc",
		year: 2025,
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
		year: 2024,
		title: {
			id: "Juara 3 LKS",
			en: "3rd Place, LKS",
			ja: "LKS 3位",
		},
		description: {
			id: "Sertifikat Juara 3 LKS Web Technologies tingkat Kota Semarang dari MKKS SMK Kota Semarang, 30 November 2024.",
			en: "Certificate for 3rd place in Web Technologies at LKS, awarded by MKKS SMK Kota Semarang on 30 November 2024.",
			ja: "2024年11月30日、MKKS SMK Kota Semarangから授与されたLKS Web Technologies 3位の賞状。",
		},
		image: {
			src: "/sertifikatlksjuara3.jpg",
			width: 1243,
			height: 559,
		},
		placeholder: true,
	},
	{
		type: "proj",
		year: 2026,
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
		year: 2025,
		title: {
			id: "Bank Jateng Syariah",
			en: "Bank Jateng Syariah",
			ja: "Bank Jateng Syariah",
		},
		description: {
			id: "Piagam penghargaan peserta Lomba Web Design and Development tingkat SMA/SMK sederajat dalam Milead ke-17 Bank Jateng Syariah, Semarang, 16 Juli 2025.",
			en: "Certificate of participation in the Web Design and Development competition for SMA/SMK students at the 17th Milead of Bank Jateng Syariah, Semarang, 16 July 2025.",
			ja: "2025年7月16日、セマランで開催されたBank Jateng Syariah第17回MileadのWebデザイン・開発コンテスト（SMA/SMK相当）参加証。",
		},
		image: {
			src: "/piagambankjateng.jpg",
			width: 1243,
			height: 559,
		},
		placeholder: true,
	},
	{
		type: "doc",
		year: 2026,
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
		image: {
			src: "/aznew.jpg",
			width: 648,
			height: 621,
		},
		placeholder: true,
	},
	{
		type: "proj",
		year: 2026,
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
		year: 2026,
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
		year: 2026,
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
	{
		type: "cert",
		year: 2026,
		title: {
			id: "Sertifikat Kelulusan Kelas Industri",
			en: "Industry Class Completion Certificate",
			ja: "産業クラス修了証",
		},
		description: {
			id: "Sertifikat kelulusan Kelas Web Backend Level Advance Crocodic Academy yang diberikan kepada Diandra Anursa Syabandira dari SMK Palapa Semarang, 2026.",
			en: "Completion certificate for the Advanced Web Backend Class at Crocodic Academy, awarded to Diandra Anursa Syabandira of SMK Palapa Semarang in 2026.",
			ja: "2026年、SMK Palapa SemarangのDiandra Anursa Syabandiraへ授与されたCrocodic Academy Webバックエンド上級クラス修了証。",
		},
		image: {
			src: "/kelasindustri.webp",
			width: 3510,
			height: 2482,
		},
		placeholder: true,
	},
	{
		type: "cert",
		year: 2025,
		title: {
			id: "Sertifikat Magang Crocodic",
			en: "Crocodic Internship Certificate",
			ja: "Crocodicインターン証明書",
		},
		description: {
			id: "Sertifikat praktik kerja lapangan sebagai Engineer Website di Crocodic, PT Taman Media Indonesia, selama lima bulan pada 2025.",
			en: "Certificate of internship as a Website Engineer at Crocodic, PT Taman Media Indonesia, for five months in 2025.",
			ja: "2025年にCrocodic（PT Taman Media Indonesia）でWebエンジニアとして5か月間インターンした証明書。",
		},
		image: {
			src: "/Diandra-Sertifikat Magang 2025.webp",
			width: 3504,
			height: 2479,
		},
		placeholder: true,
	},
	{
		type: "cert",
		year: 2026,
		title: {
			id: "Member Resmi IMPHNEN",
			en: "Official IMPHNEN Member",
			ja: "IMPHNEN正式メンバー",
		},
		description: {
			id: "Sertifikat member resmi komunitas IMPHNEN Jawa Tengah atas nama AndraZero121, bergabung 14 November 2026.",
			en: "Official member certificate of the IMPHNEN community in Central Java for AndraZero121, joined 14 November 2026.",
			ja: "2026年11月14日に加入したAndraZero121のIMPHNEN中央ジャワコミュニティ正式メンバー証明書。",
		},
		image: {
			src: "/sertifikatimphenen.jpeg",
			width: 2480,
			height: 1754,
		},
		placeholder: true,
	},
];
