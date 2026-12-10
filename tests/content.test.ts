import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import test from "node:test";
import { renderToStaticMarkup } from "react-dom/server";
import { createElement } from "react";
import RichText from "../src/components/RichText.tsx";
import { COPY } from "../src/content/copy.ts";
import { GALLERY } from "../src/content/gallery.ts";
import { iconFor, STACK } from "../src/content/stack.ts";
import { EASE, stagger } from "../src/lib/motion.ts";
import { DEFAULT_WORKS } from "../src/server/works.ts";

test("shared easing is the Urakata curve", () => {
	assert.deepEqual(EASE, [0.22, 1, 0.36, 1]);
});

test("stagger produces motion variants with the requested gap", () => {
	assert.deepEqual(stagger(0.1), {
		hidden: {},
		show: { transition: { staggerChildren: 0.1 } },
	});
});

test("copy dictionary carries the three locales", () => {
	assert.equal(COPY.id.hello, "Salam kenal,");
	assert.equal(COPY.en.hello, "Meet me,");
	assert.equal(
		COPY.ja.role,
		"The night is still young, take your time to relax, and always be happy even your problem is hard.",
	);
});

test("every locale has a modal link label", () => {
	assert.equal(COPY.id.mo, "Buka link");
	assert.equal(COPY.en.mo, "Open link");
	assert.equal(COPY.ja.mo, "リンクを開く");
});

test("gallery maps every bundled certificate and award photo to an item", () => {
	const images = GALLERY.map((item) => item.image.src);
	assert.equal(GALLERY.length, 5);
	assert.deepEqual(images, [
		"/sertifikatlksjuara3.jpg",
		"/piagambankjateng.jpg",
		"/kelasindustri.webp",
		"/Diandra-Sertifikat Magang 2025.webp",
		"/sertifikatimphenen.jpeg",
	]);
	for (const src of images) {
		assert.ok(existsSync(join(process.cwd(), "public", src.slice(1))), src);
	}
});

test("certificate copy is localized and the LKS year matches the photo", () => {
	const lks = GALLERY.find((item) => item.title.id === "Juara 3 LKS");
	assert.equal(lks?.year, 2024);
	for (const title of [
		"Sertifikat Kelulusan Kelas Industri",
		"Sertifikat Magang Crocodic",
		"Member Resmi IMPHNEN",
	]) {
		const item = GALLERY.find((entry) => entry.title.id === title);
		assert.ok(item, title);
		assert.ok(item.title.en.trim().length > 0);
		assert.ok(item.description.id.trim().length > 0);
		assert.ok(item.description.en.trim().length > 0);
		assert.ok(item.description.ja.trim().length > 0);
	}
});

test("every gallery item has a bundled image and certificate or award type", () => {
	assert.ok(GALLERY.every((item) => Boolean(item.image?.src)));
	assert.ok(
		GALLERY.every((item) => item.type === "award" || item.type === "cert"),
	);
});

test("every gallery tile class has grid spans", () => {
	const css = readFileSync("src/styles.css", "utf8");
	for (let index = 1; index <= GALLERY.length; index++) {
		const rule = new RegExp(
			`\\.t${index}[^{]*\\{[^}]*grid-column:[^}]*grid-row:`,
		);
		assert.match(css, rule, `tile t${index}`);
	}
});

test("certificate descriptions match the visible documents", () => {
	const lks = GALLERY.find((item) => item.title.id === "Juara 3 LKS");
	assert.match(lks?.description.id ?? "", /MKKS SMK Kota Semarang/);
	assert.doesNotMatch(lks?.description.id ?? "", /SMKN 8/);

	const bank = GALLERY.find((item) => item.title.id === "Bank Jateng Syariah");
	assert.match(bank?.description.en ?? "", /17th Milead/);
	assert.doesNotMatch(bank?.description.id ?? "", /Kelas Industri/);

	const kelas = GALLERY.find(
		(item) => item.title.id === "Sertifikat Kelulusan Kelas Industri",
	);
	assert.match(
		kelas?.description.en ?? "",
		/awarded to Diandra Anursa Syabandira/,
	);
	assert.doesNotMatch(kelas?.description.en ?? "", /issued to SMK Palapa/);
});

test("RichText extracts anchor href URL instead of full tag", () => {
	const html = renderToStaticMarkup(
		createElement(RichText, {
			html: 'Lulusan <a class="u" href="https://smkpalapasemarang.sch.id" target="_blank" rel="noopener noreferrer">SMK Palapa</a> &amp; <a href="https://github.com/untrustnova">Novarsity</a>',
		}),
	);
	assert.match(html, /href="https:\/\/smkpalapasemarang\.sch\.id"/);
	assert.match(html, /href="https:\/\/github\.com\/untrustnova"/);
	assert.ok(!html.includes("href=\"<a"));
});

test("DEFAULT_WORKS contains the 9 requested repositories with tech stacks and topics", () => {
	const ids = DEFAULT_WORKS.map((item) => item.id);
	assert.deepEqual(ids, [
		"kuzunoha",
		"andra-portfolio",
		"shiroko-nn-code-php",
		"zarman-creative-showcase",
		"rusters-core",
		"rusters-cli",
		"nova",
		"vite-study-finance-dashboard",
		"az-chat-ai",
	]);
	assert.ok(DEFAULT_WORKS.every((item) => item.techStack.length > 0));
	assert.ok(DEFAULT_WORKS.every((item) => item.topics.length > 0));
});

test("every Tech Stack tool has an icon and hover brand colors", () => {
	const allNames = STACK.flatMap((category) => [
		...category.primary,
		...category.other,
	]);
	for (const name of allNames) {
		const icon = iconFor(name);
		assert.ok(icon, `Missing icon for ${name}`);
		assert.ok(icon.path.length > 0, `Empty SVG path for ${name}`);
		assert.match(icon.onDark, /^#[0-9A-Fa-f]{6}$/);
		assert.match(icon.onLight, /^#[0-9A-Fa-f]{6}$/);
	}
});
