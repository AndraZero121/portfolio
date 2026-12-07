import assert from "node:assert/strict";
import test from "node:test";
import { renderToStaticMarkup } from "react-dom/server";
import { createElement } from "react";
import RichText from "../src/components/RichText.tsx";
import { GALLERY } from "../src/content/gallery.ts";
import { COPY } from "../src/content/copy.ts";
import { EASE, stagger } from "../src/lib/motion.ts";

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
		"The night is still young, take your time to relax.",
	);
});

test("every locale has a modal link label", () => {
	assert.equal(COPY.id.mo, "Buka link");
	assert.equal(COPY.en.mo, "Open link");
	assert.equal(COPY.ja.mo, "リンクを開く");
});

test("gallery items are all labeled placeholders", () => {
	assert.equal(GALLERY.length, 8);
	assert.ok(GALLERY.every((item) => item.placeholder === true));
	assert.ok(GALLERY.every((item) => item.title.id.trim().length > 0));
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
