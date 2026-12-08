import assert from "node:assert/strict";
import test from "node:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import Gallery from "../src/components/sections/Gallery.tsx";

test("gallery renders bundled certificate photos as images", () => {
	const html = renderToStaticMarkup(createElement(Gallery));
	assert.match(html, /<img[^>]+src="\/sertifikatlksjuara3\.jpg"/);
	assert.match(html, /alt="3rd Place, LKS"/);
	assert.match(html, /src="\/kelasindustri\.webp"/);
});
