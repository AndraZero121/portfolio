export type Locale = "id" | "en" | "ja";
export type Localized = Record<Locale, string>;

export interface Copy {
	hello: string;
	role: string;
	lead: string;
	dl: string;
	dlj: string;
	hub: string;
	hubj: string;
	ab_ix: string;
	ab_h: string;
	ab_h3: string;
	ab_p1: string;
	ab_p2: string;
	ab_p3: string;
	f1: string;
	f2: string;
	f3: string;
	f4: string;
	f5: string;
	ab_btn: string;
	ab_btnj: string;
	ex_ix: string;
	ex_h: string;
	ex_btn: string;
	ex_btnj: string;
	wk_ix: string;
	wk_h: string;
	all: string;
	byAndra: string;
	byNova: string;
	sk_ix: string;
	sk_h: string;
	tools: string;
	sk_cat: Localized;
	sk_cat_j: Localized;
	gl_ix: string;
	gl_h: string;
	gl_note: string;
	ty_doc: string;
	ty_cert: string;
	ty_proj: string;
	ct_ix: string;
	ct_h: string;
	cp: string;
	cpj: string;
	cp_ok: string;
	mo: string;
	cl: string;
	pv: string;
	nx: string;
	lg: string;
}

export const COPY: Record<Locale, Copy> = {
	id: {
		hello: "Salam kenal,",
		role: "The night is still young, take your time to relax, and always be happy even your problem is hard.",
		lead: "<b>Backend Developer &amp; DevOps Engineer</b> yang merancang arsitektur sistem bersih, API skalabel, dan infrastruktur web berperforma tinggi dengan <b>Go, TypeScript, Laravel, Rust, PostgreSQL, serta Docker</b>. Lulusan terbaik <b>SMK Palapa Semarang</b> sekaligus Founder di <b>Novarsity Digital Indonesia</b>.",
		dl: "Download CV",
		dlj: "/ 履歴書",
		hub: "Hubungi Saya",
		hubj: "/ 連絡",
		ab_ix: "02 · Tentang",
		ab_h: "Tentang saya",
		ab_h3: "Hi, my name is <em>Andra.</em>",
		ab_p1:
			"Namaku <b>Diandra Anursa Syabandira</b>, biasa dipanggil <b>Andra</b>. Di dunia online dan sosmed mereka mengenalku sebagai <b>AndraZero121</b>. Aku seorang programmer di bidang website, khususnya <b>Backend Developer</b>, dan sedang mendalami <b>Infra dan DevOps</b> dengan lebih baik.",
		ab_p2:
			'Aku lulusan <a class="u" href="https://smkpalapasemarang.sch.id" target="_blank" rel="noopener noreferrer">SMK Palapa Semarang</a>. Minatku pada Hardware dan Software itulah yang membuatku menjadi seorang developer.',
		ab_p3:
			'Aku juga Founder di <a class="u" href="https://github.com/untrustnova" target="_blank" rel="noopener noreferrer">Novarsity Digital Indonesia</a>, tempatku menjabat sebagai Backend Developer sekaligus DevOps.',
		f1: "Nama",
		f2: "Handle",
		f3: "Fokus",
		f4: "Pendidikan Terakhir",
		f5: "Founder",
		ab_btn: "Lihat perjalananku",
		ab_btnj: "/ 詳細を見る",
		ex_ix: "03 · Perjalanan",
		ex_h: "Perjalanan",
		ex_btn: "Lihat resume",
		ex_btnj: "/ 職務経歴書",
		wk_ix: "04 · Karya Pilihan",
		wk_h: "Karya Pilihan & Open Source",
		all: "Semua",
		byAndra: "AndraZero121",
		byNova: "untrustnova",
		sk_ix: "05 · Tech Stack",
		sk_h: "Tools yang kupakai",
		tools: "tools",
		sk_cat: {
			id: "Bahasa Pemrograman & Frameworks",
			en: "Programming Languages & Frameworks",
			ja: "言語とフレームワーク",
		},
		sk_cat_j: {
			id: "プログラミング言語とフレームワーク",
			en: "プログラミング言語とフレームワーク",
			ja: "Programming Languages & Frameworks",
		},
		gl_ix: "06 · Galeri",
		gl_h: "Sertifikat & Penghargaan",
		gl_note: "Sertifikat & piagam · klik untuk membuka gambar",
		ty_doc: "Dokumentasi",
		ty_cert: "Sertifikat",
		ty_proj: "Project",
		ct_ix: "07 · Kontak",
		ct_h: "Mari bicara.",
		cp: "Salin email",
		cpj: "/ コピー",
		cp_ok: "Tersalin",
		mo: "Buka link",
		cl: "Tutup",
		pv: "Sebelumnya",
		nx: "Berikutnya",
		lg: "Bahasa",
	},
	en: {
		hello: "Meet me,",
		role: "The night is still young, take your time to relax, and always be happy even your problem is hard.",
		lead: "<b>Backend Developer &amp; DevOps Engineer</b> building clean system architecture, scalable APIs, and reliable web infrastructure with <b>Go, TypeScript, Laravel, Rust, PostgreSQL, and Docker</b>. Best Graduate of <b>SMK Palapa Semarang</b> and Founder of <b>Novarsity Digital Indonesia</b>.",
		dl: "Download CV",
		dlj: "/ 履歴書",
		hub: "Contact Me",
		hubj: "/ 連絡",
		ab_ix: "02 · About",
		ab_h: "About Me",
		ab_h3: "Hi, my name is <em>Andra.</em>",
		ab_p1:
			"My name is <b>Diandra Anursa Syabandira</b>, but people call me <b>Andra</b>. In online, you may know me as <b>AndraZero121</b>. I am a website programmer, specifically a <b>Backend Developer</b>, and I am studying <b>Infra and DevOps</b> more deeply.",
		ab_p2:
			'I graduated from <a class="u" href="https://smkpalapasemarang.sch.id" target="_blank" rel="noopener noreferrer">SMK Palapa Semarang</a>. My interest in both hardware and software is what made me a developer.',
		ab_p3:
			'I am also the Founder of <a class="u" href="https://github.com/untrustnova" target="_blank" rel="noopener noreferrer">Novarsity Digital Indonesia</a>, where I serve as Backend Developer and DevOps.',
		f1: "Name",
		f2: "Handle",
		f3: "Focus",
		f4: "Last Education",
		f5: "Founder",
		ab_btn: "See my journey",
		ab_btnj: "/ 詳細を見る",
		ex_ix: "03 · Experience",
		ex_h: "Journey",
		ex_btn: "See my resume",
		ex_btnj: "/ 職務経歴書",
		wk_ix: "04 · Featured Works",
		wk_h: "Selected Works & Open Source",
		all: "All",
		byAndra: "AndraZero121",
		byNova: "untrustnova",
		sk_ix: "05 · Tech Stack",
		sk_h: "Tools I Use",
		tools: "tools",
		sk_cat: {
			id: "Programming Languages & Frameworks",
			en: "Programming Languages & Frameworks",
			ja: "言語とフレームワーク",
		},
		sk_cat_j: {
			id: "プログラミング言語とフレームワーク",
			en: "プログラミング言語とフレームワーク",
			ja: "Programming Languages & Frameworks",
		},
		gl_ix: "06 · Gallery",
		gl_h: "Certificate and Award",
		gl_note: "Certificates & awards · click to open the image",
		ty_doc: "Documentation",
		ty_cert: "Certificate",
		ty_proj: "Project",
		ct_ix: "07 · Contact",
		ct_h: "Let's talk.",
		cp: "Copy email",
		cpj: "/ コピー",
		cp_ok: "Copied",
		mo: "Open link",
		cl: "Close",
		pv: "Previous",
		nx: "Next",
		lg: "Language",
	},
	ja: {
		hello: "",
		role: "The night is still young, take your time to relax, and always be happy even your problem is hard.",
		lead: "<b>Go・TypeScript・Laravel・Rust・PostgreSQL・Docker</b> を軸に、クリーンなシステム設計と高速なAPI、信頼性の高いWebインフラを構築する <b>バックエンド開発者 &amp; DevOpsエンジニア</b>。<b>SMK Palapa Semarang</b> 首席卒業生であり、<b>Novarsity Digital Indonesia</b> の創設者です。",
		dl: "履歴書をダウンロード",
		dlj: "/ CV",
		hub: "お問い合わせ",
		hubj: "/ Contact",
		ab_ix: "02 · 概要",
		ab_h: "私について",
		ab_h3: "はじめまして、<em>Andra</em>です。",
		ab_p1:
			"<b>Diandra Anursa Syabandira</b>、通称<b>Andra</b>です。ネット上では<b>AndraZero121</b>という名前で知られています。Webプログラマーとして、特に<b>バックエンド開発</b>を専門にしており、<b>インフラとDevOps</b>もより深く学んでいます。",
		ab_p2:
			'<a class="u" href="https://smkpalapasemarang.sch.id" target="_blank" rel="noopener noreferrer">SMK Palapa Semarang</a>を卒業しました。ハードウェアとソフトウェアへの興味が、私を開発者にしてくれました。',
		ab_p3:
			'<a class="u" href="https://github.com/untrustnova" target="_blank" rel="noopener noreferrer">Novarsity Digital Indonesia</a>の創設者でもあり、バックエンド開発者とDevOpsを兼任しています。',
		f1: "名前",
		f2: "ハンドル",
		f3: "専門",
		f4: "最終学歴",
		f5: "創設者",
		ab_btn: "歩みを見る",
		ab_btnj: "/ Journey",
		ex_ix: "03 · 経歴",
		ex_h: "歩み",
		ex_btn: "職務経歴書を見る",
		ex_btnj: "/ Resume",
		wk_ix: "04 · 実績",
		wk_h: "厳選した制作物とオープンソース",
		all: "すべて",
		byAndra: "AndraZero121",
		byNova: "untrustnova",
		sk_ix: "05 · 技術",
		sk_h: "使っているツール",
		tools: "個のツール",
		sk_cat: {
			id: "言語とフレームワーク",
			en: "Programming Languages & Frameworks",
			ja: "言語とフレームワーク",
		},
		sk_cat_j: {
			id: "Programming Languages & Frameworks",
			en: "プログラミング言語とフレームワーク",
			ja: "Programming Languages & Frameworks",
		},
		gl_ix: "06 · ギャラリー",
		gl_h: "証明書・表彰",
		gl_note: "証明書・表彰 · クリックで画像を開く",
		ty_doc: "記録",
		ty_cert: "証明書",
		ty_proj: "プロジェクト",
		ct_ix: "07 · 連絡",
		ct_h: "お話ししましょう。",
		cp: "メールをコピー",
		cpj: "/ Copy",
		cp_ok: "コピーしました",
		mo: "リンクを開く",
		cl: "閉じる",
		pv: "前へ",
		nx: "次へ",
		lg: "言語",
	},
};

export const copyFor = (locale: Locale): Copy => COPY[locale] ?? COPY.id;
