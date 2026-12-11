import {
	ArrowUpRight,
	Building2,
	Check,
	Clock,
	Code2,
	Copy,
	FileText,
	Mail,
	MapPin,
	Send,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import {
	siDiscord,
	siFacebook,
	siGithub,
	siInstagram,
	siX,
	siYoutube,
} from "simple-icons";
import Reveal from "#/components/motion/Reveal";
import SectionHeader from "#/components/sections/SectionHeader";
import { copyFor, type Locale } from "#/content/copy.ts";
import { EASE, reveal, stagger } from "#/lib/motion";
import { getLocale } from "#/paraglide/runtime";

const EMAIL_LOCAL = "diandraanursasyabandira";
const EMAIL_DOMAIN = "@proton.me";
const EMAIL = `${EMAIL_LOCAL}${EMAIL_DOMAIN}`;

interface SocialEntry {
	name: string;
	handle: string;
	url: string;
	iconPath: string;
	note: Record<Locale, string>;
}

const SOCIALS: ReadonlyArray<SocialEntry> = [
	{
		name: "GitHub",
		handle: "github.com/AndraZero121",
		url: "https://github.com/AndraZero121",
		iconPath: siGithub.path,
		note: {
			id: "Kode sumber, API & proyek open source",
			en: "Source code, APIs & open-source repos",
			ja: "ソースコード・API・OSSリポジトリ",
		},
	},
	{
		name: "Discord",
		handle: "@andrazero121",
		url: "https://discord.gg/4JXkh8uJJD",
		iconPath: siDiscord.path,
		note: {
			id: "Server komunitas & diskusi cepat",
			en: "Community server & quick chat",
			ja: "コミュニティサーバー・気軽な連絡",
		},
	},
	{
		name: "Instagram",
		handle: "@andrazero121",
		url: "https://instagram.com/andrazero121",
		iconPath: siInstagram.path,
		note: {
			id: "Pembaruan harian & aktivitas kreatif",
			en: "Daily snapshots & creative updates",
			ja: "日常や制作活動のアップデート",
		},
	},
	{
		name: "Facebook",
		handle: "Shiroyasha Kuroko",
		url: "https://facebook.com/profile.php?id=61596337176226",
		iconPath: siFacebook.path,
		note: {
			id: "Profil sosial & komunitas",
			en: "Social profile & community feed",
			ja: "SNSプロフィール・コミュニティ",
		},
	},
	{
		name: "X",
		handle: "Nova Hoshizora",
		url: "https://x.com/novarsitydigiind",
		iconPath: siX.path,
		note: {
			id: "Catatan singkat, teknologi & Novarsity",
			en: "Short notes, tech & Novarsity updates",
			ja: "技術メモ・Novarsity関連の発信",
		},
	},
	{
		name: "YouTube",
		handle: "@AndraZero121",
		url: "https://youtube.com/@AndraZero121",
		iconPath: siYoutube.path,
		note: {
			id: "Kanal video & dokumentasi",
			en: "Video channel & recordings",
			ja: "動画チャンネル・記録アーカイブ",
		},
	},
];

interface ContactCopy {
	mailKicker: string;
	availability: string;
	mailHint: string;
	sendEmail: string;
	channelsTitle: string;
	channelsCount: (count: number) => string;
	metaBaseLabel: string;
	metaBaseValue: string;
	metaTimeLabel: string;
	metaFocusLabel: string;
	metaFocusValue: string;
	metaOrgLabel: string;
	metaOrgValue: string;
}

const CONTACT_COPY: Record<Locale, ContactCopy> = {
	id: {
		mailKicker: "Korespondensi Langsung",
		availability: "Terbuka untuk Backend, DevOps & Kolaborasi",
		mailHint:
			"Terbuka untuk diskusi proyek backend, infrastruktur, kolaborasi open source, dan peluang kerja.",
		sendEmail: "Kirim Email",
		channelsTitle: "Kanal & Media Sosial",
		channelsCount: (count) => `${String(count).padStart(2, "0")} KANAL`,
		metaBaseLabel: "Basis",
		metaBaseValue: "Semarang, Indonesia",
		metaTimeLabel: "Waktu Lokal",
		metaFocusLabel: "Fokus",
		metaFocusValue: "Backend & DevOps",
		metaOrgLabel: "Organisasi",
		metaOrgValue: "Novarsity Digital ID",
	},
	en: {
		mailKicker: "Direct Correspondence",
		availability: "Available for Backend, DevOps & Collaboration",
		mailHint:
			"Open to backend architecture discussions, infrastructure work, open-source collaboration, and engineering roles.",
		sendEmail: "Send Email",
		channelsTitle: "Social & Channels",
		channelsCount: (count) => `${String(count).padStart(2, "0")} LINKS`,
		metaBaseLabel: "Base",
		metaBaseValue: "Semarang, Indonesia",
		metaTimeLabel: "Local Time",
		metaFocusLabel: "Focus",
		metaFocusValue: "Backend & DevOps",
		metaOrgLabel: "Organization",
		metaOrgValue: "Novarsity Digital ID",
	},
	ja: {
		mailKicker: "直接連絡",
		availability: "バックエンド・DevOps案件 相談可能",
		mailHint:
			"バックエンド設計、インフラ構築、OSSでの協業、または採用に関するご相談をお待ちしています。",
		sendEmail: "メールを送る",
		channelsTitle: "ソーシャル・連絡網",
		channelsCount: (count) => `${String(count).padStart(2, "0")} 件`,
		metaBaseLabel: "拠点",
		metaBaseValue: "インドネシア・スマラン",
		metaTimeLabel: "現地時間",
		metaFocusLabel: "専門",
		metaFocusValue: "Backend & DevOps",
		metaOrgLabel: "組織",
		metaOrgValue: "Novarsity Digital ID",
	},
};

function formatWibTime() {
	return new Intl.DateTimeFormat("en-GB", {
		timeZone: "Asia/Jakarta",
		hour: "2-digit",
		minute: "2-digit",
		hour12: false,
	}).format(new Date());
}

export default function Contact() {
	const locale = getLocale() as Locale;
	const copy = copyFor(locale);
	const cCopy = CONTACT_COPY[locale] ?? CONTACT_COPY.en;
	const [copied, setCopied] = useState(false);
	const [wibTime, setWibTime] = useState<string | null>(null);
	const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

	useEffect(() => {
		setWibTime(formatWibTime());
		const clock = setInterval(() => {
			setWibTime(formatWibTime());
		}, 30_000);
		return () => {
			clearInterval(clock);
			if (timerRef.current) clearTimeout(timerRef.current);
		};
	}, []);

	const copyEmail = async () => {
		try {
			await navigator.clipboard.writeText(EMAIL);
			setCopied(true);
		} catch {
			setCopied(false);
		}
		if (timerRef.current) clearTimeout(timerRef.current);
		timerRef.current = setTimeout(() => setCopied(false), 1800);
	};

	return (
		<section className="sec" id="contact">
			<div className="wrap">
				<SectionHeader index={copy.ct_ix} title={copy.ct_h} kanji="連絡" />

				<div className="ct-grid">
					<Reveal className="ct-primary">
						<div className="ct-mail-panel">
							<div className="ct-mail-top mono">
								<span className="ct-kicker">
									<Mail size={13} aria-hidden="true" />
									<span>{cCopy.mailKicker}</span>
								</span>
								<span className="ct-status">
									<span className="ct-status-dot" aria-hidden="true" />
									<span>{cCopy.availability}</span>
								</span>
							</div>

							<div className="ct-email-bar">
								<a className="ct-email-link" href={`mailto:${EMAIL}`}>
									<span className="ct-email-text">
										{EMAIL_LOCAL}
										<wbr />
										{EMAIL_DOMAIN}
									</span>
								</a>
								<motion.button
									className={`ct-copy-btn${copied ? " is-copied" : ""}`}
									type="button"
									onClick={copyEmail}
									aria-label={copied ? copy.cp_ok : copy.cp}
									whileTap={{ scale: 0.97 }}
									transition={{ duration: 0.18, ease: EASE }}
								>
									<AnimatePresence mode="wait" initial={false}>
										<motion.span
											key={copied ? "copied" : "copy"}
											initial={{ opacity: 0, y: 4 }}
											animate={{ opacity: 1, y: 0 }}
											exit={{ opacity: 0, y: -4 }}
											transition={{ duration: 0.18, ease: EASE }}
											className="inline-flex items-center gap-1.5"
										>
											{copied ? (
												<Check size={14} aria-hidden="true" />
											) : (
												<Copy size={14} aria-hidden="true" />
											)}
											<span>{copied ? copy.cp_ok : copy.cp}</span>
										</motion.span>
									</AnimatePresence>
								</motion.button>
							</div>

							<p className="ct-hint">{cCopy.mailHint}</p>

							<div className="ct-actions">
								<motion.a
									className="btn p"
									href={`mailto:${EMAIL}`}
									whileHover={{ y: -1 }}
									whileTap={{ scale: 0.98 }}
									transition={{ duration: 0.2, ease: EASE }}
								>
									<Send size={15} aria-hidden="true" />
									<span>{cCopy.sendEmail}</span>
								</motion.a>
								<motion.a
									className="btn"
									href="/CV-Diandra-Anursa-Syabandira.pdf"
									target="_blank"
									rel="noopener noreferrer"
									whileHover={{ y: -1 }}
									whileTap={{ scale: 0.98 }}
									transition={{ duration: 0.2, ease: EASE }}
								>
									<FileText size={15} aria-hidden="true" />
									<span>{copy.dl}</span>
									<span className="jpl" lang="ja">
										{copy.dlj}
									</span>
								</motion.a>
								<motion.a
									className="btn"
									href="/Resume-Diandra-Anursa-Syabandira.pdf"
									target="_blank"
									rel="noopener noreferrer"
									whileHover={{ y: -1 }}
									whileTap={{ scale: 0.98 }}
									transition={{ duration: 0.2, ease: EASE }}
								>
									<FileText size={15} aria-hidden="true" />
									<span>{copy.ex_btn}</span>
									<span className="jpl" lang="ja">
										{copy.ex_btnj}
									</span>
								</motion.a>
							</div>
						</div>

						<dl className="ct-meta-row">
							<div className="ct-meta-item">
								<dt className="mono">
									<MapPin size={11} aria-hidden="true" />
									<span>{cCopy.metaBaseLabel}</span>
								</dt>
								<dd>{cCopy.metaBaseValue}</dd>
							</div>
							<div className="ct-meta-item">
								<dt className="mono">
									<Clock size={11} aria-hidden="true" />
									<span>{cCopy.metaTimeLabel}</span>
								</dt>
								<dd className="mono tabular-nums">
									{wibTime ? `${wibTime} WIB` : "UTC+7 (WIB)"}
								</dd>
							</div>
							<div className="ct-meta-item">
								<dt className="mono">
									<Code2 size={11} aria-hidden="true" />
									<span>{cCopy.metaFocusLabel}</span>
								</dt>
								<dd>{cCopy.metaFocusValue}</dd>
							</div>
							<div className="ct-meta-item">
								<dt className="mono">
									<Building2 size={11} aria-hidden="true" />
									<span>{cCopy.metaOrgLabel}</span>
								</dt>
								<dd>{cCopy.metaOrgValue}</dd>
							</div>
						</dl>
					</Reveal>

					<motion.div
						className="ct-channels-col"
						variants={stagger(0.05)}
						initial="hidden"
						whileInView="show"
						viewport={{ once: true, margin: "-8%" }}
					>
						<div className="ct-ch-head mono">
							<span>{cCopy.channelsTitle}</span>
							<span>{cCopy.channelsCount(SOCIALS.length)}</span>
						</div>

						<div className="so">
							{SOCIALS.map((item) => (
								<motion.a
									href={item.url}
									target="_blank"
									rel="noopener noreferrer"
									key={item.name}
									variants={reveal}
									whileHover={{ x: 4 }}
									transition={{ duration: 0.22, ease: EASE }}
									className="so-row"
								>
									<span className="so-ico" aria-hidden="true">
										<svg viewBox="0 0 24 24" aria-hidden="true">
											<path d={item.iconPath} fill="currentColor" />
										</svg>
									</span>
									<span className="so-body">
										<span className="so-top">
											<b>{item.name}</b>
											<span className="so-handle mono">{item.handle}</span>
										</span>
										<span className="so-note">{item.note[locale]}</span>
									</span>
									<ArrowUpRight
										size={15}
										className="so-arrow"
										aria-hidden="true"
									/>
								</motion.a>
							))}
						</div>
					</motion.div>
				</div>
			</div>
		</section>
	);
}
