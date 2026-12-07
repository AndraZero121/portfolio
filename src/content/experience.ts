import type { Localized } from "./copy.ts";

export interface Experience {
	year: Localized;
	title: Localized;
	org: string;
	marker: string;
	description: Localized;
	current?: boolean;
}

const SMPN =
	'<a class="u" href="https://smpn35.semarangkota.go.id/" target="_blank" rel="noopener noreferrer">SMPN 35 Semarang</a>';
const SMK =
	'<a class="u" href="https://smkpalapasemarang.sch.id" target="_blank" rel="noopener noreferrer">SMK Palapa Semarang</a>';
const CROCODIC =
	'<a class="u" href="https://crocodic.com" target="_blank" rel="noopener noreferrer">Crocodic</a>';
const NOVA =
	'<a class="u" href="https://github.com/untrustnova" target="_blank" rel="noopener noreferrer">Novarsity Digital Indonesia</a>';

export const EXPERIENCE: Experience[] = [
	{
		year: { id: "2022 - 2023", en: "2022 - 2023", ja: "2022 - 2023" },
		title: {
			id: "First Code & Web",
			en: "First Code & Web",
			ja: "初めてのコードとWeb",
		},
		org: "SMPN 35 Semarang",
		marker: "35",
		description: {
			id: `Mulai koding pertama membuat landing page dengan <b>HTML, CSS, dan JavaScript</b> saat masih bersekolah di ${SMPN}.`,
			en: `Wrote my first code, a landing page in <b>HTML, CSS, and JavaScript</b>, while still a student at ${SMPN}.`,
			ja: `${SMPN}に在学中、<b>HTML・CSS・JavaScript</b>で初めてランディングページを作り、コーディングを始めました。`,
		},
	},
	{
		year: { id: "2024", en: "2024", ja: "2024" },
		title: {
			id: "SMK Palapa & Juara 3 LKS",
			en: "SMK Palapa & 3rd Place LKS",
			ja: "SMK Palapa と LKS 3位",
		},
		org: "SMK Palapa Semarang",
		marker: "PLP",
		description: {
			id: `Masuk jurusan RPL di ${SMK}, mendalami dasar pemrograman, <b>PHP &amp; Laravel</b>, serta meraih <b>Juara 3 LKS</b> di SMKN 8 Semarang.`,
			en: `Joined the Software Engineering (RPL) program at ${SMK}, learned programming fundamentals and <b>PHP &amp; Laravel</b>, and won <b>3rd place at LKS</b> at SMKN 8 Semarang.`,
			ja: `${SMK}のRPL（ソフトウェア工学）科に入学。プログラミングの基礎と<b>PHP・Laravel</b>を学び、SMKN 8 Semarangで開催されたLKSで<b>3位</b>を獲得しました。`,
		},
	},
	{
		year: { id: "2025", en: "2025", ja: "2025" },
		title: {
			id: "Crocodic & Novarsity",
			en: "Crocodic & Novarsity",
			ja: "Crocodic と Novarsity",
		},
		org: "Crocodic Studio",
		marker: "CRD",
		description: {
			id: `Kelas Industri &amp; magang di ${CROCODIC} Tembalang, raih piagam <b>Bank Jateng Syariah</b>, inisiasi Untrustnova, hingga mendirikan ${NOVA}.`,
			en: `Industry Class and internship at ${CROCODIC} Tembalang, earned a certificate from <b>Bank Jateng Syariah</b>, started Untrustnova, and went on to found ${NOVA}.`,
			ja: `${CROCODIC} Tembalangで産業クラスとインターンに参加し、<b>Bank Jateng Syariah</b>の表彰状を獲得。Untrustnovaを立ち上げ、のちに${NOVA}を創設しました。`,
		},
	},
	{
		year: { id: "2026", en: "2026", ja: "2026" },
		title: {
			id: "Lulusan Terbaik & Evaluasi",
			en: "Best Graduate & Reflections",
			ja: "首席卒業と振り返り",
		},
		org: "SMK Palapa Semarang",
		marker: "PLP",
		description: {
			id: `Lulus sebagai <b>Lulusan Terbaik</b> dari SMK Palapa Semarang &amp; Kelas Industri Crocodic, serta memetik banyak evaluasi dari ajang <b>LKS Terakhir</b>.`,
			en: `Graduated as <b>Best Graduate</b> of SMK Palapa Semarang and the Crocodic Industry Class, and took away many lessons from my <b>final LKS</b>.`,
			ja: `SMK Palapa Semarangを<b>首席</b>で卒業し、Crocodicの産業クラスも修了。最後の<b>LKS</b>からも多くの学びを得ました。`,
		},
	},
	{
		year: { id: "Kedepannya", en: "Next", ja: "これから" },
		title: {
			id: "Continuous Growth",
			en: "Continuous Growth",
			ja: "成長し続ける",
		},
		org: "Novarsity Digital Indonesia",
		marker: "NDI",
		description: {
			id: `<i>“I hope that I will become a better person next time :3”</i> bertekad terus berkembang sebagai <b>Backend Developer &amp; DevOps Engineer</b> di Novarsity Digital Indonesia.`,
			en: `<i>“I hope that I will become a better person next time :3”</i> committed to keep growing as a <b>Backend Developer &amp; DevOps Engineer</b> at Novarsity Digital Indonesia.`,
			ja: `<i>“I hope that I will become a better person next time :3”</i> Novarsity Digital Indonesiaで<b>バックエンド開発者・DevOpsエンジニア</b>として成長し続けることを目指しています。`,
		},
		current: true,
	},
];
